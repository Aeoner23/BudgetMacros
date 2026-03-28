import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Proizvod, TRGOVINE } from '../data/trgovine';
import LoadingScreen from '../app/loading';

// ── Tipovi ────────────────────────────────────────────────────────────────────

export interface StavkaListe {
  proizvodId: string;
  naziv: string;
  slika: string;
  cijena: number;
  cijenaStara?: number;
  kolicina: string;
  kategorija: string;
  makrosi: { kalorije: number; proteini: number; ugljikohidrati: number; masti: number };
  trgovinaId: string;
  trgovinaNaziv: string;
  kupljeno: boolean;
  kolicinaBr: number;
}

export interface SpremljenaLista {
  id: string;
  naziv: string;
  datumSpremanja: string;
  stavke: StavkaListe[];
  ukupnaCijena: number;
}

export interface MakrosiNa100g {
  kalorije: number;
  proteini: number;
  ugljikohidrati: number;
  masti: number;
}

export type VrstaObroka = 'dorucak' | 'rucak' | 'vecera' | 'uzina';

// ── Profil (za dnevni unos kcal) ────────────────────────────────────────────
export type Spol = 'muški' | 'ženski';
export type Cilj = 'mrsavljenje' | 'održavanje' | 'dobivanje_mase';
export type Aktivnost = 'sjedilački' | 'lagani' | 'umjereni' | 'aktivni' | 'vrlo_aktivni';

export interface Profil {
  ime: string;
  dob: string;
  visina: string; // cm
  tezina: string; // kg
  spol: Spol;
  cilj: Cilj;
  aktivnost: Aktivnost;
}

export interface UnosObroka {
  id: string;
  // YYYY-MM-DD (lokalni datum bez vremenske zone)
  datumISO: string;
  naziv: string;
  slika: string;
  gramaza: number;
  makrosiNa100g: MakrosiNa100g;
  barcode?: string;
  vrstaObroka: VrstaObroka;
}

export function makrosiZaUnos(u: UnosObroka): MakrosiNa100g {
  const f = u.gramaza / 100;
  return {
    kalorije:       Math.round(u.makrosiNa100g.kalorije       * f),
    proteini:       Math.round(u.makrosiNa100g.proteini       * f * 10) / 10,
    ugljikohidrati: Math.round(u.makrosiNa100g.ugljikohidrati * f * 10) / 10,
    masti:          Math.round(u.makrosiNa100g.masti          * f * 10) / 10,
  };
}

export const makroziZaUnos = makrosiZaUnos;

// Helper — nađi pravu cijenu proizvoda iz kataloga po ID-u
function dohvatiCijenuIzKataloga(proizvodId: string): { cijena: number; cijenaStara?: number } {
  for (const t of TRGOVINE) {
    const p = t.proizvodi.find(x => x.id === proizvodId);
    if (p) return { cijena: p.cijena, cijenaStara: p.cijenaStara };
  }
  return { cijena: 0 };
}

// ── AsyncStorage ključevi ─────────────────────────────────────────────────────

const KLJUCEVI = {
  aktivnaLista: '@bm_aktivnaLista',
  dnevniObroci: '@bm_dnevniObroci',
  spremneListe: '@bm_spremneListe',
  profil:       '@bm_profil',
  dnevniLimit:  '@bm_dnevniLimit',
  tjedniLimit:  '@bm_tjedniLimit',
} as const;

const ZADANI_PROFIL: Profil = {
  ime: 'Nikola',
  dob: '28',
  visina: '180',
  tezina: '82',
  spol: 'muški',
  cilj: 'održavanje',
  aktivnost: 'umjereni',
};

interface AppState {
  aktivnaLista: StavkaListe[];
  // kupljeno: true → dodaje se odmah kao kupljeno (npr. iz preporučenih obroka)
  dodajUListu: (
    proizvod: Omit<Proizvod, 'naAkciji' | 'opis'> & {
      id: string;
      trgovinaId: string;
      trgovinaNaziv: string;
      kupljeno?: boolean;
    }
  ) => void;
  ukloniIzListe: (proizvodId: string) => void;
  promijeniKolicinu: (proizvodId: string, delta: number) => void;
  oznaciiKupljeno: (proizvodId: string) => void;
  ocistiListu: () => void;

  dnevniLimit: number;
  tjedniLimit: number;
  postaviDnevniLimit: (v: number) => void;
  postaviTjedniLimit: (v: number) => void;

  profil: Profil;
  postaviProfil: (p: Profil) => void;

  spremneListe: SpremljenaLista[];
  spremiListu: (naziv: string) => void;
  ucitajListu: (lista: SpremljenaLista) => void;
  obrisiListu: (id: string) => void;

