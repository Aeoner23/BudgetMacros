import React, { useEffect, useState } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity,
  TextInput, StyleSheet,
} from 'react-native';
import { useApp } from '../../context/AppContext';

const BG      = '#1a1a1a';
const SURFACE = '#242424';
const BORDER  = '#2e2e2e';
const TEXT_PRI = '#f1f5f9';
const TEXT_SEC = '#94a3b8';
const AKCENT  = '#818cf8';

type Spol = 'muški' | 'ženski';
type Cilj = 'mrsavljenje' | 'održavanje' | 'dobivanje_mase';
type Aktivnost = 'sjedilački' | 'lagani' | 'umjereni' | 'aktivni' | 'vrlo_aktivni';

interface Profil {
  ime: string;
  dob: string;
  visina: string; // cm
  tezina: string; // kg
  spol: Spol;
  cilj: Cilj;
  aktivnost: Aktivnost;
}

// ── Mifflin-St Jeor formula za BMR ────────────────────────────────────────────
function izracunajKalorije(p: Profil): {
  bmr: number;
  tdee: number;
  ciljanjeKalorije: number;
  proteini: number;
  ugljikohidrati: number;
  masti: number;
} | null {
  const dob = parseInt(p.dob);
  const visina = parseInt(p.visina);
  const tezina = parseFloat(p.tezina);

  if (!dob || !visina || !tezina) return null;

  // Mifflin-St Jeor
  const bmr = p.spol === 'muški'
    ? 10 * tezina + 6.25 * visina - 5 * dob + 5
    : 10 * tezina + 6.25 * visina - 5 * dob - 161;

  const faktori: Record<Aktivnost, number> = {
    sjedilački:   1.2,
    lagani:       1.375,
    umjereni:     1.55,
    aktivni:      1.725,
    vrlo_aktivni: 1.9,
  };

  const tdee = Math.round(bmr * faktori[p.aktivnost]);

  const korekcija: Record<Cilj, number> = {
    mrsavljenje:     -500,
    održavanje:      0,
    dobivanje_mase:  +300,
  };

  const ciljanjeKalorije = tdee + korekcija[p.cilj];

  // Makro raspodjela (proteini ~30%, UH ~40%, masti ~30%)
  const proteini = Math.round((ciljanjeKalorije * 0.30) / 4);
  const ugljikohidrati = Math.round((ciljanjeKalorije * 0.40) / 4);
  const masti = Math.round((ciljanjeKalorije * 0.30) / 9);

  return { bmr: Math.round(bmr), tdee, ciljanjeKalorije, proteini, ugljikohidrati, masti };
}

function bmi(visina: string, tezina: string): { vrijednost: number; kategorija: string; boja: string } | null {
  const v = parseInt(visina);
  const t = parseFloat(tezina);
  if (!v || !t) return null;
  const b = t / Math.pow(v / 100, 2);
  const kategorija =
    b < 18.5 ? 'Pothranjenost' :
    b < 25   ? 'Normalna uhranjenost' :
    b < 30   ? 'Prekomjerna tjelesna masa' :
               'Pretilost';
  const boja = b < 18.5 ? '#f59e0b' : b < 25 ? '#22c55e' : b < 30 ? '#f59e0b' : '#ef4444';
  return { vrijednost: Math.round(b * 10) / 10, kategorija, boja };
}

