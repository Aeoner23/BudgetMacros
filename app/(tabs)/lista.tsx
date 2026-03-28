import React, { useState } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity,
  TextInput, StyleSheet, Alert,
} from 'react-native';
import { useApp, SpremljenaLista } from '../../context/AppContext';

const BG       = '#1a1a1a';
const SURFACE  = '#242424';
const BORDER   = '#2e2e2e';
const TEXT_PRI = '#f1f5f9';
const TEXT_SEC = '#94a3b8';
const AKCENT   = '#818cf8';
const ZELENA   = '#22c55e';

type Prikaz = 'aktivna' | 'spremljene';

export default function ListaEkran() {
  const {
    aktivnaLista, ukloniIzListe, promijeniKolicinu,
    oznaciiKupljeno, ocistiListu, spremiListu,
    spremneListe, ucitajListu, obrisiListu,
  } = useApp();

  const [prikaz, setPrikaz]       = useState<Prikaz>('aktivna');
  const [nazivListe, setNazivListe] = useState('');
  const [unosiNaziv, setUnosiNaziv] = useState(false);

  const ukupnaCijena = aktivnaLista.reduce(
    (sum, s) => sum + s.cijena * s.kolicinaBr, 0
  );
  const kupljeniIznos = aktivnaLista
    .filter(s => s.kupljeno)
    .reduce((sum, s) => sum + s.cijena * s.kolicinaBr, 0);
  const nekupljeniCount = aktivnaLista.filter(s => !s.kupljeno).length;

  function handleSpremi() {
    if (aktivnaLista.length === 0) {
      Alert.alert('Lista je prazna', 'Dodaj proizvode u listu prije spremanja.');
      return;
    }
    setUnosiNaziv(true);
  }

  function potvrdiSpremanje() {
    const naziv = nazivListe.trim() || `Lista ${new Date().toLocaleDateString('hr-HR')}`;
    spremiListu(naziv);
    setNazivListe('');
    setUnosiNaziv(false);
    Alert.alert('Spremljeno ✓', `Lista "${naziv}" uspješno spremljena.`);
  }

  function handleUcitaj(lista: SpremljenaLista) {
    Alert.alert(
      'Učitaj listu',
      `Učitavanjem liste "${lista.naziv}" zamijenit će se trenutna lista. Nastaviš li?`,
      [
        { text: 'Odustani', style: 'cancel' },
        { text: 'Učitaj', onPress: () => { ucitajListu(lista); setPrikaz('aktivna'); } },
      ]
    );
  }

  function handleObrisi(id: string, naziv: string) {
    Alert.alert(
      'Obriši listu',
      `Jesi li siguran da želiš obrisati listu "${naziv}"?`,
      [
        { text: 'Odustani', style: 'cancel' },
        { text: 'Obriši', style: 'destructive', onPress: () => obrisiListu(id) },
      ]
    );
  }

  function handleOcisti() {
    if (aktivnaLista.length === 0) return;
    Alert.alert(
      'Očisti listu',
      'Ukloniti sve stavke iz aktivne liste?',
      [
        { text: 'Odustani', style: 'cancel' },
        { text: 'Očisti', style: 'destructive', onPress: ocistiListu },
      ]
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      {/* Zaglavlje */}
      <View style={styles.zaglavlje}>
        <View>
          <Text style={styles.naslov}>🛒 Lista kupovine</Text>
          <Text style={styles.podnaslov}>
            {aktivnaLista.length === 0
              ? 'Lista je prazna'
              : `${aktivnaLista.length} stavki · €${ukupnaCijena.toFixed(2)}`}
          </Text>
        </View>
        {aktivnaLista.length > 0 && (
          <View style={styles.progresOmot}>
            <Text style={styles.progresText}>
              {aktivnaLista.filter(s => s.kupljeno).length}/{aktivnaLista.length}
            </Text>
            <Text style={styles.progresLabel}>kupljeno</Text>
          </View>
        )}
      </View>

      {/* Toggle aktivna / spremljene */}
      <View style={styles.toggle}>
        {(['aktivna', 'spremljene'] as Prikaz[]).map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.toggleGumb, prikaz === p && styles.toggleAktivan]}
            onPress={() => setPrikaz(p)}
          >
            <Text style={[styles.toggleTekst, prikaz === p && styles.toggleTekstAktivan]}>
              {p === 'aktivna'
                ? `📋 Aktivna${aktivnaLista.length > 0 ? ` (${aktivnaLista.length})` : ''}`
                : `💾 Spremljene${spremneListe.length > 0 ? ` (${spremneListe.length})` : ''}`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── AKTIVNA LISTA ── */}
      {prikaz === 'aktivna' && (
        <ScrollView
          contentContainerStyle={styles.sadrzaj}
          showsVerticalScrollIndicator={false}
        >
          {/* Akcijski gumbi */}
          {aktivnaLista.length > 0 && (
            <View style={styles.akcijskiGumbi}>
              <TouchableOpacity style={styles.gumbSpremi} onPress={handleSpremi}>
                <Text style={styles.gumbSpremiTekst}>💾 Spremi listu</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.gumbOcisti} onPress={handleOcisti}>
                <Text style={styles.gumbOcistiTekst}>🗑 Očisti</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Unos naziva za spremanje */}
          {unosiNaziv && (
            <View style={styles.unos_omot}>
              <Text style={styles.unos_label}>Naziv liste:</Text>
              <TextInput
                style={styles.unos_input}
                value={nazivListe}
                onChangeText={setNazivListe}
                placeholder={`Lista ${new Date().toLocaleDateString('hr-HR')}`}
                placeholderTextColor={TEXT_SEC}
                keyboardAppearance="dark"
                autoFocus
              />
              <View style={styles.unos_gumbi}>
                <TouchableOpacity style={styles.unos_odustani} onPress={() => setUnosiNaziv(false)}>
                  <Text style={styles.unos_odustani_tekst}>Odustani</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.unos_potvrdi} onPress={potvrdiSpremanje}>
                  <Text style={styles.unos_potvrdi_tekst}>Spremi ✓</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Prazna lista */}
          {aktivnaLista.length === 0 && (
            <View style={styles.praznaLista}>
              <Text style={styles.praznaListaEmoji}>🛒</Text>
              <Text style={styles.praznaListaNaslov}>Lista je prazna</Text>
              <Text style={styles.praznaListaOpis}>
                Dodaj proizvode iz Kataloga ili Preporuka klikom na &quot;Dodaj u listu&quot;
              </Text>
            </View>
          )}

          {/* Nekupljeni */}
          {aktivnaLista.filter(s => !s.kupljeno).length > 0 && (
            <View style={styles.sekcija}>
              <Text style={styles.sekcijaHeader}>
                Za kupiti ({nekupljeniCount})
              </Text>
              {aktivnaLista.filter(s => !s.kupljeno).map(s => (
                <StavkaRedak
                  key={s.proizvodId}
                  stavka={s}
                  onOznaci={() => oznaciiKupljeno(s.proizvodId)}
                  onUkloni={() => ukloniIzListe(s.proizvodId)}
                  onKolicina={(d) => promijeniKolicinu(s.proizvodId, d)}
                />
              ))}
            </View>
          )}

          {/* Kupljeni */}
          {aktivnaLista.filter(s => s.kupljeno).length > 0 && (
            <View style={styles.sekcija}>
              <Text style={[styles.sekcijaHeader, { color: ZELENA }]}>
                ✓ Kupljeno ({aktivnaLista.filter(s => s.kupljeno).length})
              </Text>
              {aktivnaLista.filter(s => s.kupljeno).map(s => (
                <StavkaRedak
                  key={s.proizvodId}
                  stavka={s}
                  kupljeno
                  onOznaci={() => oznaciiKupljeno(s.proizvodId)}
                  onUkloni={() => ukloniIzListe(s.proizvodId)}
                  onKolicina={(d) => promijeniKolicinu(s.proizvodId, d)}
                />
              ))}
            </View>
          )}

          {/* Ukupno */}
          {aktivnaLista.length > 0 && (
            <View style={styles.ukupnoKartica}>
              <View style={styles.ukupnoRed}>
                <Text style={styles.ukupnoLabel}>Kupljeno dosad</Text>
                <Text style={[styles.ukupnoVrijed, { color: ZELENA }]}>€{kupljeniIznos.toFixed(2)}</Text>
              </View>
              <View style={styles.ukupnoRed}>
                <Text style={styles.ukupnoLabel}>Preostalo za kupiti</Text>
                <Text style={styles.ukupnoVrijed}>€{(ukupnaCijena - kupljeniIznos).toFixed(2)}</Text>
              </View>
              <View style={[styles.ukupnoRed, styles.ukupnoUkupno]}>
                <Text style={styles.ukupnoUkupnoLabel}>Ukupno</Text>
                <Text style={styles.ukupnoUkupnoVrijed}>€{ukupnaCijena.toFixed(2)}</Text>
              </View>
            </View>
          )}
        </ScrollView>
      )}

      {/* ── SPREMLJENE LISTE ── */}
      {prikaz === 'spremljene' && (
        <ScrollView contentContainerStyle={styles.sadrzaj} showsVerticalScrollIndicator={false}>
          {spremneListe.length === 0 ? (
            <View style={styles.praznaLista}>
              <Text style={styles.praznaListaEmoji}>💾</Text>
              <Text style={styles.praznaListaNaslov}>Nema spremljenih lista</Text>
              <Text style={styles.praznaListaOpis}>
                Stvori listu, dodaj proizvode i spremi je pod željenim imenom
              </Text>
            </View>
          ) : (
            spremneListe.map(lista => (
              <View key={lista.id} style={styles.spremnjaKartica}>
                <View style={styles.spremnjaGlava}>
                  <View>
                    <Text style={styles.spremnjaImeListe}>{lista.naziv}</Text>
                    <Text style={styles.spremnjaInfo}>
                      {lista.stavke.length} stavki · €{lista.ukupnaCijena.toFixed(2)} · {lista.datumSpremanja}
                    </Text>
                  </View>
                </View>
                {/* Pregled stavki */}
                <View style={styles.spremnjaStavke}>
                  {lista.stavke.slice(0, 4).map(s => (
                    <Text key={s.proizvodId} style={styles.spremnjaStavka}>
                      {s.slika} {s.naziv} ×{s.kolicinaBr} — €{(s.cijena * s.kolicinaBr).toFixed(2)}
                    </Text>
                  ))}
                  {lista.stavke.length > 4 && (
                    <Text style={styles.spremnjaVise}>
                      +{lista.stavke.length - 4} još...
                    </Text>
                  )}
                </View>
                {/* Akcije */}
                <View style={styles.spremnjaAkcije}>
                  <TouchableOpacity
                    style={styles.gumbUcitaj}
                    onPress={() => handleUcitaj(lista)}
                  >
                    <Text style={styles.gumbUcitajTekst}>📋 Učitaj listu</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.gumbObrisiListu}
                    onPress={() => handleObrisi(lista.id, lista.naziv)}
                  >
                    <Text style={styles.gumbObrisiListuTekst}>🗑</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}

// ── Stavka u listi ────────────────────────────────────────────────────────────
function StavkaRedak({
  stavka, kupljeno = false, onOznaci, onUkloni, onKolicina,
}: {
  stavka: ReturnType<typeof useApp>['aktivnaLista'][0];
  kupljeno?: boolean;
  onOznaci: () => void;
  onUkloni: () => void;
  onKolicina: (delta: number) => void;
}) {
  return (
    <View style={[st.kartica, kupljeno && st.karticaKupljeno]}>
      {/* Checkbox */}
      <TouchableOpacity style={[st.check, kupljeno && st.checkAktivan]} onPress={onOznaci}>
        {kupljeno && <Text style={st.checkMark}>✓</Text>}
      </TouchableOpacity>

      {/* Info */}
      <Text style={st.emoji}>{stavka.slika}</Text>
      <View style={st.info}>
        <Text style={[st.naziv, kupljeno && st.precrtan]}>{stavka.naziv}</Text>
        <Text style={st.pod}>
          📍 {stavka.trgovinaNaziv} · {stavka.kolicina}
        </Text>
        <View style={st.makrosi}>
          <Text style={[st.makro, { color: '#818cf8' }]}>P:{stavka.makrosi.proteini}g</Text>
          <Text style={[st.makro, { color: '#34d399' }]}>{stavka.makrosi.kalorije}kcal</Text>
        </View>
      </View>

      {/* Desno */}
      <View style={st.desno}>
        {/* Količina */}
        <View style={st.kolicinaSel}>
          <TouchableOpacity style={st.kolBtn} onPress={() => onKolicina(-1)}>
            <Text style={st.kolBtnTekst}>−</Text>
          </TouchableOpacity>
          <Text style={st.kolBr}>{stavka.kolicinaBr}</Text>
          <TouchableOpacity style={st.kolBtn} onPress={() => onKolicina(1)}>
            <Text style={st.kolBtnTekst}>+</Text>
          </TouchableOpacity>
        </View>
        <Text style={st.cijena}>€{(stavka.cijena * stavka.kolicinaBr).toFixed(2)}</Text>
        <TouchableOpacity onPress={onUkloni}>
          <Text style={st.ukloni}>✕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  kartica:        { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: SURFACE, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: BORDER },
  karticaKupljeno: { opacity: 0.6 },
  check:          { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: BORDER, alignItems: 'center', justifyContent: 'center' },
  checkAktivan:   { backgroundColor: ZELENA, borderColor: ZELENA },
  checkMark:      { color: '#fff', fontSize: 13, fontWeight: '800' },
  emoji:          { fontSize: 24 },
  info:           { flex: 1, gap: 2 },
  naziv:          { fontSize: 13, fontWeight: '700', color: TEXT_PRI },
  precrtan:       { textDecorationLine: 'line-through', color: TEXT_SEC },
  pod:            { fontSize: 10, color: TEXT_SEC },
  makrosi:        { flexDirection: 'row', gap: 8, marginTop: 2 },
  makro:          { fontSize: 10, fontWeight: '600' },
  desno:          { alignItems: 'flex-end', gap: 4 },
  kolicinaSel:    { flexDirection: 'row', alignItems: 'center', gap: 6 },
  kolBtn:         { width: 22, height: 22, borderRadius: 11, backgroundColor: '#2e2e2e', alignItems: 'center', justifyContent: 'center' },
  kolBtnTekst:    { color: TEXT_PRI, fontSize: 14, fontWeight: '700', lineHeight: 20 },
  kolBr:          { fontSize: 13, fontWeight: '700', color: TEXT_PRI, minWidth: 16, textAlign: 'center' },
  cijena:         { fontSize: 13, fontWeight: '800', color: TEXT_PRI },
  ukloni:         { fontSize: 14, color: '#ef444488', fontWeight: '700' },
});

// ── Stilovi ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  zaglavlje:  { paddingHorizontal: 16, paddingTop: 60, paddingBottom: 14, backgroundColor: '#1e1e1e', borderBottomWidth: 1, borderBottomColor: BORDER },
  naslov:     { fontSize: 22, fontWeight: '800', color: TEXT_PRI, letterSpacing: -0.3 },
  podnaslov:  { fontSize: 13, color: TEXT_SEC, marginTop: 3 },
  progresOmot: { alignItems: 'center' },
  progresText: { fontSize: 18, fontWeight: '800', color: ZELENA },
  progresLabel: { fontSize: 10, color: TEXT_SEC },

  toggle:             { flexDirection: 'row', backgroundColor: SURFACE, margin: 12, marginBottom: 0, borderRadius: 12, borderWidth: 1, borderColor: BORDER, padding: 3 },
  toggleGumb:         { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  toggleAktivan:      { backgroundColor: AKCENT },
  toggleTekst:        { fontSize: 13, fontWeight: '600', color: TEXT_SEC },
  toggleTekstAktivan: { color: '#fff' },

  sadrzaj:  { padding: 12, gap: 12, paddingBottom: 40 },

  akcijskiGumbi: { flexDirection: 'row', gap: 10 },
  gumbSpremi:    { flex: 1, backgroundColor: AKCENT + '20', borderRadius: 12, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: AKCENT + '44' },
  gumbSpremiTekst: { color: AKCENT, fontSize: 14, fontWeight: '700' },
  gumbOcisti:    { backgroundColor: '#ef444420', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center', borderWidth: 1, borderColor: '#ef444444' },
  gumbOcistiTekst: { color: '#ef4444', fontSize: 14, fontWeight: '700' },

  unos_omot:    { backgroundColor: SURFACE, borderRadius: 14, padding: 16, gap: 10, borderWidth: 1, borderColor: AKCENT + '44' },
  unos_label:   { fontSize: 12, color: TEXT_SEC, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  unos_input:   { backgroundColor: '#2e2e2e', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, color: TEXT_PRI, fontSize: 16, borderWidth: 1, borderColor: BORDER },
  unos_gumbi:   { flexDirection: 'row', gap: 10 },
  unos_odustani: { flex: 1, backgroundColor: '#2e2e2e', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  unos_odustani_tekst: { color: TEXT_SEC, fontWeight: '600' },
  unos_potvrdi: { flex: 1, backgroundColor: ZELENA, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  unos_potvrdi_tekst: { color: '#fff', fontWeight: '700' },

  praznaLista:        { alignItems: 'center', padding: 40, gap: 12 },
  praznaListaEmoji:   { fontSize: 48 },
  praznaListaNaslov:  { fontSize: 18, fontWeight: '700', color: TEXT_PRI },
  praznaListaOpis:    { fontSize: 13, color: TEXT_SEC, textAlign: 'center', lineHeight: 20 },

  sekcija:       { gap: 8 },
  sekcijaHeader: { fontSize: 14, fontWeight: '700', color: TEXT_PRI, textTransform: 'uppercase', letterSpacing: 0.5 },

  ukupnoKartica:     { backgroundColor: SURFACE, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: BORDER, gap: 8 },
  ukupnoRed:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ukupnoLabel:       { fontSize: 13, color: TEXT_SEC },
  ukupnoVrijed:      { fontSize: 14, fontWeight: '700', color: TEXT_PRI },
  ukupnoUkupno:      { borderTopWidth: 1, borderTopColor: BORDER, paddingTop: 8, marginTop: 4 },
  ukupnoUkupnoLabel: { fontSize: 15, fontWeight: '700', color: TEXT_PRI },
  ukupnoUkupnoVrijed: { fontSize: 20, fontWeight: '900', color: TEXT_PRI, letterSpacing: -0.5 },

  spremnjaKartica: { backgroundColor: SURFACE, borderRadius: 14, borderWidth: 1, borderColor: BORDER, overflow: 'hidden' },
  spremnjaGlava:   { padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  spremnjaImeListe: { fontSize: 16, fontWeight: '800', color: TEXT_PRI },
  spremnjaInfo:    { fontSize: 12, color: TEXT_SEC, marginTop: 3 },
  spremnjaStavke:  { paddingHorizontal: 14, gap: 4, paddingBottom: 10 },
  spremnjaStavka:  { fontSize: 12, color: TEXT_SEC },
  spremnjaVise:    { fontSize: 12, color: AKCENT, fontStyle: 'italic' },
  spremnjaAkcije:  { flexDirection: 'row', borderTopWidth: 1, borderTopColor: BORDER },
  gumbUcitaj:      { flex: 1, paddingVertical: 12, alignItems: 'center', backgroundColor: AKCENT + '18' },
  gumbUcitajTekst: { color: AKCENT, fontSize: 13, fontWeight: '700' },
  gumbObrisiListu: { paddingHorizontal: 20, paddingVertical: 12, alignItems: 'center', borderLeftWidth: 1, borderLeftColor: BORDER, backgroundColor: '#ef444415' },
  gumbObrisiListuTekst: { fontSize: 16 },
});
