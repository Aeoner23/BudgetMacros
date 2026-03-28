import React, { useState, useEffect } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert,
} from 'react-native';
import { sviProizvodiNaAkciji } from '../../data/trgovine';
import { useApp } from '../../context/AppContext';

const BG       = '#1a1a1a';
const SURFACE  = '#242424';
const BORDER   = '#2e2e2e';
const TEXT_PRI = '#f1f5f9';
const TEXT_SEC = '#94a3b8';
const AKCENT   = '#818cf8';

function izracunajScore(cijena: number, makrosi: { kalorije: number; proteini: number }): number {
  return (makrosi.proteini / cijena) * 3 + (makrosi.kalorije / cijena) * 0.5;
}

async function dohvatiAIPreporuku(
  limit: number,
  mod: 'dnevni' | 'tjedni',
  top5: { naziv: string; cijena: number; makrosi: { proteini: number; kalorije: number; masti: number; ugljikohidrati: number }; trgovinaNaziv: string }[]
): Promise<string> {
  const prompt = `Ti si nutricionistički savjetnik za štedljive kupce u Hrvatskoj.
  
Korisnikov ${mod === 'dnevni' ? 'dnevni' : 'tjedni'} budžet: €${limit}

Top 5 akcijskih proizvoda, rangirani prema vrijednosti za novac:
${top5.map((p, i) => `${i + 1}. ${p.naziv} (${p.trgovinaNaziv}) - €${p.cijena.toFixed(2)} | ${p.makrosi.proteini}g proteina, ${p.makrosi.kalorije} kcal, ${p.makrosi.ugljikohidrati}g UH, ${p.makrosi.masti}g masti`).join('\n')}

Napiši kratku (3-4 rečenice) personaliziranu preporuku na hrvatskom:
- Koji su BEST BUY proizvodi za taj budžet i zašto
- Koliko korisnik može kupiti unutar budžeta
- Kratki savjet za makro balans
Budi konkretan, koristi emojije, bez uvoda poput "Naravno!" ili "Svakako!".`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  const data = await response.json();
  return data.content?.[0]?.text ?? 'Nije moguće dohvatiti preporuku.';
}

