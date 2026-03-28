import React, { useState, useRef } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity,
  PanResponder, StyleSheet, Dimensions, TextInput,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useApp, makroziZaUnos } from '../../context/AppContext';
import { useRouter } from 'expo-router';

const BG       = '#1a1a1a';
const SURFACE  = '#242424';
const BORDER   = '#2e2e2e';
const TEXT_PRI = '#f1f5f9';
const TEXT_SEC = '#94a3b8';
const AKCENT   = '#818cf8';
const GOLD     = '#d4af37';
const SCREEN_W = Dimensions.get('window').width;

type Mod = 'dnevni' | 'tjedni';

// ── Slider komponenta ─────────────────────────────────────────────────────────
function BudzetSlider({ vrijednost, onPromjena, max = 1000, boja }:
  { vrijednost: number; onPromjena: (v: number) => void; max?: number; boja: string }) {
  const SIRINA = SCREEN_W - 80;
  const THUMB  = 28;
  const TRAKAW = SIRINA - THUMB;
  const trakaX  = useRef(0);
  const trakaRef = useRef<View>(null);
  const pct    = Math.min(Math.max(vrijednost / max, 0), 1);
  const thumbX = pct * TRAKAW;

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder:  () => true,
      onPanResponderGrant: () => {
        trakaRef.current?.measureInWindow((x) => { trakaX.current = x; });
      },
      onPanResponderMove: (e) => {
        const relX = e.nativeEvent.pageX - trakaX.current - THUMB / 2;
        const klam = Math.min(Math.max(relX, 0), TRAKAW);
        onPromjena(Math.round((klam / TRAKAW) * max));
      },
    })
  ).current;

  return (
    <View style={{ height: 44, justifyContent: 'center' }}>
      <View ref={trakaRef} style={[sl.track, { width: SIRINA }]}
        onLayout={() => trakaRef.current?.measureInWindow((x) => { trakaX.current = x; })}>
        <View style={[sl.fill, { width: thumbX + THUMB / 2, backgroundColor: boja }]} />
      </View>
      <View style={[sl.thumb, { left: thumbX, borderColor: boja }]} {...pan.panHandlers}>
        <View style={[sl.thumbDot, { backgroundColor: boja }]} />
      </View>
    </View>
  );
}

const sl = StyleSheet.create({
  track:    { height: 6, backgroundColor: '#2e2e2e', borderRadius: 99, overflow: 'hidden' },
  fill:     { height: '100%', borderRadius: 99 },
  thumb:    {
    position: 'absolute', width: 28, height: 28, borderRadius: 14,
    backgroundColor: SURFACE, borderWidth: 2, alignItems: 'center', justifyContent: 'center',
    top: -11, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5, shadowRadius: 4, elevation: 5,
  },
  thumbDot: { width: 10, height: 10, borderRadius: 5 },
});

