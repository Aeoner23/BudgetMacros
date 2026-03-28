import React, { useMemo, useState } from 'react';
import {
    Alert,
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useApp } from '../../context/AppContext';
import { puniKatalogPoTrgovini } from '../../data/puniKatalog';
import { Proizvod, sviProizvodiSortirani, TRGOVINE } from '../../data/trgovine';

const BG       = '#1a1a1a';
const SURFACE  = '#242424';
const BORDER   = '#2e2e2e';
const TEXT_PRI = '#f1f5f9';
const TEXT_SEC = '#94a3b8';
const AKCENT   = '#818cf8';
const CRVENA   = '#ef4444';

export default function KatalogEkran() {
  const [odabranaId,    setOdabranaId]    = useState<string | null>(null);
  const [globalSearch,  setGlobalSearch]  = useState('');
  const [puniKatalogId, setPuniKatalogId] = useState<string | null>(null);

  if (puniKatalogId) {
    return (
      <PuniKatalogEkran
        trgovinaId={puniKatalogId}
        onNazad={() => setPuniKatalogId(null)}
      />
    );
  }

  if (globalSearch.trim().length > 0) {
    return (
      <GlobalnaTrazilica
        upit={globalSearch}
        onPromijeniUpit={setGlobalSearch}
        onZatvori={() => setGlobalSearch('')}
      />
    );
  }

  if (odabranaId) {
    const t = TRGOVINE.find(t => t.id === odabranaId)!;
    return (
      <ProizvodiEkran
        trgovina={t}
        onNazad={() => setOdabranaId(null)}
        onPregledajSve={() => setPuniKatalogId(odabranaId)}
      />
    );
  }

  return (
    <PopisTrgovina
      onOdabir={setOdabranaId}
      onSearch={setGlobalSearch}
    />
  );
}

