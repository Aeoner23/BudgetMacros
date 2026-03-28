import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    MakrosiNa100g,
    UnosObroka, VrstaObroka,
    makroziZaUnos,
    useApp,
} from '../../context/AppContext';
import {
    PREPORUCENI_OBROCI, PreporučeniObrok,
    makrosiObroka,
} from '../../data/preporuceniObroci';
import { TRGOVINE, sviProizvodiSortirani } from '../../data/trgovine';

const BG       = '#1a1a1a';
const SURFACE  = '#242424';
const BORDER   = '#2e2e2e';
const TEXT_PRI = '#f1f5f9';
const TEXT_SEC = '#94a3b8';
const AKCENT   = '#818cf8';
const ZELENA   = '#22c55e';
const CRVENA   = '#ef4444';
const NARANCASTA = '#f59e0b';
const GOLD     = '#d4af37';

const VRSTE_OBROKA: { id: VrstaObroka; naziv: string; emoji: string; opis: string }[] = [
  { id: 'dorucak', naziv: 'Doručak', emoji: '🌅', opis: 'Jutarnji obrok' },
  { id: 'rucak',   naziv: 'Ručak',   emoji: '☀️', opis: 'Podnevni obrok' },
  { id: 'vecera',  naziv: 'Večera',  emoji: '🌙', opis: 'Večernji obrok' },
  { id: 'uzina',   naziv: 'Užina',   emoji: '🍎', opis: 'Međuobrok' },
];

// ── Open Food Facts ───────────────────────────────────────────────────────────
async function dohvatiProizvodBarcodom(barcode: string): Promise<{
  naziv: string; slika: string; makrosi: MakrosiNa100g; nadenBarcode: string;
} | null> {
  try {
    const res = await fetch(
      `https://world.openfoodfacts.org/api/v2/product/${barcode}.json?fields=product_name,image_front_small_url,nutriments`,
      { headers: { 'User-Agent': 'BudzetApp/1.0' } }
    );
    const data = await res.json();
    if (data.status !== 1 || !data.product) return null;
    const p = data.product;
    const n = p.nutriments ?? {};
    return {
      naziv: p.product_name || 'Nepoznat proizvod',
      slika: p.image_front_small_url || '📦',
      nadenBarcode: barcode,
      makrosi: {
        kalorije:       Math.round(n['energy-kcal_100g'] ?? n['energy-kcal'] ?? 0),
        proteini:       Math.round((n.proteins_100g ?? n.proteins ?? 0) * 10) / 10,
        ugljikohidrati: Math.round((n.carbohydrates_100g ?? n.carbohydrates ?? 0) * 10) / 10,
        masti:          Math.round((n.fat_100g ?? n.fat ?? 0) * 10) / 10,
      },
    };
  } catch { return null; }
}

// ── Makro Chip ────────────────────────────────────────────────────────────────
function MakroChip({ naziv, vrijednost, boja }: { naziv: string; vrijednost: string; boja: string }) {
  return (
    <View style={ch.omot}>
      <Text style={[ch.vr, { color: boja }]}>{vrijednost}</Text>
      <Text style={ch.naz}>{naziv}</Text>
    </View>
  );
}
const ch = StyleSheet.create({
  omot: { alignItems: 'center', backgroundColor: '#2e2e2e', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  vr:   { fontSize: 13, fontWeight: '700' },
  naz:  { fontSize: 9, color: TEXT_SEC, marginTop: 1 },
});

// ── Scanner Modal ─────────────────────────────────────────────────────────────
function ScannerModal({ vidljiv, onSken, onZatvori }:
  { vidljiv: boolean; onSken: (b: string) => void; onZatvori: () => void }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [skenirano, setSkenirano] = useState(false);
  useEffect(() => { if (vidljiv) setSkenirano(false); }, [vidljiv]);
  if (!vidljiv) return null;

  if (!permission?.granted) {
    return (
      <Modal visible animationType="slide" presentationStyle="pageSheet">
        <View style={sc.zaslon}>
          <Text style={sc.naslov}>📷 Kamera</Text>
          <Text style={sc.opis}>Potreban pristup kameri za skeniranje barkoda.</Text>
          <TouchableOpacity style={sc.gumb} onPress={requestPermission}>
            <Text style={sc.gumbTekst}>Dozvoli kameru</Text>
          </TouchableOpacity>
          <TouchableOpacity style={sc.gumbOdustani} onPress={onZatvori}>
            <Text style={sc.gumbOdustaniTekst}>Odustani</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  }
  return (
    <Modal visible animationType="slide" presentationStyle="pageSheet">
      <View style={sc.zaslon}>
        <View style={sc.zaglavlje}>
          <Text style={sc.naslov}>📦 Skeniraj barkod</Text>
          <TouchableOpacity onPress={onZatvori} style={sc.zatvoriGumb}>
            <Text style={sc.zatvoriTekst}>✕</Text>
          </TouchableOpacity>
        </View>
        <Text style={sc.uputa}>Usmjeri kameru prema barkodu na proizvodu</Text>
        <View style={sc.kameraOmot}>
          <CameraView style={sc.kamera} facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128', 'code39'] }}
            onBarcodeScanned={skenirano ? undefined : ({ data }) => { setSkenirano(true); onSken(data); }}
          />
          <View style={sc.okvir}>
            {[sc.kutGL, sc.kutGD, sc.kutDL, sc.kutDD].map((s, i) => <View key={i} style={[sc.kut, s]} />)}
          </View>
        </View>
        <TouchableOpacity style={sc.gumbOdustani} onPress={onZatvori}>
          <Text style={sc.gumbOdustaniTekst}>Odustani</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}
const K = 20;
const sc = StyleSheet.create({
  zaslon: { flex: 1, backgroundColor: BG, padding: 20, paddingTop: 40 },
  zaglavlje: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  naslov: { fontSize: 20, fontWeight: '800', color: TEXT_PRI },
  zatvoriGumb: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#2e2e2e', alignItems: 'center', justifyContent: 'center' },
  zatvoriTekst: { color: TEXT_SEC, fontSize: 14, fontWeight: '700' },
  uputa: { fontSize: 13, color: TEXT_SEC, marginBottom: 20 },
  opis: { fontSize: 14, color: TEXT_SEC, marginBottom: 20, lineHeight: 22 },
  kameraOmot: { flex: 1, borderRadius: 20, overflow: 'hidden', position: 'relative', maxHeight: 420 },
  kamera: { flex: 1 },
  okvir: { position: 'absolute', top: '50%', left: '50%', width: 220, height: 140, marginTop: -70, marginLeft: -110 },
  kut: { position: 'absolute', width: K, height: K, borderColor: AKCENT, borderWidth: 3 },
  kutGL: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 4 },
  kutGD: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 4 },
  kutDL: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 4 },
  kutDD: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 4 },
  gumb: { backgroundColor: AKCENT, borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 16 },
  gumbTekst: { color: '#fff', fontWeight: '700', fontSize: 15 },
  gumbOdustani: { borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 10, backgroundColor: '#2e2e2e' },
  gumbOdustaniTekst: { color: TEXT_SEC, fontWeight: '600', fontSize: 14 },
});

