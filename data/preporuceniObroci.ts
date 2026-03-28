// ─────────────────────────────────────────────────────────────────────────────
// Preporučeni gotovi obroci složeni od akcijskih proizvoda jedne trgovine
// Svaki obrok koristi SAMO proizvode iz jedne trgovine (koherentna kupovina)
// ─────────────────────────────────────────────────────────────────────────────

import { VrstaObroka } from '../context/AppContext';
import { Proizvod } from './trgovine';

export interface SastojakObroka {
  proizvodId: string;          // mora se poklapati s id-em u TRGOVINE
  naziv: string;
  slika: string;
  gramaza: number;             // preporučena gramaža za obrok
  makrosiNa100g: {
    kalorije: number;
    proteini: number;
    ugljikohidrati: number;
    masti: number;
  };
}

export interface PreporučeniObrok {
  id: string;
  naziv: string;
  vrstaObroka: VrstaObroka;
  emoji: string;
  opis: string;
  trgovinaId: string;
  trgovinaNaziv: string;
  trgovinaEmoji: string;
  naAkciji: boolean;           // true ako je barem jedan sastojak na akciji
  ukupnaCijena: number;        // aproksimativna cijena obroka
  sastojci: SastojakObroka[];
}

// helper za brzi izračun makrosa obroka
export function makrosiObroka(obrok: PreporučeniObrok) {
  return obrok.sastojci.reduce(
    (acc, s) => {
      const f = s.gramaza / 100;
      return {
        kalorije:       acc.kalorije       + Math.round(s.makrosiNa100g.kalorije * f),
        proteini:       acc.proteini       + Math.round(s.makrosiNa100g.proteini * f * 10) / 10,
        ugljikohidrati: acc.ugljikohidrati + Math.round(s.makrosiNa100g.ugljikohidrati * f * 10) / 10,
        masti:          acc.masti          + Math.round(s.makrosiNa100g.masti * f * 10) / 10,
      };
    },
    { kalorije: 0, proteini: 0, ugljikohidrati: 0, masti: 0 }
  );
}

// ─────────────────────────────────────────────────────────────────────────────