export default function RekomendacijeEkran() {
  const { dnevniLimit, dodajUListu, aktivnaLista } = useApp();

  const [mod, setMod]               = useState<'dnevni' | 'tjedni'>('tjedni');
  const [odabranaKat, setOdabranaKat] = useState('Sve');
  const [aiTekst, setAiTekst]       = useState('');
  const [aiLoading, setAiLoading]   = useState(false);

  // ── Tjedni = dnevni × 7, uvijek ─────────────────────────────────────────
  const limit = mod === 'dnevni' ? dnevniLimit : dnevniLimit * 7;

  const sveAkcije  = sviProizvodiNaAkciji();
  const filtrirani = odabranaKat === 'Sve'
    ? sveAkcije
    : sveAkcije.filter(p => p.kategorija === odabranaKat);

  const rangirani = [...filtrirani].sort(
    (a, b) => izracunajScore(b.cijena, b.makrosi) - izracunajScore(a.cijena, a.makrosi)
  );

  const uBudzetu     = rangirani.filter(p => p.cijena <= limit);
  const izvanBudzeta = rangirani.filter(p => p.cijena > limit);

  const ukupnoUsteda = sveAkcije.reduce(
    (sum, p) => sum + (p.cijenaStara ? p.cijenaStara - p.cijena : 0), 0
  );

  const top3   = uBudzetu.slice(0, 3);
  const ostali = uBudzetu.slice(3);

  useEffect(() => {
    const top5 = rangirani.slice(0, 5);
    if (top5.length === 0) return;
    setAiLoading(true);
    setAiTekst('');
    dohvatiAIPreporuku(limit, mod, top5)
      .then(setAiTekst)
      .catch(() => setAiTekst('Preporuka trenutno nije dostupna.'))
      .finally(() => setAiLoading(false));
  }, [mod, limit]);

  function handleDodaj(p: typeof sveAkcije[0]) {
    dodajUListu(p);
    Alert.alert('Dodano ✓', `${p.naziv} dodan u listu kupovine`, [{ text: 'OK' }]);
  }

  return (
    <ScrollView style={styles.zaslon} contentContainerStyle={styles.sadrzaj} showsVerticalScrollIndicator={false}>

      {/* Zaglavlje */}
      <View style={styles.zaglavlje}>
        <Text style={styles.naslov}>💡 Gdje uštediti?</Text>
        <Text style={styles.podnaslov}>Preporuke prilagođene tvojem budžetu</Text>
      </View>

      {/* Toggle dnevni / tjedni */}
      <View style={styles.toggle}>
        {(['dnevni', 'tjedni'] as const).map(m => (
          <TouchableOpacity key={m}
            style={[styles.toggleGumb, mod === m && styles.toggleAktivan]}
            onPress={() => setMod(m)}>
            <Text style={[styles.toggleTekst, mod === m && styles.toggleTekstAktivan]}>
              {m === 'dnevni'
                ? `📅 Dnevni · €${dnevniLimit}`
                : `📆 Tjedni · €${dnevniLimit * 7}`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* AI preporuka */}
      <View style={styles.aiKartica}>
        <View style={styles.aiNaslovRed}>
          <Text style={styles.aiNaslov}>🤖 AI savjet</Text>
          <View style={styles.aiBadge}>
            <Text style={styles.aiBadgeTekst}>Claude AI</Text>
          </View>
        </View>
        {aiLoading ? (
          <View style={styles.aiLoading}>
            <ActivityIndicator color={AKCENT} size="small" />
            <Text style={styles.aiLoadingTekst}>Analiziram akcije za tvoj budžet...</Text>
          </View>
        ) : (
          <Text style={styles.aiTekst}>{aiTekst || 'Učitavanje...'}</Text>
        )}
      </View>

      {/* Banner uštedina */}
      <View style={styles.bannerUsteda}>
        <Text style={styles.bannerNaslov}>💰 Potencijalna uštedina ovaj tjedan</Text>
        <Text style={styles.bannerIznos}>€{ukupnoUsteda.toFixed(2)}</Text>
        <Text style={styles.bannerPod}>Kupovinom akcijskih proizvoda u svim katalozima</Text>
      </View>

      {/* Budžet info */}
      <View style={styles.budzetInfo}>
        <Text style={styles.budzetInfoTekst}>
          📊 Prikazujem do{' '}
          <Text style={{ color: AKCENT, fontWeight: '800' }}>€{limit}</Text>
          {mod === 'tjedni' && (
            <Text style={{ color: TEXT_SEC }}> (€{dnevniLimit}/dan × 7)</Text>
          )}
          {' · '}{uBudzetu.length} u budžetu, {izvanBudzeta.length} izvan
        </Text>
      </View>

      {/* Top preporuke */}
      {top3.length > 0 && (
        <View style={styles.sekcija}>
          <Text style={styles.sekcijaHeader}>⭐ Top preporuke za tebe</Text>
          <Text style={styles.sekcijaOpis}>Rangirano po vrijednosti proteina i kalorija po €</Text>
          {top3.map((p, i) => {
            const uListi = aktivnaLista.some(s => s.proizvodId === p.id);
            return (
              <View key={p.id} style={[styles.topKartica, i === 0 && styles.topKarticaPrva]}>
                <Text style={styles.topMedaija}>{['🥇', '🥈', '🥉'][i]}</Text>
                <Text style={styles.topEmoji}>{p.slika}</Text>
                <View style={styles.topInfo}>
                  <Text style={styles.topNaziv}>{p.naziv}</Text>
                  <Text style={styles.topTrgovina}>📍 {p.trgovinaNaziv}</Text>
                  <View style={styles.topMakrosi}>
                    <Text style={[styles.topMakroChip, { color: '#818cf8' }]}>P: {p.makrosi.proteini}g</Text>
                    <Text style={[styles.topMakroChip, { color: '#34d399' }]}>{p.makrosi.kalorije} kcal</Text>
                  </View>
                </View>
                <View style={styles.topDesno}>
                  <Text style={styles.topCijena}>€{p.cijena.toFixed(2)}</Text>
                  {p.cijenaStara && (
                    <>
                      <Text style={styles.topCijenaStara}>€{p.cijenaStara.toFixed(2)}</Text>
                      <View style={styles.topUstedaBadge}>
                        <Text style={styles.topUstedaTekst}>
                          -{Math.round((1 - p.cijena / p.cijenaStara) * 100)}%
                        </Text>
                      </View>
                    </>
                  )}
                  <TouchableOpacity
                    style={[styles.miniDodaj, uListi && styles.miniDodajAktivan]}
                    onPress={() => handleDodaj(p)}>
                    <Text style={[styles.miniDodajTekst, uListi && { color: '#22c55e' }]}>
                      {uListi ? '✓' : '+'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      )}

      {/* Filter kategorije */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, paddingRight: 16 }}>
        {['Sve', ...Array.from(new Set(sveAkcije.map(p => p.kategorija)))].map(k => (
          <TouchableOpacity key={k}
            style={[styles.katGumb, odabranaKat === k && styles.katGumbAktivan]}
            onPress={() => setOdabranaKat(k)}>
            <Text style={[styles.katTekst, odabranaKat === k && styles.katTekstAktivan]}>{k}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Ostale akcije u budžetu */}
      {ostali.length > 0 && (
        <View style={styles.sekcija}>
          <Text style={styles.sekcijaHeader}>🔥 Sve akcije u tvom budžetu</Text>
          {ostali.map(p => {
            const uListi = aktivnaLista.some(s => s.proizvodId === p.id);
            return (
              <View key={p.id} style={styles.akcijaKartica}>
                <Text style={styles.akcijaEmoji}>{p.slika}</Text>
                <View style={styles.akcijaInfo}>
                  <Text style={styles.akcijaNaziv}>{p.naziv}</Text>
                  <Text style={styles.akcijaTrgovina}>📍 {p.trgovinaNaziv} · {p.kategorija}</Text>
                  <View style={styles.akcijaMakrosi}>
                    <Text style={[styles.makroMali, { color: '#818cf8' }]}>P:{p.makrosi.proteini}g</Text>
                    <Text style={[styles.makroMali, { color: '#34d399' }]}>UH:{p.makrosi.ugljikohidrati}g</Text>
                    <Text style={[styles.makroMali, { color: '#fb923c' }]}>M:{p.makrosi.masti}g</Text>
                    <Text style={styles.makroMali}>{p.makrosi.kalorije} kcal</Text>
                  </View>
                </View>
                <View style={styles.akcijaCijeneOmot}>
                  <Text style={styles.akcijaCijena}>€{p.cijena.toFixed(2)}</Text>
                  {p.cijenaStara && (
                    <Text style={styles.akcijaCijenaStara}>€{p.cijenaStara.toFixed(2)}</Text>
                  )}
                  {p.cijenaStara && (
                    <Text style={styles.akcijaUsteda}>
                      -{Math.round((1 - p.cijena / p.cijenaStara) * 100)}%
                    </Text>
                  )}
                  <TouchableOpacity
                    style={[styles.miniDodaj, uListi && styles.miniDodajAktivan]}
                    onPress={() => handleDodaj(p)}>
                    <Text style={[styles.miniDodajTekst, uListi && { color: '#22c55e' }]}>
                      {uListi ? '✓' : '+'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      )}

      {/* Izvan budžeta */}
      {izvanBudzeta.length > 0 && (
        <View style={styles.sekcija}>
          <Text style={[styles.sekcijaHeader, { color: TEXT_SEC }]}>🔒 Izvan budžeta (€{limit})</Text>
          {izvanBudzeta.map(p => (
            <View key={p.id} style={[styles.akcijaKartica, { opacity: 0.5 }]}>
              <Text style={styles.akcijaEmoji}>{p.slika}</Text>
              <View style={styles.akcijaInfo}>
                <Text style={styles.akcijaNaziv}>{p.naziv}</Text>
                <Text style={styles.akcijaTrgovina}>📍 {p.trgovinaNaziv}</Text>
              </View>
              <Text style={[styles.akcijaCijena, { color: '#ef4444' }]}>€{p.cijena.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  zaslon:  { flex: 1, backgroundColor: BG },
  sadrzaj: { padding: 16, paddingTop: 60, paddingBottom: 40, gap: 14 },

  zaglavlje:  { marginBottom: 2 },
  naslov:     { fontSize: 24, fontWeight: '800', color: TEXT_PRI, letterSpacing: -0.3 },
  podnaslov:  { fontSize: 13, color: TEXT_SEC, marginTop: 4 },

  toggle:             { flexDirection: 'row', backgroundColor: SURFACE, borderRadius: 12, borderWidth: 1, borderColor: BORDER, padding: 3 },
  toggleGumb:         { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  toggleAktivan:      { backgroundColor: AKCENT },
  toggleTekst:        { fontSize: 12, fontWeight: '600', color: TEXT_SEC },
  toggleTekstAktivan: { color: '#fff' },

  aiKartica:   { backgroundColor: '#818cf810', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: AKCENT + '44', gap: 10 },
  aiNaslovRed: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  aiNaslov:    { fontSize: 15, fontWeight: '700', color: TEXT_PRI },
  aiBadge:     { backgroundColor: AKCENT + '33', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  aiBadgeTekst: { fontSize: 10, color: AKCENT, fontWeight: '700' },
  aiLoading:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  aiLoadingTekst: { fontSize: 13, color: TEXT_SEC, fontStyle: 'italic' },
  aiTekst:     { fontSize: 14, color: TEXT_PRI, lineHeight: 22 },

  bannerUsteda: { backgroundColor: '#22c55e18', borderRadius: 16, borderWidth: 1, borderColor: '#22c55e44', padding: 16, alignItems: 'center', gap: 4 },
  bannerNaslov: { fontSize: 12, color: '#22c55e', fontWeight: '600' },
  bannerIznos:  { fontSize: 32, fontWeight: '900', color: '#22c55e', letterSpacing: -1 },
  bannerPod:    { fontSize: 11, color: TEXT_SEC, textAlign: 'center' },

  budzetInfo:     { backgroundColor: SURFACE, borderRadius: 10, padding: 12, borderWidth: 1, borderColor: BORDER },
  budzetInfoTekst: { fontSize: 13, color: TEXT_SEC },

  sekcija:       { gap: 10 },
  sekcijaHeader: { fontSize: 16, fontWeight: '700', color: TEXT_PRI },
  sekcijaOpis:   { fontSize: 12, color: TEXT_SEC, marginTop: -6, marginBottom: 2 },

  topKartica:     { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: SURFACE, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: BORDER },
  topKarticaPrva: { borderColor: '#f59e0b55', backgroundColor: '#f59e0b08' },
  topMedaija:     { fontSize: 20 },
  topEmoji:       { fontSize: 26 },
  topInfo:        { flex: 1, gap: 2 },
  topNaziv:       { fontSize: 13, fontWeight: '700', color: TEXT_PRI },
  topTrgovina:    { fontSize: 11, color: TEXT_SEC },
  topMakrosi:     { flexDirection: 'row', gap: 8, marginTop: 2 },
  topMakroChip:   { fontSize: 11, fontWeight: '600' },
  topDesno:       { alignItems: 'flex-end', gap: 3 },
  topCijena:      { fontSize: 15, fontWeight: '800', color: TEXT_PRI },
  topCijenaStara: { fontSize: 11, color: TEXT_SEC, textDecorationLine: 'line-through' },
  topUstedaBadge: { backgroundColor: '#22c55e22', paddingHorizontal: 5, paddingVertical: 1, borderRadius: 5 },
  topUstedaTekst: { fontSize: 10, color: '#22c55e', fontWeight: '700' },

  katGumb:          { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 99, backgroundColor: SURFACE, borderWidth: 1, borderColor: BORDER },
  katGumbAktivan:   { backgroundColor: AKCENT, borderColor: AKCENT },
  katTekst:         { fontSize: 12, color: TEXT_SEC, fontWeight: '600' },
  katTekstAktivan:  { color: '#fff' },

  akcijaKartica:    { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: SURFACE, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: BORDER },
  akcijaEmoji:      { fontSize: 22 },
  akcijaInfo:       { flex: 1, gap: 2 },
  akcijaNaziv:      { fontSize: 13, fontWeight: '700', color: TEXT_PRI },
  akcijaTrgovina:   { fontSize: 11, color: TEXT_SEC },
  akcijaMakrosi:    { flexDirection: 'row', gap: 6, marginTop: 2, flexWrap: 'wrap' },
  makroMali:        { fontSize: 10, fontWeight: '600', color: TEXT_SEC },
  akcijaCijeneOmot: { alignItems: 'flex-end', gap: 2 },
  akcijaCijena:     { fontSize: 14, fontWeight: '800', color: TEXT_PRI },
  akcijaCijenaStara: { fontSize: 10, color: TEXT_SEC, textDecorationLine: 'line-through' },
  akcijaUsteda:     { fontSize: 10, color: '#22c55e', fontWeight: '700' },

  miniDodaj:        { width: 30, height: 30, borderRadius: 15, backgroundColor: AKCENT + '20', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: AKCENT + '44', marginTop: 2 },
  miniDodajAktivan: { backgroundColor: '#22c55e20', borderColor: '#22c55e44' },
  miniDodajTekst:   { fontSize: 16, fontWeight: '800', color: AKCENT },
});