// ── Pomoćne komponente ────────────────────────────────────────────────────────
function SegmentGumbi<T extends string>({
  opcije, odabrano, onOdabir, labele,
}: {
  opcije: T[]; odabrano: T;
  onOdabir: (v: T) => void;
  labele?: Partial<Record<T, string>>;
}) {
  return (
    <View style={seg.omot}>
      {opcije.map(o => (
        <TouchableOpacity
          key={o}
          style={[seg.gumb, odabrano === o && seg.aktivan]}
          onPress={() => onOdabir(o)}
        >
          <Text style={[seg.tekst, odabrano === o && seg.aktivanTekst]} numberOfLines={1}>
            {labele?.[o] ?? o}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const seg = StyleSheet.create({
  omot:   { flexDirection: 'row', backgroundColor: '#2e2e2e', borderRadius: 10, padding: 3, gap: 2 },
  gumb:   { flex: 1, paddingVertical: 7, borderRadius: 8, alignItems: 'center' },
  aktivan: { backgroundColor: AKCENT },
  tekst:  { fontSize: 11, color: TEXT_SEC, fontWeight: '600' },
  aktivanTekst: { color: '#fff' },
});

function PojeTextInput({
  label, value, onChangeText, placeholder, jedinica,
}: { label: string; value: string; onChangeText: (t: string) => void; placeholder: string; jedinica?: string }) {
  return (
    <View style={unos.omot}>
      <Text style={unos.label}>{label}</Text>
      <View style={unos.inputRed}>
        <TextInput
          style={unos.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={TEXT_SEC}
          keyboardType="numeric"
          keyboardAppearance="dark"
        />
        {jedinica && <Text style={unos.jedinica}>{jedinica}</Text>}
      </View>
    </View>
  );
}

const unos = StyleSheet.create({
  omot:    { gap: 6 },
  label:   { fontSize: 12, color: TEXT_SEC, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  inputRed: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2e2e2e', borderRadius: 10, borderWidth: 1, borderColor: BORDER, overflow: 'hidden' },
  input:   { flex: 1, color: TEXT_PRI, fontSize: 16, paddingHorizontal: 14, paddingVertical: 12 },
  jedinica: { color: TEXT_SEC, fontSize: 13, paddingRight: 12 },
});

// ── Glavni ekran ──────────────────────────────────────────────────────────────
export default function ProfilEkran() {
  const { profil: profilGlobal, postaviProfil } = useApp();

  // Lokalni draft: računamo ciljeve i prikaze odmah, ali globalni profil se ažurira tek kad klikneš "Spremi".
  const [profil, setProfil] = useState<Profil>(profilGlobal);

  const [sacuvan, setSacuvan] = useState(true);

  const azuriraj = (key: keyof Profil, val: string) => {
    setProfil(prev => ({ ...prev, [key]: val }));
    setSacuvan(false);
  };

  useEffect(() => {
    setProfil(profilGlobal);
    setSacuvan(true);
  }, [profilGlobal]);

  const rezultat = izracunajKalorije(profil);
  const bmiRez   = bmi(profil.visina, profil.tezina);

  return (
    <ScrollView
      style={styles.zaslon}
      contentContainerStyle={styles.sadrzaj}
      showsVerticalScrollIndicator={false}
    >
      {/* Zaglavlje */}
      <View style={styles.zaglavlje}>
        <View style={styles.avatarVeliki}>
          <Text style={styles.avatarSlovo}>
            {profil.ime ? profil.ime[0].toUpperCase() : '?'}
          </Text>
        </View>
        <View>
          <Text style={styles.naslov}>{profil.ime || 'Moj profil'}</Text>
          <Text style={styles.podnaslov}>Postavi svoje ciljeve</Text>
        </View>
      </View>

      {/* Osnovni podaci */}
      <View style={styles.kartica}>
        <Text style={styles.karticaNaslov}>Osobni podaci</Text>
        <View style={styles.karticeGrid}>
          <PojeTextInput label="Ime" value={profil.ime} onChangeText={v => azuriraj('ime', v)} placeholder="Nikola" />
          <PojeTextInput label="Dob" value={profil.dob} onChangeText={v => azuriraj('dob', v)} placeholder="25" jedinica="god" />
          <PojeTextInput label="Visina" value={profil.visina} onChangeText={v => azuriraj('visina', v)} placeholder="175" jedinica="cm" />
          <PojeTextInput label="Tjelesna masa" value={profil.tezina} onChangeText={v => azuriraj('tezina', v)} placeholder="75" jedinica="kg" />
        </View>
      </View>

      {/* Spol */}
      <View style={styles.kartica}>
        <Text style={styles.karticaNaslov}>Spol</Text>
        <SegmentGumbi
          opcije={['muški', 'ženski'] as Spol[]}
          odabrano={profil.spol}
          onOdabir={v => azuriraj('spol', v)}
          labele={{ muški: '♂ Muški', ženski: '♀ Ženski' }}
        />
      </View>

      {/* Cilj */}
      <View style={styles.kartica}>
        <Text style={styles.karticaNaslov}>Cilj</Text>
        <SegmentGumbi
          opcije={['mrsavljenje', 'održavanje', 'dobivanje_mase'] as Cilj[]}
          odabrano={profil.cilj}
          onOdabir={v => azuriraj('cilj', v)}
          labele={{ mrsavljenje: '📉 Mršavljenje', održavanje: '⚖️ Održavanje', dobivanje_mase: '📈 Masa' }}
        />
        <View style={styles.ciljOpisi}>
          {profil.cilj === 'mrsavljenje'     && <Text style={styles.ciljOpis}>Kalorijski deficit od -500 kcal/dan</Text>}
          {profil.cilj === 'održavanje'       && <Text style={styles.ciljOpis}>Unos = potrošnja energije</Text>}
          {profil.cilj === 'dobivanje_mase'   && <Text style={styles.ciljOpis}>Kalorijski suficit od +300 kcal/dan</Text>}
        </View>
      </View>

      {/* Razina aktivnosti */}
      <View style={styles.kartica}>
        <Text style={styles.karticaNaslov}>Razina aktivnosti</Text>
        <View style={styles.aktivnostiLista}>
          {([
            ['sjedilački',   '🪑', 'Sjedilački',   'Malo ili bez vježbanja'],
            ['lagani',       '🚶', 'Lagani',        'Lagana tjelovježba 1–3x/tjedno'],
            ['umjereni',     '🏃', 'Umjereni',      'Umjerena tjelovježba 3–5x/tjedno'],
            ['aktivni',      '💪', 'Aktivni',       'Intenzivna tjelovježba 6–7x/tjedno'],
            ['vrlo_aktivni', '🏋️', 'Vrlo aktivni',  'Fizički zahtijevan posao + tjelovježba'],
          ] as [Aktivnost, string, string, string][]).map(([val, emoji, naziv, opis]) => (
            <TouchableOpacity
              key={val}
              style={[styles.aktivnostGumb, profil.aktivnost === val && styles.aktivnostGumbAktivan]}
              onPress={() => azuriraj('aktivnost', val)}
            >
              <Text style={styles.aktivnostEmoji}>{emoji}</Text>
              <View style={styles.aktivnostInfo}>
                <Text style={[styles.aktivnostNaziv, profil.aktivnost === val && { color: AKCENT }]}>{naziv}</Text>
                <Text style={styles.aktivnostOpis}>{opis}</Text>
              </View>
              {profil.aktivnost === val && <Text style={styles.kvacica}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Rezultati */}
      {rezultat && (
        <View style={styles.kartica}>
          <Text style={styles.karticaNaslov}>📊 Tvoji dnevni ciljevi</Text>

          {/* BMI */}
          {bmiRez && (
            <View style={[styles.bmiBadge, { backgroundColor: bmiRez.boja + '20', borderColor: bmiRez.boja + '44' }]}>
              <Text style={[styles.bmiVrijednost, { color: bmiRez.boja }]}>BMI: {bmiRez.vrijednost}</Text>
              <Text style={[styles.bmiKat, { color: bmiRez.boja }]}>{bmiRez.kategorija}</Text>
            </View>
          )}

          {/* Kalorije */}
          <View style={styles.kalorijePrikaz}>
            <View style={styles.kalorija}>
              <Text style={styles.kalorijaBroj}>{rezultat.bmr}</Text>
              <Text style={styles.kalorijaLabel}>BMR</Text>
              <Text style={styles.kalorijaOpis}>Bazalni metabolizam</Text>
            </View>
            <Text style={styles.strelica}>→</Text>
            <View style={styles.kalorija}>
              <Text style={styles.kalorijaBroj}>{rezultat.tdee}</Text>
              <Text style={styles.kalorijaLabel}>TDEE</Text>
              <Text style={styles.kalorijaOpis}>Ukupna potrošnja</Text>
            </View>
            <Text style={styles.strelica}>→</Text>
            <View style={[styles.kalorija, styles.kalorijaGlavna]}>
              <Text style={[styles.kalorijaBroj, { color: AKCENT, fontSize: 24 }]}>{rezultat.ciljanjeKalorije}</Text>
              <Text style={[styles.kalorijaLabel, { color: AKCENT }]}>CILJ</Text>
              <Text style={styles.kalorijaOpis}>kcal/dan</Text>
            </View>
          </View>

          {/* Makrosi preporuka */}
          <View style={styles.makroPreporuke}>
            <View style={styles.makroPreporuka}>
              <Text style={[styles.makroPreporukaBroj, { color: '#818cf8' }]}>{rezultat.proteini}g</Text>
              <Text style={styles.makroPreporukaLabel}>Proteini</Text>
              <Text style={styles.makroPreporukaOpis}>30% kalorija</Text>
            </View>
            <View style={styles.makroPreporuka}>
              <Text style={[styles.makroPreporukaBroj, { color: '#34d399' }]}>{rezultat.ugljikohidrati}g</Text>
              <Text style={styles.makroPreporukaLabel}>Ugljikohidrati</Text>
              <Text style={styles.makroPreporukaOpis}>40% kalorija</Text>
            </View>
            <View style={styles.makroPreporuka}>
              <Text style={[styles.makroPreporukaBroj, { color: '#fb923c' }]}>{rezultat.masti}g</Text>
              <Text style={styles.makroPreporukaLabel}>Masti</Text>
              <Text style={styles.makroPreporukaOpis}>30% kalorija</Text>
            </View>
          </View>
        </View>
      )}

      {/* Spremi gumb */}
      <TouchableOpacity
        style={[styles.gumbSpremi, sacuvan && styles.gumbSpremiAktivan]}
        onPress={() => {
          postaviProfil(profil);
          setSacuvan(true);
        }}
        activeOpacity={0.85}
      >
        <Text style={styles.gumbSpremiTekst}>
          {sacuvan ? '✓ Profil spremljen' : '💾 Spremi profil'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ── Stilovi ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  zaslon:  { flex: 1, backgroundColor: BG },
  sadrzaj: { padding: 16, paddingTop: 60, paddingBottom: 40, gap: 14 },

  zaglavlje:   { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 4 },
  avatarVeliki: { width: 56, height: 56, borderRadius: 28, backgroundColor: AKCENT, alignItems: 'center', justifyContent: 'center' },
  avatarSlovo:  { color: '#fff', fontWeight: '800', fontSize: 22 },
  naslov:       { fontSize: 22, fontWeight: '800', color: TEXT_PRI, letterSpacing: -0.3 },
  podnaslov:    { fontSize: 13, color: TEXT_SEC, marginTop: 2 },

  kartica:      { backgroundColor: SURFACE, borderRadius: 16, padding: 18, borderWidth: 1, borderColor: BORDER, gap: 14 },
  karticaNaslov: { fontSize: 14, fontWeight: '700', color: TEXT_PRI, textTransform: 'uppercase', letterSpacing: 0.5 },
  karticeGrid:  { gap: 12 },

  ciljOpisi: { marginTop: -4 },
  ciljOpis:  { fontSize: 11, color: TEXT_SEC, textAlign: 'center' },

  aktivnostiLista: { gap: 8 },
  aktivnostGumb: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#2e2e2e', borderRadius: 12, padding: 12,
    borderWidth: 1, borderColor: BORDER,
  },
  aktivnostGumbAktivan: { borderColor: AKCENT, backgroundColor: AKCENT + '15' },
  aktivnostEmoji: { fontSize: 20 },
  aktivnostInfo:  { flex: 1 },
  aktivnostNaziv: { fontSize: 13, fontWeight: '700', color: TEXT_PRI },
  aktivnostOpis:  { fontSize: 11, color: TEXT_SEC, marginTop: 1 },
  kvacica:        { fontSize: 16, color: AKCENT, fontWeight: '800' },

  bmiBadge:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, borderWidth: 1 },
  bmiVrijednost: { fontSize: 18, fontWeight: '800' },
  bmiKat:        { fontSize: 13, fontWeight: '600' },

  kalorijePrikaz: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  kalorija:       { flex: 1, alignItems: 'center', gap: 2 },
  kalorijaGlavna: { backgroundColor: AKCENT + '15', borderRadius: 12, padding: 8 },
  kalorijaBroj:   { fontSize: 20, fontWeight: '800', color: TEXT_PRI },
  kalorijaLabel:  { fontSize: 10, fontWeight: '700', color: TEXT_SEC, textTransform: 'uppercase', letterSpacing: 0.5 },
  kalorijaOpis:   { fontSize: 9, color: TEXT_SEC, textAlign: 'center' },
  strelica:       { color: TEXT_SEC, fontSize: 14, paddingHorizontal: 2 },

  makroPreporuke: { flexDirection: 'row', gap: 8 },
  makroPreporuka: { flex: 1, alignItems: 'center', backgroundColor: '#2e2e2e', borderRadius: 12, padding: 12, gap: 2 },
  makroPreporukaBroj:  { fontSize: 18, fontWeight: '800' },
  makroPreporukaLabel: { fontSize: 11, color: TEXT_PRI, fontWeight: '600' },
  makroPreporukaOpis:  { fontSize: 9, color: TEXT_SEC, textAlign: 'center' },

  gumbSpremi:        { backgroundColor: AKCENT, borderRadius: 14, padding: 16, alignItems: 'center' },
  gumbSpremiAktivan: { backgroundColor: '#22c55e' },
  gumbSpremiTekst:   { color: '#fff', fontSize: 15, fontWeight: '700' },
});