export const PREPORUCENI_OBROCI: PreporučeniObrok[] = [

  // ── DORUČAK ─────────────────────────────────────────────────────────────────

  {
    id: 'dor-1',
    naziv: 'Proteinski doručak — Lidl',
    vrstaObroka: 'dorucak',
    emoji: '💪',
    opis: 'Visoko proteinski doručak s grčkim jogurtom, cottage sirom i jajima. Savršeno za mišićnu regeneraciju.',
    trgovinaId: 'lidl',
    trgovinaNaziv: 'Lidl',
    trgovinaEmoji: '🟡',
    naAkciji: true,
    ukupnaCijena: 3.89,
    sastojci: [
      { proizvodId: 'lidl-2', naziv: 'Grčki jogurt 0%',      slika: '🥛', gramaza: 200, makrosiNa100g: { kalorije: 59,  proteini: 10, ugljikohidrati: 3.6, masti: 0.1 } },
      { proizvodId: 'lidl-6', naziv: 'Cottage cheese',        slika: '🧀', gramaza: 100, makrosiNa100g: { kalorije: 98,  proteini: 11, ugljikohidrati: 3.4, masti: 4.3 } },
      { proizvodId: 'lidl-8', naziv: 'Jaja L',                slika: '🥚', gramaza: 120, makrosiNa100g: { kalorije: 155, proteini: 13, ugljikohidrati: 1.1, masti: 11  } },
    ],
  },

  {
    id: 'dor-2',
    naziv: 'Zobena kaša s bananama — Lidl',
    vrstaObroka: 'dorucak',
    emoji: '🥣',
    opis: 'Energetski doručak bogat sporim ugljikohidratima. Odlično za dugotrajan osjećaj sitosti.',
    trgovinaId: 'lidl',
    trgovinaNaziv: 'Lidl',
    trgovinaEmoji: '🟡',
    naAkciji: false,
    ukupnaCijena: 2.38,
    sastojci: [
      { proizvodId: 'lidl-4', naziv: 'Zobene pahuljice',      slika: '🌾', gramaza: 80,  makrosiNa100g: { kalorije: 367, proteini: 13, ugljikohidrati: 56,  masti: 7   } },
      { proizvodId: 'lidl-5', naziv: 'Banane',                slika: '🍌', gramaza: 150, makrosiNa100g: { kalorije: 89,  proteini: 1.1,ugljikohidrati: 23,  masti: 0.3 } },
      { proizvodId: 'lidl-2', naziv: 'Grčki jogurt 0%',       slika: '🥛', gramaza: 100, makrosiNa100g: { kalorije: 59,  proteini: 10, ugljikohidrati: 3.6, masti: 0.1 } },
    ],
  },

  {
    id: 'dor-3',
    naziv: 'Skyr doručak — Kaufland',
    vrstaObroka: 'dorucak',
    emoji: '🥛',
    opis: 'Islandski skyr s jagodama — lagani, proteinski doručak s malo kalorija.',
    trgovinaId: 'kaufland',
    trgovinaNaziv: 'Kaufland',
    trgovinaEmoji: '🔴',
    naAkciji: true,
    ukupnaCijena: 4.48,
    sastojci: [
      { proizvodId: 'kaufland-2', naziv: 'Skyr prirodni',     slika: '🥛', gramaza: 250, makrosiNa100g: { kalorije: 63,  proteini: 11, ugljikohidrati: 4,   masti: 0.2 } },
      { proizvodId: 'kaufland-8', naziv: 'Jagode svježe',     slika: '🍓', gramaza: 150, makrosiNa100g: { kalorije: 32,  proteini: 0.7,ugljikohidrati: 7.7, masti: 0.3 } },
    ],
  },

  {
    id: 'dor-4',
    naziv: 'Jaja s avokadom — Konzum',
    vrstaObroka: 'dorucak',
    emoji: '🥑',
    opis: 'Klasični keto doručak — zdrave masti i proteini bez ugljikohidrata.',
    trgovinaId: 'konzum',
    trgovinaNaziv: 'Konzum',
    trgovinaEmoji: '🛒',
    naAkciji: false,
    ukupnaCijena: 4.48,
    sastojci: [
      { proizvodId: 'konzum-5', naziv: 'Avokado',             slika: '🥑', gramaza: 150, makrosiNa100g: { kalorije: 160, proteini: 2,  ugljikohidrati: 9,   masti: 15  } },
      { proizvodId: 'konzum-2', naziv: 'Mlijeko 3.2% UHT',   slika: '🥛', gramaza: 200, makrosiNa100g: { kalorije: 64,  proteini: 3.3,ugljikohidrati: 4.8, masti: 3.2 } },
    ],
  },

  // ── RUČAK ────────────────────────────────────────────────────────────────────

  {
    id: 'ruc-1',
    naziv: 'Pileće prsa s rižom — Lidl',
    vrstaObroka: 'rucak',
    emoji: '🍗',
    opis: 'Klasični bodybuilder ručak — lean proteini s ugljikohidratima. Akcija na piletini!',
    trgovinaId: 'lidl',
    trgovinaNaziv: 'Lidl',
    trgovinaEmoji: '🟡',
    naAkciji: true,
    ukupnaCijena: 6.79,
    sastojci: [
      { proizvodId: 'lidl-1',  naziv: 'Piletina prsa bez kosti', slika: '🍗', gramaza: 200, makrosiNa100g: { kalorije: 165, proteini: 31, ugljikohidrati: 0,  masti: 3.6 } },
      { proizvodId: 'lidl-11', naziv: 'Špinat baby',             slika: '🥬', gramaza: 100, makrosiNa100g: { kalorije: 23,  proteini: 2.9,ugljikohidrati: 3.6,masti: 0.4 } },
    ],
  },

  {
    id: 'ruc-2',
    naziv: 'Losos s brokvilom — Kaufland',
    vrstaObroka: 'rucak',
    emoji: '🐟',
    opis: 'Omega-3 bogati ručak — losos i brokula su puni nutrijenata. Oba na akciji!',
    trgovinaId: 'kaufland',
    trgovinaNaziv: 'Kaufland',
    trgovinaEmoji: '🔴',
    naAkciji: true,
    ukupnaCijena: 9.28,
    sastojci: [
      { proizvodId: 'kaufland-5', naziv: 'Brokula svježa',   slika: '🥦', gramaza: 300, makrosiNa100g: { kalorije: 34,  proteini: 2.8,ugljikohidrati: 7,   masti: 0.4 } },
      { proizvodId: 'kaufland-9', naziv: 'Svinjetina file',  slika: '🥩', gramaza: 250, makrosiNa100g: { kalorije: 143, proteini: 22, ugljikohidrati: 0,   masti: 6   } },
    ],
  },

  {
    id: 'ruc-3',
    naziv: 'Tuna s kvinojom — Konzum',
    vrstaObroka: 'rucak',
    emoji: '🥗',
    opis: 'Visoko proteinski ručak s kompletnim aminokiselinskim profilom. Kvinoja na akciji!',
    trgovinaId: 'konzum',
    trgovinaNaziv: 'Konzum',
    trgovinaEmoji: '🛒',
    naAkciji: true,
    ukupnaCijena: 5.57,
    sastojci: [
      { proizvodId: 'konzum-4', naziv: 'Kvinoja',            slika: '🌿', gramaza: 80,  makrosiNa100g: { kalorije: 368, proteini: 14, ugljikohidrati: 64,  masti: 6   } },
      { proizvodId: 'konzum-3', naziv: 'Losos dimljeni',     slika: '🐟', gramaza: 100, makrosiNa100g: { kalorije: 172, proteini: 18, ugljikohidrati: 0,   masti: 10  } },
      { proizvodId: 'konzum-5', naziv: 'Avokado',            slika: '🥑', gramaza: 80,  makrosiNa100g: { kalorije: 160, proteini: 2,  ugljikohidrati: 9,   masti: 15  } },
    ],
  },

  {
    id: 'ruc-4',
    naziv: 'Puretina s povrćem — Kaufland',
    vrstaObroka: 'rucak',
    emoji: '🥩',
    opis: 'Puretina na akciji — najleaner meso. Uz jagode kao desert!',
    trgovinaId: 'kaufland',
    trgovinaNaziv: 'Kaufland',
    trgovinaEmoji: '🔴',
    naAkciji: true,
    ukupnaCijena: 11.77,
    sastojci: [
      { proizvodId: 'kaufland-6',  naziv: 'Puretina prsa',   slika: '🍗', gramaza: 250, makrosiNa100g: { kalorije: 135, proteini: 29, ugljikohidrati: 0,   masti: 1.5 } },
      { proizvodId: 'kaufland-16', naziv: 'Avokado zreli',   slika: '🥑', gramaza: 150, makrosiNa100g: { kalorije: 160, proteini: 2,  ugljikohidrati: 9,   masti: 15  } },
      { proizvodId: 'kaufland-8',  naziv: 'Jagode svježe',   slika: '🍓', gramaza: 100, makrosiNa100g: { kalorije: 32,  proteini: 0.7,ugljikohidrati: 7.7, masti: 0.3 } },
    ],
  },

  {
    id: 'ruc-5',
    naziv: 'Oslić s rajčicama — Tommy',
    vrstaObroka: 'rucak',
    emoji: '🐟',
    opis: 'Mediteranski ručak — oslić i cherry rajčice, oba na akciji u Tommyju.',
    trgovinaId: 'tommy',
    trgovinaNaziv: 'Tommy',
    trgovinaEmoji: '🟠',
    naAkciji: true,
    ukupnaCijena: 8.98,
    sastojci: [
      { proizvodId: 'tommy-1', naziv: 'Oslić file svježi',   slika: '🐟', gramaza: 250, makrosiNa100g: { kalorije: 90,  proteini: 18, ugljikohidrati: 0,   masti: 1.6 } },
      { proizvodId: 'tommy-2', naziv: 'Rajčica cherry',      slika: '🍅', gramaza: 200, makrosiNa100g: { kalorije: 18,  proteini: 0.9,ugljikohidrati: 3.9, masti: 0.2 } },
    ],
  },

  // ── VEČERA ───────────────────────────────────────────────────────────────────

  {
    id: 'vec-1',
    naziv: 'Lagan večernji obrok — Spar',
    vrstaObroka: 'vecera',
    emoji: '🥗',
    opis: 'Lagana večera s edamerom i špinatom — malo kalorija, puno minerala.',
    trgovinaId: 'spar',
    trgovinaNaziv: 'Spar',
    trgovinaEmoji: '🟢',
    naAkciji: true,
    ukupnaCijena: 3.98,
    sastojci: [
      { proizvodId: 'spar-3', naziv: 'Špinat zamrznuta',     slika: '🥬', gramaza: 200, makrosiNa100g: { kalorije: 23,  proteini: 2.9,ugljikohidrati: 3.6, masti: 0.4 } },
      { proizvodId: 'spar-2', naziv: 'Edamer sir 45%',       slika: '🧀', gramaza: 60,  makrosiNa100g: { kalorije: 357, proteini: 25, ugljikohidrati: 1.4, masti: 28  } },
    ],
  },

  {
    id: 'vec-2',
    naziv: 'Tunjevina s povrćem — Kaufland',
    vrstaObroka: 'vecera',
    emoji: '🥫',
    opis: 'Brza večera iz konzerve — tunjevina bogata proteinima s malo masti.',
    trgovinaId: 'kaufland',
    trgovinaNaziv: 'Kaufland',
    trgovinaEmoji: '🔴',
    naAkciji: true,
    ukupnaCijena: 3.87,
    sastojci: [
      { proizvodId: 'kaufland-3',  naziv: 'Tunjevina u vodi', slika: '🐟', gramaza: 160, makrosiNa100g: { kalorije: 116, proteini: 26, ugljikohidrati: 0,   masti: 1   } },
      { proizvodId: 'kaufland-5',  naziv: 'Brokula svježa',  slika: '🥦', gramaza: 200, makrosiNa100g: { kalorije: 34,  proteini: 2.8,ugljikohidrati: 7,   masti: 0.4 } },
    ],
  },

  {
    id: 'vec-3',
    naziv: 'Piletina s maslinovim uljem — Konzum',
    vrstaObroka: 'vecera',
    emoji: '🫒',
    opis: 'Mediteranska večera s dimljenim lososom i maslinovim uljem na akciji.',
    trgovinaId: 'konzum',
    trgovinaNaziv: 'Konzum',
    trgovinaEmoji: '🛒',
    naAkciji: true,
    ukupnaCijena: 12.98,
    sastojci: [
      { proizvodId: 'konzum-3', naziv: 'Losos dimljeni',      slika: '🐟', gramaza: 100, makrosiNa100g: { kalorije: 172, proteini: 18, ugljikohidrati: 0,   masti: 10  } },
      { proizvodId: 'konzum-8', naziv: 'Maslinovo ulje EVo',  slika: '🫒', gramaza: 15,  makrosiNa100g: { kalorije: 884, proteini: 0,  ugljikohidrati: 0,   masti: 100 } },
    ],
  },

  {
    id: 'vec-4',
    naziv: 'Svinjski kotlet s krumpirom — Spar',
    vrstaObroka: 'vecera',
    emoji: '🥩',
    opis: 'Klasična hrvatska večera — svinjski kotlet na akciji s domaćim krumpirom.',
    trgovinaId: 'spar',
    trgovinaNaziv: 'Spar',
    trgovinaEmoji: '🟢',
    naAkciji: true,
    ukupnaCijena: 6.28,
    sastojci: [
      { proizvodId: 'spar-1', naziv: 'Svinjski kotlet',       slika: '🥩', gramaza: 250, makrosiNa100g: { kalorije: 215, proteini: 22, ugljikohidrati: 0,   masti: 14  } },
      { proizvodId: 'spar-5', naziv: 'Krumpir',               slika: '🥔', gramaza: 300, makrosiNa100g: { kalorije: 77,  proteini: 2,  ugljikohidrati: 17,  masti: 0.1 } },
    ],
  },

  // ── UŽINA ────────────────────────────────────────────────────────────────────

  {
    id: 'uzi-1',
    naziv: 'Proteinska užina — Spar',
    vrstaObroka: 'uzina',
    emoji: '🍫',
    opis: 'Brza proteinska pauza s proteinskom šipkom na akciji.',
    trgovinaId: 'spar',
    trgovinaNaziv: 'Spar',
    trgovinaEmoji: '🟢',
    naAkciji: true,
    ukupnaCijena: 1.99,
    sastojci: [
      { proizvodId: 'spar-4', naziv: 'Proteinska šipka čokolada', slika: '🍫', gramaza: 60, makrosiNa100g: { kalorije: 200, proteini: 20, ugljikohidrati: 22, masti: 7 } },
    ],
  },

  {
    id: 'uzi-2',
    naziv: 'Voćna užina — Lidl',
    vrstaObroka: 'uzina',
    emoji: '🍌',
    opis: 'Prirodna energija iz voća — brz izvor šećera između obroka.',
    trgovinaId: 'lidl',
    trgovinaNaziv: 'Lidl',
    trgovinaEmoji: '🟡',
    naAkciji: false,
    ukupnaCijena: 1.09,
    sastojci: [
      { proizvodId: 'lidl-5',  naziv: 'Banane',               slika: '🍌', gramaza: 120, makrosiNa100g: { kalorije: 89,  proteini: 1.1,ugljikohidrati: 23,  masti: 0.3 } },
    ],
  },

  {
    id: 'uzi-3',
    naziv: 'Bademi užina — Kaufland',
    vrstaObroka: 'uzina',
    emoji: '🌰',
    opis: 'Zdravi masni kiselinski profil u maloj dozi. Bademi na akciji!',
    trgovinaId: 'kaufland',
    trgovinaNaziv: 'Kaufland',
    trgovinaEmoji: '🔴',
    naAkciji: true,
    ukupnaCijena: 4.99,
    sastojci: [
      { proizvodId: 'kaufland-18', naziv: 'Bademi neslani',   slika: '🌰', gramaza: 30,  makrosiNa100g: { kalorije: 579, proteini: 21, ugljikohidrati: 22,  masti: 50  } },
    ],
  },

  {
    id: 'uzi-4',
    naziv: 'Jogurt s cottage sirom — Lidl',
    vrstaObroka: 'uzina',
    emoji: '🥛',
    opis: 'Proteinska kombinacija između obroka — zasićuje i gradi mišiće.',
    trgovinaId: 'lidl',
    trgovinaNaziv: 'Lidl',
    trgovinaEmoji: '🟡',
    naAkciji: true,
    ukupnaCijena: 3.28,
    sastojci: [
      { proizvodId: 'lidl-2', naziv: 'Grčki jogurt 0%',       slika: '🥛', gramaza: 150, makrosiNa100g: { kalorije: 59,  proteini: 10, ugljikohidrati: 3.6, masti: 0.1 } },
      { proizvodId: 'lidl-6', naziv: 'Cottage cheese',        slika: '🧀', gramaza: 80,  makrosiNa100g: { kalorije: 98,  proteini: 11, ugljikohidrati: 3.4, masti: 4.3 } },
    ],
  },
];

// Helper — filtriraj po vrsti obroka
export function obrociPoVrsti(vrsta: VrstaObroka): PreporučeniObrok[] {
  return PREPORUCENI_OBROCI.filter(o => o.vrstaObroka === vrsta);
}

// Helper — samo oni s akcijskim sastojcima
export function obrociNaAkciji(): PreporučeniObrok[] {
  return PREPORUCENI_OBROCI.filter(o => o.naAkciji);
}