// ── Gramaza modal ─────────────────────────────────────────────────────────────
interface ProizvodZaUnos {
  naziv: string; slika: string; makrosiNa100g: MakrosiNa100g; barcode?: string;
}

function GramazaModal({ vidljiv, vrstaObroka, proizvod, onDodaj, onZatvori }:
  { vidljiv: boolean; vrstaObroka: VrstaObroka; proizvod: ProizvodZaUnos | null;
    onDodaj: (u: Omit<UnosObroka, 'id' | 'datumISO'> & { datumISO?: string }) => void; onZatvori: () => void }) {
  const [gramaza, setGramaza] = useState('100');
  useEffect(() => { if (vidljiv) setGramaza('100'); }, [vidljiv, proizvod]);
  if (!proizvod) return null;
  const g = Math.max(parseFloat(gramaza) || 0, 0);
  const f = g / 100;
  const vrstaInfo = VRSTE_OBROKA.find(v => v.id === vrstaObroka)!;
  return (
    <Modal visible={vidljiv} animationType="slide" presentationStyle="pageSheet">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={gm.zaslon} contentContainerStyle={{ padding: 20, paddingTop: 40, gap: 16 }}>
          <View style={gm.zaglavlje}>
            <View style={{ flex: 1, marginRight: 12 }}>
              <Text style={gm.naslov}>{proizvod.slika.startsWith('http') ? '📦' : proizvod.slika} {proizvod.naziv}</Text>
              <Text style={gm.podnaslov}>{vrstaInfo.emoji} {vrstaInfo.naziv}</Text>
            </View>
            <TouchableOpacity onPress={onZatvori} style={gm.zatvoriGumb}><Text style={gm.zatvoriTekst}>✕</Text></TouchableOpacity>
          </View>
          <View style={gm.sekcija}>
            <Text style={gm.sekcijaLabel}>Na 100 g / 100 ml</Text>
            <View style={gm.makrosiRed}>
              <MakroChip naziv="kcal" vrijednost={String(proizvod.makrosiNa100g.kalorije)} boja={TEXT_PRI} />
              <MakroChip naziv="Proteini" vrijednost={`${proizvod.makrosiNa100g.proteini}g`} boja="#818cf8" />
              <MakroChip naziv="UH" vrijednost={`${proizvod.makrosiNa100g.ugljikohidrati}g`} boja="#34d399" />
              <MakroChip naziv="Masti" vrijednost={`${proizvod.makrosiNa100g.masti}g`} boja="#fb923c" />
            </View>
          </View>
          <View style={gm.sekcija}>
            <Text style={gm.sekcijaLabel}>Koliko si pojeo/la?</Text>
            <View style={gm.inputRed}>
              <TextInput style={gm.input} value={gramaza} onChangeText={setGramaza}
                keyboardType="decimal-pad" keyboardAppearance="dark" selectTextOnFocus
                placeholder="100" placeholderTextColor={TEXT_SEC} />
              <Text style={gm.jedinica}>g / ml</Text>
            </View>
            <View style={gm.brziGumbi}>
              {[50, 100, 150, 200, 250, 300].map(v => (
                <TouchableOpacity key={v} style={[gm.brziGumb, gramaza === String(v) && gm.brziGumbAktivan]} onPress={() => setGramaza(String(v))}>
                  <Text style={[gm.brziGumbTekst, gramaza === String(v) && { color: '#fff' }]}>{v}g</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          {g > 0 && (
            <View style={gm.preview}>
              <Text style={gm.previewNaslov}>Za {g}g unosa:</Text>
              <View style={gm.makrosiRed}>
                <MakroChip naziv="kcal" vrijednost={String(Math.round(proizvod.makrosiNa100g.kalorije * f))} boja={TEXT_PRI} />
                <MakroChip naziv="Proteini" vrijednost={`${(proizvod.makrosiNa100g.proteini * f).toFixed(1)}g`} boja="#818cf8" />
                <MakroChip naziv="UH" vrijednost={`${(proizvod.makrosiNa100g.ugljikohidrati * f).toFixed(1)}g`} boja="#34d399" />
                <MakroChip naziv="Masti" vrijednost={`${(proizvod.makrosiNa100g.masti * f).toFixed(1)}g`} boja="#fb923c" />
              </View>
            </View>
          )}
          <TouchableOpacity style={gm.gumbDodaj} onPress={() => {
            if (g <= 0) { Alert.alert('Unesi gramažu', 'Gramaža mora biti > 0'); return; }
            onDodaj({ naziv: proizvod.naziv, slika: proizvod.slika, gramaza: g, makrosiNa100g: proizvod.makrosiNa100g, barcode: proizvod.barcode, vrstaObroka });
            onZatvori();
          }}>
            <Text style={gm.gumbDodajTekst}>+ Dodaj u {vrstaInfo.naziv.toLowerCase()}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
const gm = StyleSheet.create({
  zaslon: { flex: 1, backgroundColor: BG },
  zaglavlje: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  naslov: { fontSize: 17, fontWeight: '800', color: TEXT_PRI },
  podnaslov: { fontSize: 13, color: TEXT_SEC, marginTop: 4 },
  zatvoriGumb: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#2e2e2e', alignItems: 'center', justifyContent: 'center' },
  zatvoriTekst: { color: TEXT_SEC, fontSize: 14, fontWeight: '700' },
  sekcija: { gap: 10 },
  sekcijaLabel: { fontSize: 12, color: TEXT_SEC, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  makrosiRed: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  inputRed: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2e2e2e', borderRadius: 12, borderWidth: 1, borderColor: BORDER },
  input: { flex: 1, color: TEXT_PRI, fontSize: 24, fontWeight: '700', paddingHorizontal: 16, paddingVertical: 14 },
  jedinica: { color: TEXT_SEC, fontSize: 16, paddingRight: 16 },
  brziGumbi: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  brziGumb: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 8, backgroundColor: '#2e2e2e', borderWidth: 1, borderColor: BORDER },
  brziGumbAktivan: { backgroundColor: AKCENT, borderColor: AKCENT },
  brziGumbTekst: { fontSize: 13, color: TEXT_SEC, fontWeight: '600' },
  preview: { backgroundColor: '#818cf810', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: AKCENT + '33', gap: 10 },
  previewNaslov: { fontSize: 13, color: AKCENT, fontWeight: '600' },
  gumbDodaj: { backgroundColor: ZELENA, borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 8 },
  gumbDodajTekst: { color: '#fff', fontSize: 16, fontWeight: '800' },
});

// ── Unos modal ────────────────────────────────────────────────────────────────
function UnosModal({ vidljiv, vrstaObroka, onOdabir, onZatvori }:
  { vidljiv: boolean; vrstaObroka: VrstaObroka; onOdabir: (p: ProizvodZaUnos) => void; onZatvori: () => void }) {
  const [tab, setTab]       = useState<'katalog' | 'rucno'>('katalog');
  const [upit, setUpit]     = useState('');
  const [naziv, setNaziv]   = useState('');
  const [kal100, setKal100] = useState('');
  const [pro100, setPro100] = useState('');
  const [uh100, setUh100]   = useState('');
  const [mas100, setMas100] = useState('');
  useEffect(() => { if (vidljiv) { setUpit(''); setTab('katalog'); setNaziv(''); setKal100(''); setPro100(''); setUh100(''); setMas100(''); } }, [vidljiv]);
  const vrstaInfo    = VRSTE_OBROKA.find(v => v.id === vrstaObroka)!;
  const sviProizvodi = useMemo(() => sviProizvodiSortirani(), []);
  const filtrirani   = useMemo(() => {
    const q = upit.toLowerCase().trim();
    if (!q) return sviProizvodi.slice(0, 30);
    return sviProizvodi.filter(p => p.naziv.toLowerCase().includes(q) || p.kategorija.toLowerCase().includes(q) || p.opis.toLowerCase().includes(q)).slice(0, 50);
  }, [upit, sviProizvodi]);

  return (
    <Modal visible={vidljiv} animationType="slide" presentationStyle="pageSheet">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={{ flex: 1, backgroundColor: BG }}>
          <View style={um.zaglavlje}>
            <View><Text style={um.naslov}>Dodaj namirnicu</Text><Text style={um.podnaslov}>{vrstaInfo.emoji} {vrstaInfo.naziv}</Text></View>
            <TouchableOpacity onPress={onZatvori} style={um.zatvoriGumb}><Text style={um.zatvoriTekst}>✕</Text></TouchableOpacity>
          </View>
          <View style={um.tabs}>
            <TouchableOpacity style={[um.tab, tab === 'katalog' && um.tabAktivan]} onPress={() => setTab('katalog')}>
              <Text style={[um.tabTekst, tab === 'katalog' && um.tabTekstAktivan]}>🏪 Iz kataloga</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[um.tab, tab === 'rucno' && um.tabAktivan]} onPress={() => setTab('rucno')}>
              <Text style={[um.tabTekst, tab === 'rucno' && um.tabTekstAktivan]}>✏️ Ručni unos</Text>
            </TouchableOpacity>
          </View>
          {tab === 'katalog' && (
            <View style={{ flex: 1 }}>
              <View style={um.searchRed}>
                <Text style={{ fontSize: 16 }}>🔍</Text>
                <TextInput style={um.searchInput} value={upit} onChangeText={setUpit} placeholder="Pretraži sve proizvode..." placeholderTextColor={TEXT_SEC} keyboardAppearance="dark" autoFocus={tab === 'katalog'} />
                {upit.length > 0 && <TouchableOpacity onPress={() => setUpit('')}><Text style={{ color: TEXT_SEC, fontSize: 14, padding: 4 }}>✕</Text></TouchableOpacity>}
              </View>
              {!upit && <Text style={um.hint}>Prikazujem {filtrirani.length} popularnih · akcije su prve 🔥</Text>}
              <FlatList data={filtrirani} keyExtractor={p => p.id} keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ padding: 12, gap: 8, paddingBottom: 20 }}
                renderItem={({ item: p }) => (
                  <TouchableOpacity style={[um.stavkaKartica, p.naAkciji && um.stavkaKarticaAkcija]}
                    onPress={() => onOdabir({ naziv: p.naziv, slika: p.slika, makrosiNa100g: { kalorije: p.makrosi.kalorije, proteini: p.makrosi.proteini, ugljikohidrati: p.makrosi.ugljikohidrati, masti: p.makrosi.masti } })}
                    activeOpacity={0.8}>
                    <Text style={um.stavkaEmoji}>{p.slika}</Text>
                    <View style={um.stavkaInfo}>
                      <View style={um.stavkaNaslovRed}>
                        <Text style={um.stavkaNaziv} numberOfLines={1}>{p.naziv}</Text>
                        {p.naAkciji && p.cijenaStara && <View style={um.akcijaBadge}><Text style={um.akcijaBadgeTekst}>🔥 -{Math.round((1 - p.cijena / p.cijenaStara) * 100)}%</Text></View>}
                      </View>
                      <Text style={um.stavkaMeta}>{p.trgovinaEmoji} {p.trgovinaNaziv} · {p.kolicina}</Text>
                      <View style={um.stavkaMakrosi}>
                        <Text style={[um.stavkaMakro, { color: TEXT_PRI }]}>{p.makrosi.kalorije} kcal</Text>
                        <Text style={[um.stavkaMakro, { color: '#818cf8' }]}>P:{p.makrosi.proteini}g</Text>
                        <Text style={[um.stavkaMakro, { color: '#34d399' }]}>UH:{p.makrosi.ugljikohidrati}g</Text>
                        <Text style={[um.stavkaMakro, { color: '#fb923c' }]}>M:{p.makrosi.masti}g</Text>
                      </View>
                    </View>
                    <Text style={um.stavkaCijena}>€{p.cijena.toFixed(2)}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}
          {tab === 'rucno' && (
            <ScrollView contentContainerStyle={um.rucnoSadrzaj} keyboardShouldPersistTaps="handled">
              <View style={um.polje}><Text style={um.poljeLabel}>Naziv namirnice *</Text><TextInput style={um.poljeInput} value={naziv} onChangeText={setNaziv} placeholder="npr. Kuhana piletina" placeholderTextColor={TEXT_SEC} keyboardAppearance="dark" /></View>
              <Text style={um.sekcijaNaslov}>Makrosi na 100g / 100ml</Text>
              {[{ label: 'Kalorije (kcal)', val: kal100, set: setKal100 }, { label: 'Proteini (g)', val: pro100, set: setPro100 }, { label: 'Ugljikohidrati (g)', val: uh100, set: setUh100 }, { label: 'Masti (g)', val: mas100, set: setMas100 }].map(f => (
                <View key={f.label} style={um.polje}><Text style={um.poljeLabel}>{f.label}</Text><TextInput style={um.poljeInput} value={f.val} onChangeText={f.set} keyboardType="decimal-pad" keyboardAppearance="dark" placeholder="0" placeholderTextColor={TEXT_SEC} /></View>
              ))}
              <TouchableOpacity style={um.gumbNastavak} onPress={() => {
                if (!naziv.trim()) { Alert.alert('Unesi naziv', 'Naziv namirnice je obavezan.'); return; }
                onOdabir({ naziv: naziv.trim(), slika: '🍽️', makrosiNa100g: { kalorije: parseFloat(kal100) || 0, proteini: parseFloat(pro100) || 0, ugljikohidrati: parseFloat(uh100) || 0, masti: parseFloat(mas100) || 0 } });
              }}><Text style={um.gumbNastavakTekst}>Nastavi →</Text></TouchableOpacity>
            </ScrollView>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
const um = StyleSheet.create({
  zaglavlje: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 16, paddingTop: 40, paddingBottom: 12 },
  naslov: { fontSize: 20, fontWeight: '800', color: TEXT_PRI },
  podnaslov: { fontSize: 13, color: TEXT_SEC, marginTop: 2 },
  zatvoriGumb: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#2e2e2e', alignItems: 'center', justifyContent: 'center' },
  zatvoriTekst: { color: TEXT_SEC, fontSize: 14, fontWeight: '700' },
  tabs: { flexDirection: 'row', backgroundColor: SURFACE, marginHorizontal: 12, marginBottom: 4, borderRadius: 12, borderWidth: 1, borderColor: BORDER, padding: 3 },
  tab: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  tabAktivan: { backgroundColor: AKCENT },
  tabTekst: { fontSize: 13, fontWeight: '600', color: TEXT_SEC },
  tabTekstAktivan: { color: '#fff' },
  searchRed: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2e2e2e', borderRadius: 12, marginHorizontal: 12, marginBottom: 6, paddingHorizontal: 12, gap: 8 },
  searchInput: { flex: 1, color: TEXT_PRI, fontSize: 14, paddingVertical: 11 },
  hint: { fontSize: 11, color: TEXT_SEC, paddingHorizontal: 14, marginBottom: 4 },
  stavkaKartica: { flexDirection: 'row', alignItems: 'center', backgroundColor: SURFACE, borderRadius: 12, padding: 12, gap: 10, borderWidth: 1, borderColor: BORDER },
  stavkaKarticaAkcija: { borderColor: CRVENA + '44', backgroundColor: CRVENA + '06' },
  stavkaEmoji: { fontSize: 26 },
  stavkaInfo: { flex: 1, gap: 2 },
  stavkaNaslovRed: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  stavkaNaziv: { fontSize: 14, fontWeight: '700', color: TEXT_PRI, flex: 1 },
  akcijaBadge: { backgroundColor: CRVENA + '22', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5 },
  akcijaBadgeTekst: { fontSize: 9, color: CRVENA, fontWeight: '800' },
  stavkaMeta: { fontSize: 11, color: TEXT_SEC },
  stavkaMakrosi: { flexDirection: 'row', gap: 8, marginTop: 2 },
  stavkaMakro: { fontSize: 11, fontWeight: '600' },
  stavkaCijena: { fontSize: 14, fontWeight: '800', color: TEXT_PRI },
  rucnoSadrzaj: { padding: 16, gap: 12, paddingBottom: 40 },
  sekcijaNaslov: { fontSize: 12, color: TEXT_SEC, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  polje: { gap: 6 },
  poljeLabel: { fontSize: 12, color: TEXT_SEC },
  poljeInput: { backgroundColor: '#2e2e2e', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, color: TEXT_PRI, fontSize: 16, borderWidth: 1, borderColor: BORDER },
  gumbNastavak: { backgroundColor: AKCENT, borderRadius: 14, padding: 14, alignItems: 'center', marginTop: 8 },
  gumbNastavakTekst: { color: '#fff', fontSize: 15, fontWeight: '700' },
});

// ── Modal: Preporučeni obroci ─────────────────────────────────────────────────
function PreporuceniObrociModal({ vidljiv, onZatvori, onDodajUListu }:
  { vidljiv: boolean; onZatvori: () => void; onDodajUListu: (obrok: PreporučeniObrok) => void }) {
  const [odabranaVrsta, setOdabranaVrsta]       = useState<VrstaObroka | 'sve'>('sve');
  const [odabranaTrgovina, setOdabranaTrgovina] = useState<string>('sve');

  const filtrirani = useMemo(() => PREPORUCENI_OBROCI.filter(o => {
    const vrstaOk    = odabranaVrsta === 'sve'    || o.vrstaObroka === odabranaVrsta;
    const trgovinaOk = odabranaTrgovina === 'sve' || o.trgovinaId === odabranaTrgovina;
    return vrstaOk && trgovinaOk;
  }), [odabranaVrsta, odabranaTrgovina]);

  const trgovine = useMemo(() => {
    const ids = [...new Set(PREPORUCENI_OBROCI.map(o => o.trgovinaId))];
    return ids.map(id => { const o = PREPORUCENI_OBROCI.find(x => x.trgovinaId === id)!; return { id, naziv: o.trgovinaNaziv, emoji: o.trgovinaEmoji }; });
  }, []);

  return (
    <Modal visible={vidljiv} animationType="slide" presentationStyle="pageSheet">
      <View style={{ flex: 1, backgroundColor: BG }}>
        <View style={po.zaglavlje}>
          <View><Text style={po.naslov}>🔥 Preporučeni obroci</Text><Text style={po.podnaslov}>Složeni od akcijskih proizvoda · 1 obrok = 1 trgovina</Text></View>
          <TouchableOpacity onPress={onZatvori} style={po.zatvoriGumb}><Text style={po.zatvoriTekst}>✕</Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 46 }} contentContainerStyle={{ paddingHorizontal: 12, gap: 8, alignItems: 'center', paddingVertical: 6 }}>
          {[{ id: 'sve' as const, naziv: 'Sve', emoji: '🍽️' }, ...VRSTE_OBROKA.map(v => ({ id: v.id as VrstaObroka | 'sve', naziv: v.naziv, emoji: v.emoji }))].map(v => (
            <TouchableOpacity key={v.id} style={[po.filterGumb, odabranaVrsta === v.id && po.filterGumbAktivan]} onPress={() => setOdabranaVrsta(v.id as VrstaObroka | 'sve')}>
              <Text style={[po.filterTekst, odabranaVrsta === v.id && po.filterTekstAktivan]}>{v.emoji} {v.naziv}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 42 }} contentContainerStyle={{ paddingHorizontal: 12, gap: 8, alignItems: 'center', paddingVertical: 4 }}>
          <TouchableOpacity style={[po.trgovinaGumb, odabranaTrgovina === 'sve' && po.trgovinaGumbAktivan]} onPress={() => setOdabranaTrgovina('sve')}>
            <Text style={[po.trgovinaTekst, odabranaTrgovina === 'sve' && po.trgovinaTekstAktivan]}>Sve trgovine</Text>
          </TouchableOpacity>
          {trgovine.map(t => (
            <TouchableOpacity key={t.id} style={[po.trgovinaGumb, odabranaTrgovina === t.id && po.trgovinaGumbAktivan]} onPress={() => setOdabranaTrgovina(t.id)}>
              <Text style={[po.trgovinaTekst, odabranaTrgovina === t.id && po.trgovinaTekstAktivan]}>{t.emoji} {t.naziv}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <FlatList data={filtrirani} keyExtractor={o => o.id} contentContainerStyle={{ padding: 12, gap: 12, paddingBottom: 40 }}
          ListEmptyComponent={<View style={po.prazno}><Text style={po.praznoEmoji}>🍽️</Text><Text style={po.praznoTekst}>Nema obroka za odabrani filter</Text></View>}
          renderItem={({ item: obrok }) => {
            const makrosi   = makrosiObroka(obrok);
            const vrstaInfo = VRSTE_OBROKA.find(v => v.id === obrok.vrstaObroka)!;
            return (
              <View style={[po.obrokKartica, obrok.naAkciji && po.obrokKarticaAkcija]}>
                <View style={po.obrokGlava}>
                  <Text style={po.obrokEmoji}>{obrok.emoji}</Text>
                  <View style={{ flex: 1 }}>
                    <View style={po.obrokNaslovRed}>
                      <Text style={po.obrokNaziv}>{obrok.naziv}</Text>
                      {obrok.naAkciji && <View style={po.akcijaBadge}><Text style={po.akcijaBadgeTekst}>🔥 AKCIJA</Text></View>}
                    </View>
                    <Text style={po.obrokMeta}>{vrstaInfo.emoji} {vrstaInfo.naziv} · {obrok.trgovinaEmoji} {obrok.trgovinaNaziv}</Text>
                    <Text style={po.obrokOpis}>{obrok.opis}</Text>
                  </View>
                </View>
                <View style={po.makrosiRed}>
                  <MakroChip naziv="kcal" vrijednost={String(makrosi.kalorije)} boja={TEXT_PRI} />
                  <MakroChip naziv="Proteini" vrijednost={`${makrosi.proteini.toFixed(1)}g`} boja="#818cf8" />
                  <MakroChip naziv="UH" vrijednost={`${makrosi.ugljikohidrati.toFixed(1)}g`} boja="#34d399" />
                  <MakroChip naziv="Masti" vrijednost={`${makrosi.masti.toFixed(1)}g`} boja="#fb923c" />
                </View>
                <View style={po.sastojciOmot}>
                  <Text style={po.sastojciNaslov}>Sastojci ({obrok.sastojci.length}):</Text>
                  {obrok.sastojci.map(s => (
                    <View key={s.proizvodId} style={po.sastojak}>
                      <Text style={po.sastajakEmoji}>{s.slika}</Text>
                      <Text style={po.sastajakNaziv}>{s.naziv}</Text>
                      <Text style={po.sastajakGramaza}>{s.gramaza}g</Text>
                    </View>
                  ))}
                </View>
                <View style={po.obrokDno}>
                  <View>
                    <Text style={po.obrokCijena}>≈ €{obrok.ukupnaCijena.toFixed(2)}</Text>
                    <Text style={po.obrokCijenaLabel}>ukupno za obrok</Text>
                  </View>
                  <TouchableOpacity style={po.gumbDodaj} onPress={() => onDodajUListu(obrok)} activeOpacity={0.85}>
                    <Text style={po.gumbDodajTekst}>🛒 Dodaj u listu kupovine</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
        />
      </View>
    </Modal>
  );
}
const po = StyleSheet.create({
  zaglavlje: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 16, paddingTop: 40, paddingBottom: 12, backgroundColor: '#1e1e1e', borderBottomWidth: 1, borderBottomColor: BORDER },
  naslov: { fontSize: 20, fontWeight: '800', color: TEXT_PRI },
  podnaslov: { fontSize: 12, color: TEXT_SEC, marginTop: 3 },
  zatvoriGumb: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#2e2e2e', alignItems: 'center', justifyContent: 'center' },
  zatvoriTekst: { color: TEXT_SEC, fontSize: 14, fontWeight: '700' },
  filterGumb: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 99, backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER },
  filterGumbAktivan: { backgroundColor: NARANCASTA, borderColor: NARANCASTA },
  filterTekst: { fontSize: 12, color: TEXT_SEC, fontWeight: '600' },
  filterTekstAktivan: { color: '#fff' },
  trgovinaGumb: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 99, backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER },
  trgovinaGumbAktivan: { backgroundColor: AKCENT, borderColor: AKCENT },
  trgovinaTekst: { fontSize: 11, color: TEXT_SEC, fontWeight: '600' },
  trgovinaTekstAktivan: { color: '#fff' },
  prazno: { alignItems: 'center', padding: 40, gap: 8 },
  praznoEmoji: { fontSize: 40 },
  praznoTekst: { fontSize: 15, color: TEXT_SEC },
  obrokKartica: { backgroundColor: SURFACE, borderRadius: 16, borderWidth: 1, borderColor: BORDER, padding: 16, gap: 12 },
  obrokKarticaAkcija: { borderColor: NARANCASTA + '66', backgroundColor: NARANCASTA + '08' },
  obrokGlava: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  obrokEmoji: { fontSize: 28 },
  obrokNaslovRed: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  obrokNaziv: { fontSize: 15, fontWeight: '800', color: TEXT_PRI, flex: 1 },
  akcijaBadge: { backgroundColor: NARANCASTA + '33', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 6 },
  akcijaBadgeTekst: { fontSize: 9, color: NARANCASTA, fontWeight: '800' },
  obrokMeta: { fontSize: 12, color: TEXT_SEC, marginTop: 3 },
  obrokOpis: { fontSize: 12, color: TEXT_SEC, fontStyle: 'italic', marginTop: 3 },
  makrosiRed: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  sastojciOmot: { backgroundColor: '#1e1e1e', borderRadius: 10, padding: 10, gap: 6 },
  sastojciNaslov: { fontSize: 11, color: TEXT_SEC, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  sastojak: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sastajakEmoji: { fontSize: 16 },
  sastajakNaziv: { flex: 1, fontSize: 13, color: TEXT_PRI, fontWeight: '500' },
  sastajakGramaza: { fontSize: 12, color: TEXT_SEC },
  obrokDno: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4 },
  obrokCijena: { fontSize: 18, fontWeight: '800', color: TEXT_PRI },
  obrokCijenaLabel: { fontSize: 10, color: TEXT_SEC },
  gumbDodaj: { backgroundColor: ZELENA, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14 },
  gumbDodajTekst: { color: '#fff', fontSize: 13, fontWeight: '700' },
});

// ── Redak unosa ───────────────────────────────────────────────────────────────
function UnosRedak({ unos, onUkloni }: { unos: UnosObroka; onUkloni: () => void }) {
  const m = makroziZaUnos(unos);
  return (
    <View style={ur.kartica}>
      <Text style={ur.emoji}>{unos.slika.startsWith('http') ? '📦' : unos.slika}</Text>
      <View style={ur.info}>
        <Text style={ur.naziv} numberOfLines={1}>{unos.naziv}</Text>
        <Text style={ur.gramaza}>{unos.gramaza}g</Text>
        <View style={ur.makrosi}>
          <Text style={[ur.makro, { color: TEXT_PRI }]}>{m.kalorije} kcal</Text>
          <Text style={[ur.makro, { color: '#818cf8' }]}>P:{m.proteini}g</Text>
          <Text style={[ur.makro, { color: '#34d399' }]}>UH:{m.ugljikohidrati}g</Text>
          <Text style={[ur.makro, { color: '#fb923c' }]}>M:{m.masti}g</Text>
        </View>
      </View>
      <TouchableOpacity onPress={onUkloni} style={ur.ukloniGumb}><Text style={ur.ukloniTekst}>✕</Text></TouchableOpacity>
    </View>
  );
}
const ur = StyleSheet.create({
  kartica: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2e2e2e', borderRadius: 12, padding: 10, gap: 10 },
  emoji: { fontSize: 22 },
  info: { flex: 1, gap: 2 },
  naziv: { fontSize: 13, fontWeight: '700', color: TEXT_PRI },
  gramaza: { fontSize: 11, color: TEXT_SEC },
  makrosi: { flexDirection: 'row', gap: 8, marginTop: 2, flexWrap: 'wrap' },
  makro: { fontSize: 11, fontWeight: '600' },
  ukloniGumb: { padding: 4 },
  ukloniTekst: { color: '#ef444488', fontSize: 16, fontWeight: '700' },
});

// ── Sekcija obroka ────────────────────────────────────────────────────────────
function SekcijaObroka({ vrsta, obroci, onDodajSken, onDodajUnos, onUkloni }:
  { vrsta: typeof VRSTE_OBROKA[0]; obroci: UnosObroka[]; onDodajSken: () => void; onDodajUnos: () => void; onUkloni: (id: string) => void }) {
  const [rasiren, setRasiren] = useState(true);
  const ukupno = obroci.reduce((acc, u) => { const m = makroziZaUnos(u); return { kal: acc.kal + m.kalorije, pro: acc.pro + m.proteini, uh: acc.uh + m.ugljikohidrati, mas: acc.mas + m.masti }; }, { kal: 0, pro: 0, uh: 0, mas: 0 });
  return (
    <View style={so.kartica}>
      <TouchableOpacity style={so.naslovRed} onPress={() => setRasiren(r => !r)} activeOpacity={0.8}>
        <Text style={so.emoji}>{vrsta.emoji}</Text>
        <View style={so.naslovInfo}>
          <Text style={so.naziv}>{vrsta.naziv}</Text>
          {obroci.length > 0 ? <Text style={so.sazetak}>{obroci.length} stavki · {Math.round(ukupno.kal)} kcal</Text> : <Text style={so.prazno}>{vrsta.opis}</Text>}
        </View>
        <Text style={so.strelica}>{rasiren ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {rasiren && (
        <View style={so.sadrzaj}>
          {obroci.map(u => <UnosRedak key={u.id} unos={u} onUkloni={() => onUkloni(u.id)} />)}
          {obroci.length > 0 && (
            <View style={so.ukupnoRed}>
              <Text style={so.ukupnoLabel}>Ukupno:</Text>
              <Text style={[so.ukupnoMakro, { color: TEXT_PRI }]}>{Math.round(ukupno.kal)} kcal</Text>
              <Text style={[so.ukupnoMakro, { color: '#818cf8' }]}>P:{ukupno.pro.toFixed(1)}g</Text>
              <Text style={[so.ukupnoMakro, { color: '#34d399' }]}>UH:{ukupno.uh.toFixed(1)}g</Text>
              <Text style={[so.ukupnoMakro, { color: '#fb923c' }]}>M:{ukupno.mas.toFixed(1)}g</Text>
            </View>
          )}
          <View style={so.gumbiRed}>
            <TouchableOpacity style={so.gumbSken} onPress={onDodajSken}><Text style={so.gumbSkenTekst}>📷 Skeniraj</Text></TouchableOpacity>
            <TouchableOpacity style={so.gumbRucno} onPress={onDodajUnos}><Text style={so.gumbRucnoTekst}>🔍 Dodaj</Text></TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}
const so = StyleSheet.create({
  kartica: { backgroundColor: SURFACE, borderRadius: 16, borderWidth: 1, borderColor: BORDER, overflow: 'hidden' },
  naslovRed: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  emoji: { fontSize: 24 },
  naslovInfo: { flex: 1 },
  naziv: { fontSize: 16, fontWeight: '700', color: TEXT_PRI },
  sazetak: { fontSize: 12, color: AKCENT, marginTop: 2 },
  prazno: { fontSize: 12, color: TEXT_SEC, marginTop: 2 },
  strelica: { fontSize: 12, color: TEXT_SEC },
  sadrzaj: { paddingHorizontal: 14, paddingBottom: 14, gap: 8 },
  ukupnoRed: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#1a1a1a', borderRadius: 10, padding: 10, flexWrap: 'wrap' },
  ukupnoLabel: { fontSize: 12, color: TEXT_SEC, fontWeight: '600' },
  ukupnoMakro: { fontSize: 12, fontWeight: '700' },
  gumbiRed: { flexDirection: 'row', gap: 8 },
  gumbSken: { flex: 1, backgroundColor: AKCENT + '20', borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: AKCENT + '44' },
  gumbSkenTekst: { color: AKCENT, fontSize: 13, fontWeight: '700' },
  gumbRucno: { flex: 1, backgroundColor: '#2e2e2e', borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: BORDER },
  gumbRucnoTekst: { color: TEXT_SEC, fontSize: 13, fontWeight: '600' },
});

// ── Glavni ekran ──────────────────────────────────────────────────────────────
export default function ObrociEkran() {
  const { dnevniObroci, obrociZaDatum, dodajObrok, ukloniObrok, ocistiObrokeZaDatum, dodajUListu } = useApp();

  function dateToISO(d: Date) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function isoToDate(iso: string) {
    const [y, m, d] = iso.split('-').map(x => parseInt(x, 10));
    return new Date(y, m - 1, d);
  }

  function shiftISO(iso: string, deltaDays: number) {
    const dt = isoToDate(iso);
    dt.setDate(dt.getDate() + deltaDays);
    return dateToISO(dt);
  }

  const [odabraniDatumISO, setOdabraniDatumISO] = useState<string>(() => dateToISO(new Date()));

  const [skeniranje,       setSkeniranje]       = useState(false);
  const [unosModal,        setUnosModal]        = useState(false);
  const [gramazaModal,     setGramazaModal]     = useState(false);
  const [preporuceniModal, setPreporuceniModal] = useState(false);
  const [odabraniProizvod, setOdabraniProizvod] = useState<ProizvodZaUnos | null>(null);
  const [aktivnaVrsta,     setAktivnaVrsta]     = useState<VrstaObroka>('dorucak');
  const [scanLoading,      setScanLoading]      = useState(false);

  const obrociZaDan = obrociZaDatum(odabraniDatumISO);

  const ukupno = obrociZaDan.reduce((acc, u) => {
    const m = makroziZaUnos(u);
    return { kal: acc.kal + m.kalorije, pro: acc.pro + m.proteini, uh: acc.uh + m.ugljikohidrati, mas: acc.mas + m.masti };
  }, { kal: 0, pro: 0, uh: 0, mas: 0 });

  async function handleBarcode(barcode: string) {
    setSkeniranje(false);
    setScanLoading(true);
    const p = await dohvatiProizvodBarcodom(barcode);
    setScanLoading(false);
    if (!p) {
      Alert.alert('Nije pronađen', `Barkod "${barcode}" nije u Open Food Facts bazi.`, [
        { text: 'Unesi ručno', onPress: () => setUnosModal(true) },
        { text: 'OK' },
      ]);
      return;
    }
    setOdabraniProizvod({ naziv: p.naziv, slika: p.slika, makrosiNa100g: p.makrosi, barcode });
    setGramazaModal(true);
  }

  function handleOdabirProizvoda(p: ProizvodZaUnos) {
    setUnosModal(false);
    setOdabraniProizvod(p);
    setGramazaModal(true);
  }

  // ── Preporučeni obrok → lista kupovine ────────────────────────────────────
  // Svaki sastojak dobiva:
  //   1. Pravu cijenu iz kataloga (AppContext.dodajUListu dohvaća je automatski)
  //   2. kupljeno: true → odmah označeno kao kupljeno jer su to planirani obroci
  function handleDodajObrokUListu(obrok: PreporučeniObrok) {
    obrok.sastojci.forEach(s => {
      // Dohvati pravi Proizvod iz kataloga da bismo imali točnu cijenu i sve podatke
      const katalogProizvod = TRGOVINE
        .find(t => t.id === obrok.trgovinaId)
        ?.proizvodi.find(p => p.id === s.proizvodId);

      dodajUListu({
        id:            s.proizvodId,
        naziv:         s.naziv,
        slika:         s.slika,
        // Ako postoji u katalogu — uzmi pravu cijenu; inače 0 (AppContext će dohvatiti)
        cijena:        katalogProizvod?.cijena ?? 0,
        cijenaStara:   katalogProizvod?.cijenaStara,
        kolicina:      `${s.gramaza}g`,
        kategorija:    katalogProizvod?.kategorija ?? 'Preporučeni obrok',
        makrosi:       s.makrosiNa100g,
        jedinica:      'g',
        trgovinaId:    obrok.trgovinaId,
        trgovinaNaziv: obrok.trgovinaNaziv,
        kupljeno:      true,   // ← odmah kupljeno jer su to planirani obroci
      });
    });
    setPreporuceniModal(false);
    Alert.alert(
      'Dodano u listu! 🛒',
      `${obrok.sastojci.length} sastojaka iz "${obrok.naziv}" dodano i označeno kao kupljeno.\n📍 ${obrok.trgovinaEmoji} ${obrok.trgovinaNaziv}`,
      [{ text: 'Super!' }]
    );
  }

  const odabraniDatum = isoToDate(odabraniDatumISO);
  const odabraniDatumLabel = odabraniDatum.toLocaleDateString('hr-HR', { weekday: 'long', day: 'numeric', month: 'long' });
  const brObrokaAkcija = PREPORUCENI_OBROCI.filter(o => o.naAkciji).length;

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <ScrollView contentContainerStyle={styles.sadrzaj} showsVerticalScrollIndicator={false}>
        <View style={styles.zaglavlje}>
          <View>
            <Text style={styles.naslov}>🍽️ Obroci</Text>
            <View style={styles.datumNav}>
              <TouchableOpacity
                onPress={() => setOdabraniDatumISO(prev => shiftISO(prev, -1))}
                style={styles.navBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.navTekst}>‹</Text>
              </TouchableOpacity>
              <Text style={styles.datum}>{odabraniDatumLabel.charAt(0).toUpperCase() + odabraniDatumLabel.slice(1)}</Text>
              <TouchableOpacity
                onPress={() => setOdabraniDatumISO(prev => shiftISO(prev, 1))}
                style={styles.navBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.navTekst}>›</Text>
              </TouchableOpacity>
            </View>
          </View>
          {obrociZaDan.length > 0 && (
            <TouchableOpacity style={styles.gumbOcisti} onPress={() =>
              Alert.alert('Očisti', 'Ukloniti sve unose za odabrani dan?', [
                { text: 'Odustani', style: 'cancel' },
                { text: 'Očisti', style: 'destructive', onPress: () => ocistiObrokeZaDatum(odabraniDatumISO) },
              ])}>
              <Text style={styles.gumbOcistiTekst}>🗑 Očisti</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.ukupnoKartica}>
          <Text style={styles.ukupnoNaslov}>Ukupno odabranog dana</Text>
          <View style={styles.ukupnoGrid}>
            {[
              { br: Math.round(ukupno.kal), label: 'kcal', boja: TEXT_PRI },
              { br: ukupno.pro.toFixed(1) + 'g', label: 'proteini', boja: '#818cf8' },
              { br: ukupno.uh.toFixed(1) + 'g', label: 'ugljikohidrati', boja: '#34d399' },
              { br: ukupno.mas.toFixed(1) + 'g', label: 'masti', boja: '#fb923c' },
            ].map((s, i) => (
              <React.Fragment key={s.label}>
                {i > 0 && <View style={styles.ukupnoSep} />}
                <View style={styles.ukupnoStavka}>
                  <Text style={[styles.ukupnoBroj, { color: s.boja }]}>{s.br}</Text>
                  <Text style={styles.ukupnoLabel}>{s.label}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </View>

        {scanLoading && (
          <View style={styles.scanLoading}>
            <ActivityIndicator color={AKCENT} />
            <Text style={styles.scanLoadingTekst}>Dohvaćam podatke o proizvodu...</Text>
          </View>
        )}

        {VRSTE_OBROKA.map(vrsta => (
          <SekcijaObroka key={vrsta.id} vrsta={vrsta}
            obroci={obrociZaDan.filter(u => u.vrstaObroka === vrsta.id)}
            onDodajSken={() => { setAktivnaVrsta(vrsta.id); setSkeniranje(true); }}
            onDodajUnos={() => { setAktivnaVrsta(vrsta.id); setUnosModal(true); }}
            onUkloni={ukloniObrok}
          />
        ))}

        <TouchableOpacity style={styles.preporucenaTraka} onPress={() => setPreporuceniModal(true)} activeOpacity={0.85}>
          <View style={styles.preporucenaLijevo}>
            <Text style={styles.preporucenaIkona}>🔥</Text>
            <View>
              <Text style={styles.preporucenaNaslov}>Preporučeni obroci u popustu</Text>
              <Text style={styles.preporucenaPodnaslov}>
                {brObrokaAkcija} gotovih obroka · 1 obrok = 1 trgovina · automatski kupljeno
              </Text>
            </View>
          </View>
          <Text style={styles.preporucenaStrelica}>›</Text>
        </TouchableOpacity>
      </ScrollView>

      <ScannerModal vidljiv={skeniranje} onSken={handleBarcode} onZatvori={() => setSkeniranje(false)} />
      <UnosModal vidljiv={unosModal} vrstaObroka={aktivnaVrsta} onOdabir={handleOdabirProizvoda} onZatvori={() => setUnosModal(false)} />
      <GramazaModal
        vidljiv={gramazaModal}
        vrstaObroka={aktivnaVrsta}
        proizvod={odabraniProizvod}
        onDodaj={(u) => dodajObrok({ ...u, datumISO: odabraniDatumISO })}
        onZatvori={() => { setGramazaModal(false); setOdabraniProizvod(null); }}
      />
      <PreporuceniObrociModal vidljiv={preporuceniModal} onZatvori={() => setPreporuceniModal(false)} onDodajUListu={handleDodajObrokUListu} />
    </View>
  );
}

const styles = StyleSheet.create({
  sadrzaj: { padding: 16, paddingTop: 60, paddingBottom: 40, gap: 12 },
  zaglavlje: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  naslov: { fontSize: 24, fontWeight: '800', color: TEXT_PRI, letterSpacing: -0.3 },
  datum: { fontSize: 13, color: TEXT_SEC, marginTop: 3 },
  gumbOcisti: { backgroundColor: CRVENA + '20', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: CRVENA + '44' },
  gumbOcistiTekst: { color: CRVENA, fontSize: 12, fontWeight: '700' },
  ukupnoKartica: { backgroundColor: SURFACE, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: BORDER, gap: 12 },
  ukupnoNaslov: { fontSize: 13, fontWeight: '600', color: TEXT_SEC, textTransform: 'uppercase', letterSpacing: 0.5 },
  ukupnoGrid: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ukupnoStavka: { flex: 1, alignItems: 'center', gap: 3 },
  ukupnoBroj: { fontSize: 18, fontWeight: '800', letterSpacing: -0.3 },
  ukupnoLabel: { fontSize: 10, color: TEXT_SEC, textAlign: 'center' },
  ukupnoSep: { width: 1, height: 32, backgroundColor: BORDER },
  datumNav: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 2 },
  navBtn: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#2e2e2e', borderWidth: 1, borderColor: BORDER, alignItems: 'center', justifyContent: 'center' },
  navTekst: { color: GOLD, fontSize: 16, fontWeight: '800', marginTop: -1 },
  scanLoading: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: AKCENT + '15', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: AKCENT + '33' },
  scanLoadingTekst: { fontSize: 13, color: AKCENT },
  preporucenaTraka: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: NARANCASTA + '18', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: NARANCASTA + '55', marginTop: 4 },
  preporucenaLijevo: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  preporucenaIkona: { fontSize: 28 },
  preporucenaNaslov: { fontSize: 14, fontWeight: '800', color: TEXT_PRI },
  preporucenaPodnaslov: { fontSize: 11, color: TEXT_SEC, marginTop: 3 },
  preporucenaStrelica: { fontSize: 22, color: NARANCASTA, fontWeight: '300' },
});