// ── Budžet kartica ────────────────────────────────────────────────────────────
function BudzetKartica({ mod }: { mod: Mod }) {
  const { dnevniLimit, postaviDnevniLimit, aktivnaLista } = useApp();

  // Tjedni limit = dnevni × 7, uvijek fiksiran
  const limit     = mod === 'dnevni' ? dnevniLimit : dnevniLimit * 7;
  const potroseno = aktivnaLista
    .filter(s => s.kupljeno)
    .reduce((sum, s) => sum + s.cijena * s.kolicinaBr, 0);
  const MAX       = 1000;

  // Za unos broja na dnevnom modu
  const [editMode, setEditMode] = useState(false);
  const [inputVal, setInputVal] = useState('');

  const ratio = limit > 0 ? potroseno / limit : 0;
  const boja  = ratio >= 1 ? '#ef4444' : ratio >= 0.85 ? '#f59e0b' : '#22c55e';

  function handleInputPotvrdi() {
    const parsed = parseInt(inputVal, 10);
    if (!isNaN(parsed) && parsed > 0) {
      postaviDnevniLimit(Math.min(parsed, MAX));
    }
    setEditMode(false);
    setInputVal('');
  }

  return (
    <View style={styles.kartica}>
      {/* Naslov */}
      <View style={styles.redNaslov}>
        <Text style={styles.naslovKartice}>
          Budžet · {mod === 'dnevni' ? 'Danas' : 'Ovaj tjedan'}
        </Text>
        <Text style={[styles.badge, { color: boja }]}>
          {limit > 0 ? `${Math.round(ratio * 100)}%` : '—'}
        </Text>
      </View>

      {/* Iznos */}
      <View style={styles.redIznos}>
        <Text style={styles.iznosPotroseno}>€{potroseno.toFixed(2)}</Text>
        <Text style={styles.iznosLimit}> / €{limit}</Text>
      </View>
      <Text style={styles.podNaslov}>
        {limit === 0
          ? 'Postavi limit klizačem ili upiši iznos'
          : `Ostalo: €${(limit - potroseno).toFixed(2)}`}
      </Text>

      {/* Vizualna traka */}
      <View style={{ marginBottom: 6 }}>
        <View style={styles.prikaz_traka}>
          <View style={[styles.prikaz_fill, {
            width: `${Math.min((potroseno / MAX) * 100, 100)}%`,
            backgroundColor: boja,
          }]} />
          {limit > 0 && (
            <View style={[styles.prikaz_linija, {
              left: `${Math.min((limit / MAX) * 100, 100)}%`,
            }]} />
          )}
        </View>
        <View style={styles.redTickova}>
          {[0, 250, 500, 750, 1000].map(t => (
            <Text key={t} style={styles.tick}>
              {t === 0 ? '€0' : t === 1000 ? '1k' : String(t)}
            </Text>
          ))}
        </View>
      </View>

      {/* Legenda */}
      <View style={styles.legenda}>
        {[
          { boja, tekst: `Potrošeno €${potroseno.toFixed(2)}` },
          { boja: '#fff', tekst: `Limit €${limit}`, width: 3 },
          { boja: BORDER, tekst: `Max €${MAX}` },
        ].map((l, i) => (
          <View key={i} style={styles.legendaStavka}>
            <View style={[styles.legendaTocka, { backgroundColor: l.boja, width: (l as any).width ?? 8 }]} />
            <Text style={styles.legendaTekst}>{l.tekst}</Text>
          </View>
        ))}
      </View>

      <View style={styles.separatorLinija} />

      {/* ── DNEVNI: slider + unos broja ── */}
      {mod === 'dnevni' && (
        <View style={styles.sliderOmot}>
          <View style={styles.sliderNaslovRed}>
            <Text style={styles.podNaslovMali}>Postavi dnevni limit</Text>
            {/* Klikabilni iznos koji otvara unos */}
            {!editMode ? (
              <TouchableOpacity
                onPress={() => {
                  setInputVal(dnevniLimit > 0 ? String(dnevniLimit) : '');
                  setEditMode(true);
                }}
                style={styles.editGumb}
              >
                <Text style={[styles.sliderVrijednost, { color: dnevniLimit > 0 ? boja : TEXT_SEC }]}>
                  {dnevniLimit > 0 ? `€${dnevniLimit}` : '—'}
                </Text>
                <Text style={styles.editIkona}>✏️</Text>
              </TouchableOpacity>
            ) : (
              // Inline unos broja
              <View style={styles.inputRed}>
                <Text style={styles.inputEuro}>€</Text>
                <TextInput
                  style={styles.inputPolje}
                  value={inputVal}
                  onChangeText={setInputVal}
                  keyboardType="number-pad"
                  keyboardAppearance="dark"
                  autoFocus
                  selectTextOnFocus
                  onSubmitEditing={handleInputPotvrdi}
                  onBlur={handleInputPotvrdi}
                  placeholder="0"
                  placeholderTextColor={TEXT_SEC}
                />
                <TouchableOpacity style={styles.inputPotvrdi} onPress={handleInputPotvrdi}>
                  <Text style={styles.inputPotvrdiTekst}>✓</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Slider */}
          <BudzetSlider
            vrijednost={dnevniLimit}
            onPromjena={postaviDnevniLimit}
            max={MAX}
            boja={dnevniLimit > 0 ? boja : AKCENT}
          />
          <View style={styles.sliderLabels}>
            <Text style={styles.tick}>€0</Text>
            <Text style={styles.tick}>€1 000</Text>
          </View>
        </View>
      )}

      {/* ── TJEDNI: samo informacija, bez slidera ── */}
      {mod === 'tjedni' && (
        <View style={styles.tjedniInfo}>
          <Text style={styles.tjedniInfoTekst}>
            💡 Tjedni limit se automatski računa kao
          </Text>
          <View style={styles.tjedniFormulaRed}>
            <View style={styles.tjedniFormulaKartica}>
              <Text style={[styles.tjedniFormulaBroj, { color: AKCENT }]}>€{dnevniLimit}</Text>
              <Text style={styles.tjedniFormulaLabel}>dnevni</Text>
            </View>
            <Text style={styles.tjedniFormulaPuta}>×</Text>
            <View style={styles.tjedniFormulaKartica}>
              <Text style={[styles.tjedniFormulaBroj, { color: TEXT_SEC }]}>7</Text>
              <Text style={styles.tjedniFormulaLabel}>dana</Text>
            </View>
            <Text style={styles.tjedniFormulaPuta}>=</Text>
            <View style={[styles.tjedniFormulaKartica, { backgroundColor: AKCENT + '20', borderColor: AKCENT + '44' }]}>
              <Text style={[styles.tjedniFormulaBroj, { color: AKCENT }]}>€{dnevniLimit * 7}</Text>
              <Text style={styles.tjedniFormulaLabel}>tjedno</Text>
            </View>
          </View>
          <Text style={styles.tjedniInfoHint}>
            Promijeni dnevni limit na &quot;Dnevni&quot; tabu
          </Text>
        </View>
      )}
    </View>
  );
}

// ── Makro traka ───────────────────────────────────────────────────────────────
function MakroTraka({ naziv, trenutno, cilj, jedinica, boja }:
  { naziv: string; trenutno: number; cilj: number; jedinica: string; boja: string }) {
  const pct = cilj > 0 ? Math.min(Math.round((trenutno / cilj) * 100), 100) : 0;
  return (
    <View style={styles.makroRed}>
      <View style={styles.makroGlavniRed}>
        <View style={styles.makroLijevo}>
          <View style={[styles.makroTocka, { backgroundColor: boja }]} />
          <Text style={styles.makroNaziv}>{naziv}</Text>
        </View>
        <Text style={styles.makroVrijednost}>
          <Text style={{ color: boja }}>{trenutno}{jedinica}</Text>
          <Text style={styles.makroCilj}> / {cilj}{jedinica}</Text>
        </Text>
      </View>
      <View style={styles.makroTraka}>
        <View style={[styles.makroTrakaFil, { width: `${pct}%`, backgroundColor: boja }]} />
      </View>
      <Text style={styles.makroPosto}>{pct}%</Text>
    </View>
  );
}

function izracunajCiljanjeKalorije(profil: any): number {
  // Kopija logike iz profila (Mifflin-St Jeor + cilj korekcija), ali ovdje trebamo samo kcal/dan.
  const dob = parseInt(profil?.dob);
  const visina = parseInt(profil?.visina);
  const tezina = parseFloat(profil?.tezina);
  if (!dob || !visina || !tezina) return 0;

  const bmr = profil.spol === 'muški'
    ? 10 * tezina + 6.25 * visina - 5 * dob + 5
    : 10 * tezina + 6.25 * visina - 5 * dob - 161;

  const faktori: Record<string, number> = {
    sjedilački: 1.2,
    lagani: 1.375,
    umjereni: 1.55,
    aktivni: 1.725,
    vrlo_aktivni: 1.9,
  };

  const tdee = Math.round(bmr * (faktori[profil.aktivnost] ?? 1));

  const korekcija: Record<string, number> = {
    mrsavljenje: -500,
    održavanje: 0,
    dobivanje_mase: +300,
  };

  return tdee + (korekcija[profil?.cilj] ?? 0);
}

function KcalKalendar({ ciljKcal, pojedenKcalPoDanu }: { ciljKcal: number; pojedenKcalPoDanu: number[] }) {
  const router = useRouter();
  const BAR_H = 46;
  const isReady = ciljKcal > 0;

  function dateToISO(d: Date) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const danas = new Date();
  const danasStr = danas.toDateString();

  const tjedan = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(danas);
    d.setDate(danas.getDate() - (6 - i));
    return d;
  });

  const danasKcal = pojedenKcalPoDanu[6] ?? 0;
  const pctDanas = isReady ? Math.min(danasKcal / ciljKcal, 1) : 0;
  const bojaDanas =
    pctDanas >= 1 ? '#ef4444' :
    pctDanas >= 0.85 ? '#f59e0b' : '#22c55e';

  function bojaZaPct(p: number) {
    if (!isReady) return '#22c55e';
    return p >= 1 ? '#ef4444' : p >= 0.85 ? '#f59e0b' : '#22c55e';
  }

  return (
    <View style={styles.kcalCard}>
      <View style={styles.kcalHead}>
        <View>
          <Text style={styles.kcalNaslov}>Kcal raspored</Text>
          <Text style={styles.kcalSub}>
            Dnevni cilj:{' '}
            <Text style={{ color: GOLD, fontWeight: '800' }}>{isReady ? `${Math.round(ciljKcal)}` : '—'}</Text> kcal
          </Text>
        </View>

        <View style={styles.kcalMeta}>
          <Text style={styles.kcalMetaText}>
            Danas:{' '}
            <Text style={{ color: bojaDanas, fontWeight: '900' }}>{Math.round(danasKcal)}</Text> / {isReady ? Math.round(ciljKcal) : '—'} kcal
          </Text>
        </View>
      </View>

      <View style={styles.kcalProgressWrap}>
        <View style={styles.kcalProgressBg}>
          <View style={[styles.kcalProgressFill, { width: `${pctDanas * 100}%`, backgroundColor: bojaDanas }]} />
        </View>

        <View style={styles.kcalProgressLabels}>
          <Text style={styles.kcalEatenText}>Pojedeno: {Math.round(danasKcal)} kcal</Text>
          <Text style={styles.kcalLeftText}>Ostalo: {isReady ? `${Math.round(ciljKcal - danasKcal)} kcal` : '—'}</Text>
        </View>
      </View>

      {/* Kompletan tjedni prikaz (trenutno puni “danas”) */}
      <View style={styles.kcalDaysRow}>
        {tjedan.map((d, i) => {
          const jeDanas = d.toDateString() === danasStr;
          const eatenKcal = pojedenKcalPoDanu[i] ?? 0;
          const pct = isReady ? Math.min(eatenKcal / ciljKcal, 1) : 0;
          const boja = bojaZaPct(pct);

          return (
            <TouchableOpacity
              key={d.toISOString()}
              style={[styles.kcalDayTile, jeDanas && styles.kcalDayTileToday]}
              activeOpacity={0.85}
              onPress={() => {
                router.push({
                  pathname: '/obroci',
                  params: { datumISO: dateToISO(d) },
                } as any);
              }}
            >
              <Text style={styles.kcalDayLabel}>
                {d.toLocaleDateString('hr-HR', { weekday: 'short' }).replace('.', '')}
              </Text>
              <Text style={styles.kcalDayNumbers}>
                {isReady ? `${Math.round(eatenKcal)}/${Math.round(ciljKcal)}` : '—'} kcal
              </Text>
              <View style={[styles.kcalDayBar, { height: BAR_H }]}>
                <View style={[styles.kcalDayEaten, { height: `${pct * 100}%`, backgroundColor: boja }]} />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ── Početni ekran ─────────────────────────────────────────────────────────────
export default function PocetniEkran() {
  const [budzetMod, setBudzetMod] = useState<Mod>('dnevni');
  const { aktivnaLista, obrociZaDatum, profil } = useApp();

  function dateToISO(d: Date) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const danas = new Date().toLocaleDateString('hr-HR', {
    weekday: 'long', day: 'numeric', month: 'long',
  });

  const danasISO = dateToISO(new Date());
  const danasObroci = obrociZaDatum(danasISO);

  const ukupnoMakrosi = danasObroci.reduce(
    (acc, u) => {
      const m = makroziZaUnos(u);
      return {
        kalorije:       acc.kalorije       + m.kalorije,
        proteini:       acc.proteini       + m.proteini,
        ugljikohidrati: acc.ugljikohidrati + m.ugljikohidrati,
        masti:          acc.masti          + m.masti,
      };
    },
    { kalorije: 0, proteini: 0, ugljikohidrati: 0, masti: 0 }
  );

  const kalorijeC       = izracunajCiljanjeKalorije(profil);
  const proteiniC       = kalorijeC > 0 ? Math.round((kalorijeC * 0.30) / 4) : 180;
  const ugljikohidratiC = kalorijeC > 0 ? Math.round((kalorijeC * 0.40) / 4) : 250;
  const mastiC          = kalorijeC > 0 ? Math.round((kalorijeC * 0.30) / 9) : 80;

  const brObroka = new Set(danasObroci.map(u => u.vrstaObroka)).size;

  // Pojedeno po danu (zadnjih 7 dana, uključujući danas)
  const weekISO = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return dateToISO(d);
  });

  const pojedenKcalPoDanu = weekISO.map(iso => {
    const obroci = obrociZaDatum(iso);
    return obroci.reduce((sum, u) => sum + makroziZaUnos(u).kalorije, 0);
  });

  return (
    <ScrollView
      style={styles.zaslon}
      contentContainerStyle={styles.sadrzaj}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="light" />

      {/* Zaglavlje */}
      <View style={styles.zaglavlje}>
        <View>
          <Text style={styles.pozdrav}>Dobar dan 👋</Text>
          <Text style={styles.datum}>{danas.charAt(0).toUpperCase() + danas.slice(1)}</Text>
        </View>
        <View style={styles.avatar}>
          <MaterialCommunityIcons name="cart-variant" size={20} color={GOLD} />
          {aktivnaLista.length > 0 && (
            <View style={styles.avatarBadge}>
              <Text style={styles.avatarBadgeTekst}>{aktivnaLista.length}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Toggle */}
      <View style={styles.toggle}>
        {(['dnevni', 'tjedni'] as Mod[]).map(m => (
          <TouchableOpacity key={m}
            style={[styles.toggleGumb, budzetMod === m && styles.toggleAktivan]}
            onPress={() => setBudzetMod(m)} activeOpacity={0.75}>
            <Text style={[styles.toggleTekst, budzetMod === m && styles.toggleTekstAktivan]}>
              {m === 'dnevni' ? '📅 Dnevni' : '📆 Tjedni'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Budžet kartica */}
      <BudzetKartica mod={budzetMod} />

      {/* Kcal “kalendar” */}
      <KcalKalendar ciljKcal={kalorijeC} pojedenKcalPoDanu={pojedenKcalPoDanu} />

      {/* Makrosi */}
      <View style={styles.kartica}>
        <View style={styles.redNaslov}>
          <Text style={styles.naslovKartice}>Današnji makrosi</Text>
          {danasObroci.length === 0 && (
            <Text style={styles.makroHint}>Unesi obroke →</Text>
          )}
        </View>
        <View style={styles.makroLista}>
          <MakroTraka naziv="Proteini"       trenutno={Math.round(ukupnoMakrosi.proteini * 10) / 10}       cilj={proteiniC}       jedinica="g" boja="#818cf8" />
          <MakroTraka naziv="Ugljikohidrati" trenutno={Math.round(ukupnoMakrosi.ugljikohidrati * 10) / 10} cilj={ugljikohidratiC} jedinica="g" boja="#34d399" />
          <MakroTraka naziv="Masti"          trenutno={Math.round(ukupnoMakrosi.masti * 10) / 10}          cilj={mastiC}          jedinica="g" boja="#fb923c" />
        </View>
      </View>

      {/* Statistike */}
      <View style={styles.statistikeRed}>
        {[
          {
            naziv: 'Kalorije',
            vrijednost: String(Math.round(ukupnoMakrosi.kalorije)),
            pod: kalorijeC > 0 ? `/ ${Math.round(kalorijeC)} kcal` : 'postavi profil'
          },
          { naziv: 'Obroci',   vrijednost: String(brObroka), pod: brObroka === 0 ? 'nijedan' : 'danas' },
          { naziv: 'Lista',    vrijednost: String(aktivnaLista.length), pod: 'stavki' },
        ].map(s => (
          <View key={s.naziv} style={styles.statKartica}>
            <Text style={styles.statVrijednost}>{s.vrijednost}</Text>
            <Text style={styles.statNaziv}>{s.naziv}</Text>
            <Text style={styles.statPod}>{s.pod}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

// ── Stilovi ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  zaslon:  { flex: 1, backgroundColor: BG },
  sadrzaj: { padding: 20, paddingTop: 60, paddingBottom: 40, gap: 14 },

  zaglavlje:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  pozdrav:     { fontSize: 22, fontWeight: '700', color: TEXT_PRI, letterSpacing: 0.2 },
  datum:       { fontSize: 13, color: TEXT_SEC, marginTop: 2 },
  avatar:      { width: 42, height: 42, borderRadius: 21, backgroundColor: GOLD + '15', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: GOLD + '33' },
  avatarSlovo: { color: '#fff', fontWeight: '700', fontSize: 16 },
  avatarBadge: { position: 'absolute', top: -4, right: -4, width: 18, height: 18, borderRadius: 9, backgroundColor: '#ef4444', alignItems: 'center', justifyContent: 'center' },
  avatarBadgeTekst: { color: '#fff', fontSize: 10, fontWeight: '800' },

  toggle:             { flexDirection: 'row', backgroundColor: SURFACE, borderRadius: 12, borderWidth: 1, borderColor: BORDER, padding: 3 },
  toggleGumb:         { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  toggleAktivan:      { backgroundColor: GOLD, },
  toggleTekst:        { fontSize: 13, fontWeight: '600', color: TEXT_SEC },
  toggleTekstAktivan: { color: '#0b0b0b' },

  kartica:       { backgroundColor: SURFACE, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: BORDER },
  redNaslov:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  naslovKartice: { fontSize: 15, fontWeight: '600', color: TEXT_PRI, letterSpacing: 0.1 },
  badge:         { fontSize: 13, fontWeight: '700' },
  makroHint:     { fontSize: 11, color: AKCENT, fontWeight: '600' },

  redIznos:       { flexDirection: 'row', alignItems: 'baseline' },
  iznosPotroseno: { fontSize: 32, fontWeight: '800', color: TEXT_PRI, letterSpacing: -0.5 },
  iznosLimit:     { fontSize: 16, fontWeight: '500', color: TEXT_SEC, marginLeft: 2 },
  podNaslov:      { fontSize: 12, color: TEXT_SEC, marginBottom: 10, marginTop: 2 },

  prikaz_traka:  { height: 8, backgroundColor: '#2e2e2e', borderRadius: 99, overflow: 'visible', position: 'relative', marginBottom: 4 },
  prikaz_fill:   { position: 'absolute', left: 0, top: 0, height: '100%', borderRadius: 99 },
  prikaz_linija: { position: 'absolute', top: -4, width: 2, height: 16, backgroundColor: '#fff', borderRadius: 2, opacity: 0.85 },
  redTickova:    { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  tick:          { fontSize: 10, color: TEXT_SEC },

  legenda:       { flexDirection: 'row', gap: 12, marginTop: 8, flexWrap: 'wrap' },
  legendaStavka: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendaTocka:  { width: 8, height: 8, borderRadius: 4 },
  legendaTekst:  { fontSize: 11, color: TEXT_SEC },

  separatorLinija: { height: 1, backgroundColor: BORDER, marginVertical: 14 },

  // Slider sekcija (dnevni)
  sliderOmot:      { gap: 8 },
  sliderNaslovRed: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  podNaslovMali:   { fontSize: 11, color: TEXT_SEC, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: '600' },
  sliderVrijednost: { fontSize: 18, fontWeight: '800' },
  sliderLabels:    { flexDirection: 'row', justifyContent: 'space-between', marginTop: -2 },

  // Edit gumb (klik na iznos)
  editGumb:  { flexDirection: 'row', alignItems: 'center', gap: 6 },
  editIkona: { fontSize: 13 },

  // Inline input za broj
  inputRed:      { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2e2e2e', borderRadius: 10, borderWidth: 1, borderColor: AKCENT + '66', overflow: 'hidden' },
  inputEuro:     { color: TEXT_SEC, fontSize: 16, paddingLeft: 10 },
  inputPolje:    { color: TEXT_PRI, fontSize: 20, fontWeight: '800', paddingHorizontal: 6, paddingVertical: 6, minWidth: 70, textAlign: 'center' },
  inputPotvrdi:  { backgroundColor: AKCENT, paddingHorizontal: 12, paddingVertical: 8, alignItems: 'center', justifyContent: 'center' },
  inputPotvrdiTekst: { color: '#fff', fontSize: 16, fontWeight: '800' },

  // Tjedni info blok
  tjedniInfo:          { gap: 12 },
  tjedniInfoTekst:     { fontSize: 12, color: TEXT_SEC },
  tjedniFormulaRed:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tjedniFormulaKartica: {
    flex: 1, alignItems: 'center', backgroundColor: '#2e2e2e',
    borderRadius: 12, paddingVertical: 10, borderWidth: 1, borderColor: BORDER,
  },
  tjedniFormulaBroj:   { fontSize: 20, fontWeight: '800' },
  tjedniFormulaLabel:  { fontSize: 10, color: TEXT_SEC, marginTop: 2 },
  tjedniFormulaPuta:   { fontSize: 20, color: TEXT_SEC, fontWeight: '300' },
  tjedniInfoHint:      { fontSize: 11, color: TEXT_SEC, textAlign: 'center', fontStyle: 'italic' },

  // Makrosi
  makroLista:     { gap: 18, marginTop: 14 },
  makroRed:       { gap: 6 },
  makroGlavniRed: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  makroLijevo:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  makroTocka:     { width: 8, height: 8, borderRadius: 4 },
  makroNaziv:     { fontSize: 14, color: TEXT_PRI, fontWeight: '500' },
  makroVrijednost: { fontSize: 13, fontWeight: '600' },
  makroCilj:      { color: TEXT_SEC, fontWeight: '400' },
  makroTraka:     { height: 6, backgroundColor: '#2e2e2e', borderRadius: 99, overflow: 'hidden' },
  makroTrakaFil:  { height: '100%', borderRadius: 99 },
  makroPosto:     { fontSize: 11, color: TEXT_SEC, textAlign: 'right' },

  // Statistike
  statistikeRed:  { flexDirection: 'row', gap: 10 },
  statKartica:    { flex: 1, backgroundColor: SURFACE, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: GOLD + '22', alignItems: 'center', gap: 2 },
  statVrijednost: { fontSize: 18, fontWeight: '800', color: TEXT_PRI, letterSpacing: -0.3 },
  statNaziv:      { fontSize: 11, color: TEXT_PRI, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.4 },
  statPod:        { fontSize: 10, color: TEXT_SEC, textAlign: 'center', marginTop: 1 },

  // Kcal “kalendar”
  kcalCard:          { backgroundColor: SURFACE, borderRadius: 16, padding: 18, borderWidth: 1, borderColor: GOLD + '33', gap: 12 },
  kcalHead:          { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 },
  kcalNaslov:        { fontSize: 14, fontWeight: '700', color: TEXT_PRI, textTransform: 'uppercase', letterSpacing: 0.5 },
  kcalSub:           { fontSize: 12, color: TEXT_SEC, marginTop: 3, fontWeight: '600' },
  kcalMeta:          { alignItems: 'flex-end', paddingTop: 2 },
  kcalMetaText:     { fontSize: 12, color: TEXT_SEC, fontWeight: '700' },

  kcalProgressWrap:   { gap: 10 },
  kcalProgressBg:     { height: 10, borderRadius: 99, borderWidth: 1, borderColor: GOLD + '33', backgroundColor: '#1e1e1e', overflow: 'hidden' },
  kcalProgressFill:   { height: '100%', borderRadius: 99 },
  kcalProgressLabels: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  kcalEatenText:      { fontSize: 12, color: TEXT_PRI, fontWeight: '700' },
  kcalLeftText:       { fontSize: 12, color: TEXT_SEC, fontWeight: '700' },

  kcalDaysRow:       { flexDirection: 'row', gap: 8, justifyContent: 'space-between', marginTop: 6 },
  kcalDayTile:       { flex: 1, backgroundColor: '#161616', borderRadius: 14, borderWidth: 1, borderColor: BORDER, paddingVertical: 10, paddingHorizontal: 6, alignItems: 'center', gap: 6 },
  kcalDayTileToday: { borderColor: GOLD + '66', backgroundColor: GOLD + '10' },
  kcalDayLabel:      { fontSize: 10, color: TEXT_SEC, fontWeight: '800', textAlign: 'center' },
  kcalDayNumbers:    { fontSize: 10, color: TEXT_SEC, fontWeight: '900', textAlign: 'center' },
  kcalDayBar:        { width: '100%', backgroundColor: GOLD + '12', borderRadius: 12, overflow: 'hidden' },
  kcalDayEaten:      { width: '100%', borderRadius: 12 },
});