// ── Puni katalog ekran ────────────────────────────────────────────────────────
function PuniKatalogEkran({ trgovinaId, onNazad }: { trgovinaId: string; onNazad: () => void }) {
  const { dodajUListu, aktivnaLista } = useApp();
  const [odabranaKat, setOdabranaKat] = useState('Sve');
  const [traziUpit,   setTraziUpit]   = useState('');

  const trgovina = TRGOVINE.find(t => t.id === trgovinaId);
  const sviProizvodi = useMemo(() => puniKatalogPoTrgovini(trgovinaId), [trgovinaId]);

  const kategorije = useMemo(
    () => ['Sve', ...Array.from(new Set(sviProizvodi.map(p => p.kategorija)))],
    [sviProizvodi]
  );

  const filtrirani = useMemo(() => {
    let lista = odabranaKat === 'Sve'
      ? sviProizvodi
      : sviProizvodi.filter(p => p.kategorija === odabranaKat);
    if (traziUpit.trim()) {
      const q = traziUpit.toLowerCase();
      lista = lista.filter(p =>
        p.naziv.toLowerCase().includes(q) || p.opis.toLowerCase().includes(q)
      );
    }
    return lista;
  }, [sviProizvodi, odabranaKat, traziUpit]);

  function handleDodaj(p: typeof sviProizvodi[0]) {
    dodajUListu({ ...p });
    Alert.alert('Dodano ✓', `${p.naziv} dodan u listu`, [{ text: 'OK' }]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      {/* Zaglavlje */}
      <View style={pk.zaglavlje}>
        <TouchableOpacity onPress={onNazad} style={pk.nazadGumb}>
          <Text style={pk.nazadTekst}>← Nazad</Text>
        </TouchableOpacity>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={pk.naslov}>
            {trgovina?.emoji} {trgovina?.naziv ?? 'Sve'}
          </Text>
          <Text style={pk.podnaslov}>Puni katalog · {sviProizvodi.length} prehr. artikala</Text>
        </View>
        <View style={{ width: 60 }} />
      </View>

      {/* Tražilica */}
      <View style={pk.searchRed}>
        <Text style={{ fontSize: 14 }}>🔍</Text>
        <TextInput
          style={pk.searchInput}
          value={traziUpit}
          onChangeText={setTraziUpit}
          placeholder="Traži po nazivu..."
          placeholderTextColor={TEXT_SEC}
          keyboardAppearance="dark"
        />
        {traziUpit.length > 0 && (
          <TouchableOpacity onPress={() => setTraziUpit('')}>
            <Text style={{ color: TEXT_SEC, fontSize: 14, padding: 4 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Kategorije */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={{ maxHeight: 48, paddingVertical: 6 }}
        contentContainerStyle={{ paddingHorizontal: 12, gap: 8, alignItems: 'center' }}>
        {kategorije.map(k => (
          <TouchableOpacity key={k}
            style={[pk.katGumb, odabranaKat === k && pk.katGumbAktivan]}
            onPress={() => setOdabranaKat(k)}>
            <Text style={[pk.katTekst, odabranaKat === k && pk.katTekstAktivan]}>{k}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Broj rezultata */}
      <View style={pk.infoRed}>
        <Text style={pk.infoTekst}>{filtrirani.length} artikala</Text>
        <Text style={pk.infoNapomena}>Redovni asortiman · bez akcija</Text>
      </View>

      {/* Lista */}
      <FlatList
        data={filtrirani}
        keyExtractor={p => p.id}
        contentContainerStyle={{ padding: 12, gap: 8, paddingBottom: 32 }}
        ListEmptyComponent={
          <View style={pk.prazno}>
            <Text style={pk.praznoEmoji}>🔍</Text>
            <Text style={pk.praznoTekst}>Nema rezultata</Text>
          </View>
        }
        renderItem={({ item: p }) => {
          const uListi = aktivnaLista.some(s => s.proizvodId === p.id);
          return (
            <View style={pk.kartica}>
              <View style={pk.gornji}>
                <Text style={pk.emoji}>{p.slika}</Text>
                <View style={pk.info}>
                  <Text style={pk.naziv}>{p.naziv}</Text>
                  <Text style={pk.meta}>{p.kolicina} · {p.kategorija}</Text>
                  <Text style={pk.opis}>{p.opis}</Text>
                  <View style={pk.makrosiRed}>
                    <Text style={[pk.makro, { color: TEXT_PRI }]}>{p.makrosi.kalorije} kcal</Text>
                    <Text style={[pk.makro, { color: '#818cf8' }]}>P:{p.makrosi.proteini}g</Text>
                    <Text style={[pk.makro, { color: '#34d399' }]}>UH:{p.makrosi.ugljikohidrati}g</Text>
                    <Text style={[pk.makro, { color: '#fb923c' }]}>M:{p.makrosi.masti}g</Text>
                    <Text style={pk.na100g}>/ 100g</Text>
                  </View>
                </View>
                <View style={pk.desno}>
                  <Text style={pk.cijena}>€{p.cijena.toFixed(2)}</Text>
                  <TouchableOpacity
                    style={[pk.dodajBtn, uListi && pk.dodajBtnAktivan]}
                    onPress={() => handleDodaj(p)}>
                    <Text style={[pk.dodajBtnTekst, uListi && { color: '#22c55e' }]}>
                      {uListi ? '✓' : '+'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const pk = StyleSheet.create({
  zaglavlje:   { flexDirection: 'row', alignItems: 'center', paddingTop: 56, paddingHorizontal: 12, paddingBottom: 10, backgroundColor: '#1e1e1e', borderBottomWidth: 1, borderBottomColor: BORDER },
  nazadGumb:   { width: 60, padding: 4 },
  nazadTekst:  { color: AKCENT, fontSize: 14, fontWeight: '600' },
  naslov:      { fontSize: 16, fontWeight: '800', color: TEXT_PRI },
  podnaslov:   { fontSize: 11, color: TEXT_SEC, marginTop: 2 },
  searchRed:   { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e1e1e', borderBottomWidth: 1, borderBottomColor: BORDER, paddingHorizontal: 14, paddingVertical: 8, gap: 8 },
  searchInput: { flex: 1, color: TEXT_PRI, fontSize: 14, paddingVertical: 6 },
  katGumb:     { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 99, backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER },
  katGumbAktivan: { backgroundColor: AKCENT, borderColor: AKCENT },
  katTekst:    { fontSize: 12, color: TEXT_SEC, fontWeight: '600' },
  katTekstAktivan: { color: '#fff' },
  infoRed:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6 },
  infoTekst:   { fontSize: 12, color: AKCENT, fontWeight: '600' },
  infoNapomena: { fontSize: 11, color: TEXT_SEC },
  prazno:      { alignItems: 'center', padding: 40, gap: 8 },
  praznoEmoji: { fontSize: 36 },
  praznoTekst: { fontSize: 15, color: TEXT_SEC },
  kartica:     { backgroundColor: SURFACE, borderRadius: 12, borderWidth: 1, borderColor: BORDER, padding: 12 },
  gornji:      { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  emoji:       { fontSize: 26 },
  info:        { flex: 1, gap: 2 },
  naziv:       { fontSize: 14, fontWeight: '700', color: TEXT_PRI },
  meta:        { fontSize: 11, color: TEXT_SEC },
  opis:        { fontSize: 11, color: TEXT_SEC, fontStyle: 'italic' },
  makrosiRed:  { flexDirection: 'row', gap: 8, marginTop: 4, flexWrap: 'wrap', alignItems: 'center' },
  makro:       { fontSize: 11, fontWeight: '600' },
  na100g:      { fontSize: 10, color: TEXT_SEC },
  desno:       { alignItems: 'flex-end', gap: 6 },
  cijena:      { fontSize: 14, fontWeight: '800', color: TEXT_PRI },
  dodajBtn:    { width: 28, height: 28, borderRadius: 14, backgroundColor: AKCENT + '20', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: AKCENT + '44' },
  dodajBtnAktivan: { backgroundColor: '#22c55e20', borderColor: '#22c55e44' },
  dodajBtnTekst:   { fontSize: 16, fontWeight: '800', color: AKCENT },
});

// ── Globalna tražilica ────────────────────────────────────────────────────────
function GlobalnaTrazilica({ upit, onPromijeniUpit, onZatvori }:
  { upit: string; onPromijeniUpit: (s: string) => void; onZatvori: () => void }) {
  const { dodajUListu, aktivnaLista } = useApp();

  const rezultati = useMemo(() => {
    const q = upit.toLowerCase().trim();
    if (!q) return [];
    return sviProizvodiSortirani().filter(p =>
      p.naziv.toLowerCase().includes(q) ||
      p.kategorija.toLowerCase().includes(q) ||
      p.opis.toLowerCase().includes(q)
    );
  }, [upit]);

  function handleDodaj(p: typeof rezultati[0]) {
    dodajUListu({ ...p });
    Alert.alert('Dodano ✓', `${p.naziv} dodan u listu`, [{ text: 'OK' }]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <View style={gs.zaglavlje}>
        <View style={gs.searchRed}>
          <Text style={gs.searchIkona}>🔍</Text>
          <TextInput style={gs.searchInput} value={upit} onChangeText={onPromijeniUpit}
            placeholder="Pretraži sve akcijske proizvode..." placeholderTextColor={TEXT_SEC}
            autoFocus keyboardAppearance="dark" />
          {upit.length > 0 && (
            <TouchableOpacity onPress={() => onPromijeniUpit('')}>
              <Text style={gs.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity onPress={onZatvori}>
          <Text style={gs.odustaniTekst}>Odustani</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={rezultati}
        keyExtractor={p => p.id}
        contentContainerStyle={{ padding: 12, gap: 8, paddingBottom: 40 }}
        ListEmptyComponent={
          <View style={gs.prazno}>
            <Text style={gs.praznoEmoji}>🔍</Text>
            <Text style={gs.praznoTekst}>Nema rezultata za &quot;{upit}&quot;</Text>
            <Text style={gs.praznoOpis}>Pokušaj drugačiji pojam</Text>
          </View>
        }
        renderItem={({ item: p }) => {
          const uListi = aktivnaLista.some(s => s.proizvodId === p.id);
          return (
            <View style={[gs.kartica, p.naAkciji && gs.karticaAkcija]}>
              {p.naAkciji && (
                <View style={gs.akcijaBadge}>
                  <Text style={gs.akcijaBadgeTekst}>🔥 AKCIJA -{Math.round((1 - p.cijena / p.cijenaStara!) * 100)}%</Text>
                </View>
              )}
              <View style={gs.gornji}>
                <Text style={gs.emoji}>{p.slika}</Text>
                <View style={gs.info}>
                  <Text style={gs.naziv}>{p.naziv}</Text>
                  <Text style={gs.meta}>{p.trgovinaEmoji} {p.trgovinaNaziv} · {p.kategorija} · {p.kolicina}</Text>
                  <View style={gs.makrosiRed}>
                    <Text style={[gs.makro, { color: TEXT_PRI }]}>{p.makrosi.kalorije} kcal</Text>
                    <Text style={[gs.makro, { color: '#818cf8' }]}>P:{p.makrosi.proteini}g</Text>
                    <Text style={[gs.makro, { color: '#34d399' }]}>UH:{p.makrosi.ugljikohidrati}g</Text>
                    <Text style={[gs.makro, { color: '#fb923c' }]}>M:{p.makrosi.masti}g</Text>
                  </View>
                </View>
                <View style={gs.desno}>
                  <Text style={gs.cijena}>€{p.cijena.toFixed(2)}</Text>
                  {p.cijenaStara && <Text style={gs.cijenaStara}>€{p.cijenaStara.toFixed(2)}</Text>}
                  <TouchableOpacity style={[gs.dodajBtn, uListi && gs.dodajBtnAktivan]} onPress={() => handleDodaj(p)}>
                    <Text style={[gs.dodajBtnTekst, uListi && { color: '#22c55e' }]}>{uListi ? '✓' : '+'}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const gs = StyleSheet.create({
  zaglavlje:   { flexDirection: 'row', alignItems: 'center', paddingTop: 56, paddingHorizontal: 12, paddingBottom: 10, gap: 10, backgroundColor: '#1e1e1e', borderBottomWidth: 1, borderBottomColor: BORDER },
  searchRed:   { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#2e2e2e', borderRadius: 12, paddingHorizontal: 12, gap: 8 },
  searchIkona: { fontSize: 16 },
  searchInput: { flex: 1, color: TEXT_PRI, fontSize: 15, paddingVertical: 11 },
  clearBtn:    { color: TEXT_SEC, fontSize: 16, padding: 4 },
  odustaniTekst: { color: AKCENT, fontSize: 14, fontWeight: '600' },
  prazno:      { alignItems: 'center', padding: 40, gap: 10 },
  praznoEmoji: { fontSize: 40 },
  praznoTekst: { fontSize: 16, fontWeight: '700', color: TEXT_PRI },
  praznoOpis:  { fontSize: 13, color: TEXT_SEC },
  kartica:     { backgroundColor: SURFACE, borderRadius: 14, borderWidth: 1, borderColor: BORDER, padding: 12, gap: 8 },
  karticaAkcija: { borderColor: CRVENA + '44', backgroundColor: CRVENA + '08' },
  akcijaBadge:  { alignSelf: 'flex-start', backgroundColor: CRVENA + '22', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  akcijaBadgeTekst: { fontSize: 10, color: CRVENA, fontWeight: '800' },
  gornji:      { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  emoji:       { fontSize: 28 },
  info:        { flex: 1, gap: 2 },
  naziv:       { fontSize: 14, fontWeight: '700', color: TEXT_PRI },
  meta:        { fontSize: 11, color: TEXT_SEC },
  makrosiRed:  { flexDirection: 'row', gap: 8, marginTop: 3, flexWrap: 'wrap' },
  makro:       { fontSize: 11, fontWeight: '600' },
  desno:       { alignItems: 'flex-end', gap: 3 },
  cijena:      { fontSize: 15, fontWeight: '800', color: TEXT_PRI },
  cijenaStara: { fontSize: 11, color: TEXT_SEC, textDecorationLine: 'line-through' },
  dodajBtn:    { width: 28, height: 28, borderRadius: 14, backgroundColor: AKCENT + '20', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: AKCENT + '44' },
  dodajBtnAktivan: { backgroundColor: '#22c55e20', borderColor: '#22c55e44' },
  dodajBtnTekst:   { fontSize: 16, fontWeight: '800', color: AKCENT },
});

// ── Popis trgovina ────────────────────────────────────────────────────────────
function PopisTrgovina({ onOdabir, onSearch }:
  { onOdabir: (id: string) => void; onSearch: (s: string) => void }) {
  return (
    <ScrollView style={styles.zaslon} contentContainerStyle={styles.sadrzaj} showsVerticalScrollIndicator={false}>
      <View style={styles.zaglavlje}>
        <Text style={styles.naslov}>🏪 Katalog trgovina</Text>
        <Text style={styles.podnaslov}>
          {TRGOVINE.reduce((s, t) => s + t.ukupnoNaAkciji, 0)} akcija aktivno
        </Text>
      </View>

      <TouchableOpacity style={styles.searchBar} onPress={() => onSearch(' ')}>
        <Text style={styles.searchBarIkona}>🔍</Text>
        <Text style={styles.searchBarPlaceholder}>Pretraži akcijske proizvode svih trgovina...</Text>
      </TouchableOpacity>

      {TRGOVINE.map(t => {
        const ukupno   = t.proizvodi.length;
        const naAkciji = t.proizvodi.filter(p => p.naAkciji).length;
        const puniCount = puniKatalogPoTrgovini(t.id).length;
        return (
          <TouchableOpacity key={t.id} style={styles.karticaTrgovine} onPress={() => onOdabir(t.id)} activeOpacity={0.8}>
            <View style={[styles.karticaGlava, { backgroundColor: t.bojaPozadine }]}>
              <Text style={styles.emojiTrgovine}>{t.emoji}</Text>
              <View style={styles.karticaGlavaDesno}>
                <Text style={[styles.nazivTrgovine, { color: t.boja }]}>{t.naziv}</Text>
                <Text style={styles.katalogDo}>Vrijedi do {t.katalogVrijediDo}</Text>
              </View>
              <View style={[styles.akcijeBadge, { backgroundColor: t.boja + '22' }]}>
                <Text style={[styles.akcijeText, { color: t.boja }]}>{t.ukupnoNaAkciji} akcija</Text>
              </View>
            </View>
            <View style={styles.karticaTijelo}>
              <View style={styles.karticaTijeloRed}>
                <Text style={styles.karticaInfo}>🔥 {naAkciji} prikazano akcija</Text>
                <Text style={styles.karticaInfo}>📦 {ukupno + puniCount} ukupno</Text>
                <Text style={styles.karticaInfo}>🕐 {t.zadnjiRefresh}</Text>
              </View>
              <Text style={styles.karticaLink}>Pogledaj katalog →</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

// ── Ekran s akcijskim/kataloškim proizvodima ──────────────────────────────────
function ProizvodiEkran({ trgovina, onNazad, onPregledajSve }:
  { trgovina: typeof TRGOVINE[0]; onNazad: () => void; onPregledajSve: () => void }) {
  const [odabranaKat, setOdabranaKat] = useState('Sve');
  const [traziUpit,   setTraziUpit]   = useState('');
  const { dodajUListu, aktivnaLista } = useApp();

  const kategorije = ['Sve', ...Array.from(new Set(trgovina.proizvodi.map(p => p.kategorija)))];

  const filtrirani = useMemo(() => {
    let lista = odabranaKat === 'Sve'
      ? [...trgovina.proizvodi]
      : trgovina.proizvodi.filter(p => p.kategorija === odabranaKat);
    if (traziUpit.trim()) {
      const q = traziUpit.toLowerCase();
      lista = lista.filter(p =>
        p.naziv.toLowerCase().includes(q) || p.opis.toLowerCase().includes(q)
      );
    }
    return lista.sort((a, b) => {
      if (a.naAkciji && !b.naAkciji) return -1;
      if (!a.naAkciji && b.naAkciji) return 1;
      return 0;
    });
  }, [odabranaKat, traziUpit, trgovina.proizvodi]);

  function handleDodaj(p: Proizvod) {
    dodajUListu({ ...p, trgovinaId: trgovina.id, trgovinaNaziv: trgovina.naziv });
    Alert.alert('Dodano ✓', `${p.naziv} dodan u listu kupovine`, [{ text: 'OK' }]);
  }

  const brAkcija   = filtrirani.filter(p => p.naAkciji).length;
  const brRegular  = filtrirani.filter(p => !p.naAkciji).length;
  const puniCount  = puniKatalogPoTrgovini(trgovina.id).length;

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <View style={styles.zaglavljeProizvoda}>
        <TouchableOpacity onPress={onNazad} style={styles.gumbNazad}>
          <Text style={styles.gumbNazadTekst}>← Nazad</Text>
        </TouchableOpacity>
        <View style={styles.zaglavljeProizvodaNaslov}>
          <Text style={styles.emojiMali}>{trgovina.emoji}</Text>
          <Text style={[styles.naslovTrgovine, { color: trgovina.boja }]}>{trgovina.naziv}</Text>
        </View>
        <Text style={styles.vrijediDo}>do {trgovina.katalogVrijediDo}</Text>
      </View>

      <View style={styles.searchUnutar}>
        <Text style={{ fontSize: 14, marginRight: 6 }}>🔍</Text>
        <TextInput style={styles.searchUnutarInput} value={traziUpit} onChangeText={setTraziUpit}
          placeholder={`Traži u ${trgovina.naziv}...`} placeholderTextColor={TEXT_SEC}
          keyboardAppearance="dark" />
        {traziUpit.length > 0 && (
          <TouchableOpacity onPress={() => setTraziUpit('')}>
            <Text style={{ color: TEXT_SEC, fontSize: 14, padding: 4 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={styles.kategorijeScroll}
        contentContainerStyle={{ paddingHorizontal: 12, gap: 8, alignItems: 'center' }}>
        {kategorije.map(k => (
          <TouchableOpacity key={k}
            style={[styles.katGumb, odabranaKat === k && styles.katGumbAktivan]}
            onPress={() => setOdabranaKat(k)}>
            <Text style={[styles.katTekst, odabranaKat === k && styles.katTekstAktivan]}>{k}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {filtrirani.length > 0 && (
        <View style={styles.infoTraka}>
          {brAkcija > 0 && <Text style={styles.infoAkcija}>🔥 {brAkcija} na akciji</Text>}
          {brRegular > 0 && <Text style={styles.infoRegular}>· {brRegular} regularnih</Text>}
        </View>
      )}

      <FlatList
        data={filtrirani}
        keyExtractor={p => p.id}
        contentContainerStyle={{ padding: 12, gap: 10, paddingBottom: 16 }}
        ListFooterComponent={
          /* ── "Pregledaj sve" gumb na dnu ── */
          puniCount > 0 ? (
            <TouchableOpacity style={styles.gumbPregledajSve} onPress={onPregledajSve} activeOpacity={0.85}>
              <Text style={styles.gumbPregledajSveIkona}>📋</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.gumbPregledajSveNaslov}>Pregledaj sve</Text>
                <Text style={styles.gumbPregledajSveOpis}>
                  {puniCount} dodatnih prehrambenih artikala iz redovnog asortimana {trgovina.naziv}
                </Text>
              </View>
              <Text style={styles.gumbPregledajSveStrelica}>→</Text>
            </TouchableOpacity>
          ) : null
        }
        renderItem={({ item: p, index }) => {
          const uListi = aktivnaLista.some(s => s.proizvodId === p.id);
          const prikaziSeparator = index > 0 && !p.naAkciji && filtrirani[index - 1].naAkciji;
          return (
            <>
              {prikaziSeparator && (
                <View style={styles.separator}>
                  <View style={styles.separatorLinija} />
                  <Text style={styles.separatorTekst}>Redovna ponuda</Text>
                  <View style={styles.separatorLinija} />
                </View>
              )}
              <View style={[styles.proizvodKartica, p.naAkciji && styles.proizvodKarticaAkcija]}>
                {p.naAkciji && (
                  <View style={styles.akcijaBadge}>
                    <Text style={styles.akcijaBadgeTekst}>
                      🔥 AKCIJA {p.cijenaStara ? `-${Math.round((1 - p.cijena / p.cijenaStara) * 100)}%` : ''}
                    </Text>
                  </View>
                )}
                <View style={styles.proizvodGornji}>
                  <Text style={styles.proizvodEmoji}>{p.slika}</Text>
                  <View style={styles.proizvodInfo}>
                    <Text style={styles.proizvodNaziv}>{p.naziv}</Text>
                    <Text style={styles.proizvodKolicina}>{p.kolicina} · {p.kategorija}</Text>
                    <Text style={styles.proizvodOpis}>{p.opis}</Text>
                  </View>
                  <View style={styles.cijeneOmot}>
                    <Text style={styles.cijena}>€{p.cijena.toFixed(2)}</Text>
                    {p.cijenaStara && <Text style={styles.cijenaStara}>€{p.cijenaStara.toFixed(2)}</Text>}
                    {p.cijenaStara && (
                      <Text style={styles.ustedevina}>
                        -{Math.round((1 - p.cijena / p.cijenaStara) * 100)}%
                      </Text>
                    )}
                  </View>
                </View>
                <View style={styles.makrosiRed}>
                  {[
                    { naziv: 'Kcal', v: String(p.makrosi.kalorije),         boja: TEXT_PRI },
                    { naziv: 'P',    v: p.makrosi.proteini + 'g',            boja: '#818cf8' },
                    { naziv: 'UH',   v: p.makrosi.ugljikohidrati + 'g',      boja: '#34d399' },
                    { naziv: 'M',    v: p.makrosi.masti + 'g',               boja: '#fb923c' },
                  ].map(m => (
                    <View key={m.naziv} style={styles.makroChip}>
                      <Text style={[styles.makroChipVr, { color: m.boja }]}>{m.v}</Text>
                      <Text style={styles.makroChipNaz}>{m.naziv}</Text>
                    </View>
                  ))}
                  <Text style={styles.na100g}>/ 100g</Text>
                </View>
                <TouchableOpacity
                  style={[styles.gumbDodaj, uListi && styles.gumbDodajAktivan]}
                  onPress={() => handleDodaj(p)}
                  activeOpacity={0.8}>
                  <Text style={[styles.gumbDodajTekst, uListi && { color: '#22c55e' }]}>
                    {uListi ? '✓ U listi kupovine' : '+ Dodaj u listu'}
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          );
        }}
      />
    </View>
  );
}

// ── Stilovi ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  zaslon:  { flex: 1, backgroundColor: BG },
  sadrzaj: { padding: 16, paddingTop: 60, paddingBottom: 40, gap: 12 },
  zaglavlje:  { marginBottom: 4 },
  naslov:     { fontSize: 24, fontWeight: '800', color: TEXT_PRI, letterSpacing: -0.3 },
  podnaslov:  { fontSize: 13, color: TEXT_SEC, marginTop: 4 },

  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: SURFACE, borderRadius: 12, borderWidth: 1, borderColor: BORDER, paddingHorizontal: 14, paddingVertical: 13, gap: 8 },
  searchBarIkona: { fontSize: 16 },
  searchBarPlaceholder: { color: TEXT_SEC, fontSize: 14 },

  karticaTrgovine: { backgroundColor: SURFACE, borderRadius: 16, borderWidth: 1, borderColor: BORDER, overflow: 'hidden' },
  karticaGlava:    { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  emojiTrgovine:   { fontSize: 28 },
  karticaGlavaDesno: { flex: 1 },
  nazivTrgovine:   { fontSize: 18, fontWeight: '800', letterSpacing: -0.2 },
  katalogDo:       { fontSize: 11, color: TEXT_SEC, marginTop: 2 },
  akcijeBadge:     { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99 },
  akcijeText:      { fontSize: 11, fontWeight: '700' },
  karticaTijelo:   { padding: 14, paddingTop: 0, gap: 6 },
  karticaTijeloRed: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 },
  karticaInfo:     { fontSize: 11, color: TEXT_SEC },
  karticaLink:     { fontSize: 13, color: AKCENT, fontWeight: '600' },

  zaglavljeProizvoda: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 10, backgroundColor: '#1e1e1e', borderBottomWidth: 1, borderBottomColor: BORDER },
  gumbNazad:      { padding: 4 },
  gumbNazadTekst: { color: AKCENT, fontSize: 14, fontWeight: '600' },
  zaglavljeProizvodaNaslov: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  emojiMali:      { fontSize: 18 },
  naslovTrgovine: { fontSize: 17, fontWeight: '700' },
  vrijediDo:      { fontSize: 11, color: TEXT_SEC },

  searchUnutar:      { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e1e1e', borderBottomWidth: 1, borderBottomColor: BORDER, paddingHorizontal: 14, paddingVertical: 8, gap: 6 },
  searchUnutarInput: { flex: 1, color: TEXT_PRI, fontSize: 14, paddingVertical: 6 },

  kategorijeScroll: { maxHeight: 48, paddingVertical: 6 },
  katGumb:          { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 99, backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER },
  katGumbAktivan:   { backgroundColor: AKCENT, borderColor: AKCENT },
  katTekst:         { fontSize: 12, color: TEXT_SEC, fontWeight: '600' },
  katTekstAktivan:  { color: '#fff' },

  infoTraka:   { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6, gap: 6 },
  infoAkcija:  { fontSize: 12, color: CRVENA, fontWeight: '700' },
  infoRegular: { fontSize: 12, color: TEXT_SEC },

  separator:       { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 4 },
  separatorLinija: { flex: 1, height: 1, backgroundColor: BORDER },
  separatorTekst:  { fontSize: 11, color: TEXT_SEC, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },

  // "Pregledaj sve" gumb
  gumbPregledajSve: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: AKCENT + '15', borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: AKCENT + '44', marginTop: 4, marginBottom: 16,
  },
  gumbPregledajSveIkona:   { fontSize: 28 },
  gumbPregledajSveNaslov:  { fontSize: 15, fontWeight: '700', color: TEXT_PRI },
  gumbPregledajSveOpis:    { fontSize: 12, color: TEXT_SEC, marginTop: 2 },
  gumbPregledajSveStrelica: { fontSize: 18, color: AKCENT, fontWeight: '700' },

  proizvodKartica:       { backgroundColor: SURFACE, borderRadius: 14, borderWidth: 1, borderColor: BORDER, padding: 14, gap: 10 },
  proizvodKarticaAkcija: { borderColor: CRVENA + '44', backgroundColor: CRVENA + '06' },
  akcijaBadge:           { alignSelf: 'flex-start', backgroundColor: CRVENA + '22', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  akcijaBadgeTekst:      { fontSize: 10, color: CRVENA, fontWeight: '800', letterSpacing: 0.5 },

  proizvodGornji:   { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  proizvodEmoji:    { fontSize: 32 },
  proizvodInfo:     { flex: 1 },
  proizvodNaziv:    { fontSize: 15, fontWeight: '700', color: TEXT_PRI },
  proizvodKolicina: { fontSize: 12, color: TEXT_SEC, marginTop: 2 },
  proizvodOpis:     { fontSize: 12, color: TEXT_SEC, marginTop: 2, fontStyle: 'italic' },
  cijeneOmot:       { alignItems: 'flex-end' },
  cijena:           { fontSize: 17, fontWeight: '800', color: TEXT_PRI },
  cijenaStara:      { fontSize: 12, color: TEXT_SEC, textDecorationLine: 'line-through', marginTop: 1 },
  ustedevina:       { fontSize: 12, color: '#22c55e', fontWeight: '700', marginTop: 2 },

  makrosiRed:   { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  makroChip:    { alignItems: 'center', backgroundColor: '#2e2e2e', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  makroChipVr:  { fontSize: 13, fontWeight: '700' },
  makroChipNaz: { fontSize: 10, color: TEXT_SEC },
  na100g:       { fontSize: 10, color: TEXT_SEC, marginLeft: 4 },

  gumbDodaj:        { backgroundColor: '#818cf820', borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: AKCENT + '44' },
  gumbDodajAktivan: { backgroundColor: '#22c55e20', borderColor: '#22c55e44' },
  gumbDodajTekst:   { fontSize: 13, fontWeight: '700', color: AKCENT },
});