  dnevniObroci: UnosObroka[];
  // vraća sve obroke za konkretan dan (YYYY-MM-DD)
  obrociZaDatum: (datumISO: string) => UnosObroka[];
  dodajObrok: (
    unos: Omit<UnosObroka, 'id' | 'datumISO'> & { datumISO?: string }
  ) => void;
  ukloniObrok: (id: string) => void;
  azurirajGramaznuObroka: (id: string, gramaza: number) => void;
  ocistiDnevneObroke: () => void;
  ocistiObrokeZaDatum: (datumISO: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [ucitan, setUcitan] = useState(false);
  // Ref sprječava pisanje u AsyncStorage za vrijeme inicijalnog učitavanja
  const jaUcitan = useRef(false);

  const [aktivnaLista,  setAktivnaLista]  = useState<StavkaListe[]>([]);
  const [dnevniLimit,   setDnevniLimit]   = useState(0);
  const [tjedniLimit,   setTjedniLimit]   = useState(0);
  const [profil,        setProfil]        = useState<Profil>(ZADANI_PROFIL);
  const [spremneListe,  setSpremneListe]  = useState<SpremljenaLista[]>([]);
  const [dnevniObroci,  setDnevniObroci]  = useState<UnosObroka[]>([]);

  // ── Inicijalno učitavanje iz AsyncStorage ──────────────────────────────────

  useEffect(() => {
    async function ucitaj() {
      try {
        const [lista, obroci, liste, profilData, dLimit, tLimit] = await Promise.all([
          AsyncStorage.getItem(KLJUCEVI.aktivnaLista),
          AsyncStorage.getItem(KLJUCEVI.dnevniObroci),
          AsyncStorage.getItem(KLJUCEVI.spremneListe),
          AsyncStorage.getItem(KLJUCEVI.profil),
          AsyncStorage.getItem(KLJUCEVI.dnevniLimit),
          AsyncStorage.getItem(KLJUCEVI.tjedniLimit),
        ]);

        if (lista)      setAktivnaLista(JSON.parse(lista));
        if (obroci)     setDnevniObroci(JSON.parse(obroci));
        if (liste)      setSpremneListe(JSON.parse(liste));
        if (profilData) setProfil(JSON.parse(profilData));
        if (dLimit)     setDnevniLimit(JSON.parse(dLimit));
        if (tLimit)     setTjedniLimit(JSON.parse(tLimit));
      } catch (e) {
        console.warn('AsyncStorage – greška pri učitavanju:', e);
      } finally {
        jaUcitan.current = true;
        setUcitan(true);
      }
    }
    ucitaj();
  }, []);

  // ── Perzistencija: spremi svaki put kad se stanje promijeni ───────────────

  useEffect(() => {
    if (!jaUcitan.current) return;
    AsyncStorage.setItem(KLJUCEVI.aktivnaLista, JSON.stringify(aktivnaLista)).catch(() => {});
  }, [aktivnaLista]);

  useEffect(() => {
    if (!jaUcitan.current) return;
    AsyncStorage.setItem(KLJUCEVI.dnevniObroci, JSON.stringify(dnevniObroci)).catch(() => {});
  }, [dnevniObroci]);

  useEffect(() => {
    if (!jaUcitan.current) return;
    AsyncStorage.setItem(KLJUCEVI.spremneListe, JSON.stringify(spremneListe)).catch(() => {});
  }, [spremneListe]);

  useEffect(() => {
    if (!jaUcitan.current) return;
    AsyncStorage.setItem(KLJUCEVI.profil, JSON.stringify(profil)).catch(() => {});
  }, [profil]);

  useEffect(() => {
    if (!jaUcitan.current) return;
    AsyncStorage.setItem(KLJUCEVI.dnevniLimit, JSON.stringify(dnevniLimit)).catch(() => {});
  }, [dnevniLimit]);

  useEffect(() => {
    if (!jaUcitan.current) return;
    AsyncStorage.setItem(KLJUCEVI.tjedniLimit, JSON.stringify(tjedniLimit)).catch(() => {});
  }, [tjedniLimit]);

  // ── Pomoćne funkcije ──────────────────────────────────────────────────────

  function dateToISO(d: Date) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function danasISO() {
    return dateToISO(new Date());
  }

  function obrociZaDatum(datumISO: string) {
    return dnevniObroci.filter(u => u.datumISO === datumISO);
  }

  // ── Lista kupovine ────────────────────────────────────────────────────────

  function dodajUListu(p: Parameters<AppState['dodajUListu']>[0]) {
    // Uvijek dohvati svježu cijenu iz kataloga — nikad ne vjeruj cijeni koja dolazi
    // izvana (može biti 0 iz preporučenih obroka ili zastarjela)
    const { cijena, cijenaStara } = p.cijena > 0
      ? { cijena: p.cijena, cijenaStara: p.cijenaStara }
      : dohvatiCijenuIzKataloga(p.id);

    setAktivnaLista(prev => {
      const postoji = prev.find(s => s.proizvodId === p.id);
      if (postoji) {
        // Ako je već u listi — samo povećaj količinu, ali ne mijenjaj kupljeno status
        return prev.map(s =>
          s.proizvodId === p.id ? { ...s, kolicinaBr: s.kolicinaBr + 1 } : s
        );
      }
      return [...prev, {
        proizvodId:    p.id,
        naziv:         p.naziv,
        slika:         p.slika,
        cijena,
        cijenaStara,
        kolicina:      p.kolicina,
        kategorija:    p.kategorija,
        makrosi:       p.makrosi,
        trgovinaId:    p.trgovinaId,
        trgovinaNaziv: p.trgovinaNaziv,
        // kupljeno: true ako je eksplicitno proslijeđeno (npr. iz preporučenih obroka)
        kupljeno:      p.kupljeno ?? false,
        kolicinaBr:    1,
      }];
    });
  }

  function ukloniIzListe(id: string) {
    setAktivnaLista(prev => prev.filter(s => s.proizvodId !== id));
  }

  function promijeniKolicinu(id: string, delta: number) {
    setAktivnaLista(prev =>
      prev.map(s => s.proizvodId === id
        ? { ...s, kolicinaBr: Math.max(1, s.kolicinaBr + delta) } : s)
    );
  }

  function oznaciiKupljeno(id: string) {
    setAktivnaLista(prev =>
      prev.map(s => s.proizvodId === id ? { ...s, kupljeno: !s.kupljeno } : s)
    );
  }

  function ocistiListu() { setAktivnaLista([]); }

  // ── Budžet ────────────────────────────────────────────────────────────────

  function postaviDnevniLimit(v: number) { setDnevniLimit(Math.round(v)); }
  function postaviTjedniLimit(v: number) { setTjedniLimit(Math.round(v)); }

  // ── Spremljene liste ──────────────────────────────────────────────────────

  function spremiListu(naziv: string) {
    const ukupnaCijena = aktivnaLista.reduce((s, st) => s + st.cijena * st.kolicinaBr, 0);
    setSpremneListe(prev => [{
      id: Date.now().toString(), naziv,
      datumSpremanja: new Date().toLocaleDateString('hr-HR'),
      stavke: [...aktivnaLista], ukupnaCijena,
    }, ...prev]);
  }

  function ucitajListu(lista: SpremljenaLista) {
    setAktivnaLista(lista.stavke.map(s => ({ ...s, kupljeno: false })));
  }

  function obrisiListu(id: string) {
    setSpremneListe(prev => prev.filter(l => l.id !== id));
  }

  // ── Dnevni obroci ─────────────────────────────────────────────────────────

  function dodajObrok(unos: Omit<UnosObroka, 'id' | 'datumISO'> & { datumISO?: string }) {
    setDnevniObroci(prev => [
      ...prev,
      {
        ...unos,
        datumISO: unos.datumISO ?? danasISO(),
        id: Date.now().toString() + Math.random().toString(36).slice(2),
      },
    ]);
  }

  function ukloniObrok(id: string) {
    setDnevniObroci(prev => prev.filter(u => u.id !== id));
  }

  function azurirajGramaznuObroka(id: string, gramaza: number) {
    setDnevniObroci(prev =>
      prev.map(u => u.id === id ? { ...u, gramaza: Math.max(1, gramaza) } : u)
    );
  }

  function ocistiDnevneObroke() {
    const t = danasISO();
    setDnevniObroci(prev => prev.filter(u => u.datumISO !== t));
  }

  function ocistiObrokeZaDatum(datumISO: string) {
    setDnevniObroci(prev => prev.filter(u => u.datumISO !== datumISO));
  }

  // ── Render ────────────────────────────────────────────────────────────────

  if (!ucitan) return <LoadingScreen />;

  return (
    <AppContext.Provider value={{
      aktivnaLista, dodajUListu, ukloniIzListe,
      promijeniKolicinu, oznaciiKupljeno, ocistiListu,
      dnevniLimit, tjedniLimit, postaviDnevniLimit, postaviTjedniLimit,
      profil, postaviProfil: setProfil,
      spremneListe, spremiListu, ucitajListu, obrisiListu,
      dnevniObroci, dodajObrok, ukloniObrok,
      obrociZaDatum,
      azurirajGramaznuObroka, ocistiDnevneObroke,
      ocistiObrokeZaDatum,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp mora biti unutar AppProvider');
  return ctx;
}
