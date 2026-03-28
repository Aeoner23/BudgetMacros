export interface Makrosi {
  kalorije: number;
  proteini: number;
  ugljikohidrati: number;
  masti: number;
}

export interface Proizvod {
  id: string;
  naziv: string;
  kategorija: string;
  cijena: number;
  cijenaStara?: number;
  jedinica: string;
  kolicina: string;
  makrosi: Makrosi;
  naAkciji: boolean;
  slika: string;
  opis: string;
}

export interface Trgovina {
  id: string;
  naziv: string;
  boja: string;
  bojaPozadine: string;
  emoji: string;
  katalogu: string;
  zadnjiRefresh: string;
  ukupnoNaAkciji: number;
  katalogVrijediDo: string;
  proizvodi: Proizvod[];
}

export const KATEGORIJE = [
  'Sve', 'Meso & Riba', 'Mliječni proizvodi', 'Voće & Povrće',
  'Kruh & Pekara', 'Hladnjak', 'Suho & Konzerve', 'Pića',
  'Slatkiši', 'Zamrznuto', 'Delikatesni odjel',
];

// ─── Svi kataloški proizvodi po trgovinama ────────────────────────────────────
export const TRGOVINE: Trgovina[] = [
  {
    id: 'lidl', naziv: 'Lidl', boja: '#ffcc00', bojaPozadine: '#0050aa', emoji: '🟡',
    katalogu: 'https://www.lidl.hr/c/online-katalog/s10027538',
    zadnjiRefresh: '2026-03-17', ukupnoNaAkciji: 124, katalogVrijediDo: '2026-03-23',
    proizvodi: [
      { id: 'lidl-1',  naziv: 'Piletina prsa bez kosti',    kategorija: 'Meso & Riba',        cijena: 5.99, cijenaStara: 7.99,  jedinica: 'kg',  kolicina: '~600 g',  makrosi: { kalorije: 165, proteini: 31,   ugljikohidrati: 0,    masti: 3.6  }, naAkciji: true,  slika: '🍗', opis: 'Svježa piletina, hrv. podrijetlo' },
      { id: 'lidl-2',  naziv: 'Grčki jogurt 0%',            kategorija: 'Mliječni proizvodi', cijena: 1.49, cijenaStara: 1.99,  jedinica: 'kom', kolicina: '500 g',   makrosi: { kalorije: 59,  proteini: 10,   ugljikohidrati: 3.6,  masti: 0.1  }, naAkciji: true,  slika: '🥛', opis: 'Visoko proteinski, bez masti' },
      { id: 'lidl-3',  naziv: 'Losos file',                 kategorija: 'Meso & Riba',        cijena: 8.99, cijenaStara: 11.49, jedinica: 'kom', kolicina: '~400 g',  makrosi: { kalorije: 208, proteini: 20,   ugljikohidrati: 0,    masti: 13   }, naAkciji: true,  slika: '🐟', opis: 'Norveški losos, hlađen' },
      { id: 'lidl-4',  naziv: 'Cottage cheese',             kategorija: 'Mliječni proizvodi', cijena: 1.79, cijenaStara: 2.29,  jedinica: 'kom', kolicina: '200 g',   makrosi: { kalorije: 98,  proteini: 11,   ugljikohidrati: 3.4,  masti: 4.3  }, naAkciji: true,  slika: '🧀', opis: 'Svježi sir, bogat proteinima' },
      { id: 'lidl-5',  naziv: 'Jaja L',                     kategorija: 'Hladnjak',           cijena: 2.99, cijenaStara: 3.69,  jedinica: 'pak', kolicina: '10 kom',  makrosi: { kalorije: 155, proteini: 13,   ugljikohidrati: 1.1,  masti: 11   }, naAkciji: true,  slika: '🥚', opis: 'Slobodnog uzgoja, klasa A' },
      { id: 'lidl-6',  naziv: 'Zobene pahuljice',           kategorija: 'Suho & Konzerve',    cijena: 1.29, jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 367, proteini: 13,   ugljikohidrati: 56,   masti: 7    }, naAkciji: false, slika: '🌾', opis: 'Cjelovite zobene pahuljice' },
      { id: 'lidl-7',  naziv: 'Banane',                     kategorija: 'Voće & Povrće',      cijena: 1.09, jedinica: 'kg',  kolicina: '1 kg',    makrosi: { kalorije: 89,  proteini: 1.1,  ugljikohidrati: 23,   masti: 0.3  }, naAkciji: false, slika: '🍌', opis: 'Svježe banane' },
      { id: 'lidl-8',  naziv: 'Kruh raženi',                kategorija: 'Kruh & Pekara',      cijena: 1.59, jedinica: 'kom', kolicina: '500 g',   makrosi: { kalorije: 259, proteini: 8.5,  ugljikohidrati: 48,   masti: 3.3  }, naAkciji: false, slika: '🍞', opis: 'Tamni raženi kruh, rezani' },
      { id: 'lidl-9',  naziv: 'Gouda sir',                  kategorija: 'Mliječni proizvodi', cijena: 3.49, cijenaStara: 4.49, jedinica: 'pak', kolicina: '350 g',   makrosi: { kalorije: 356, proteini: 25,   ugljikohidrati: 0.5,  masti: 28   }, naAkciji: true,  slika: '🧀', opis: 'Rezani Gouda sir, 48% m.u.s.' },
      { id: 'lidl-10', naziv: 'Tuna u ulju',                kategorija: 'Suho & Konzerve',    cijena: 1.19, cijenaStara: 1.59, jedinica: 'kom', kolicina: '185 g',   makrosi: { kalorije: 200, proteini: 22,   ugljikohidrati: 0,    masti: 12   }, naAkciji: true,  slika: '🐟', opis: 'Tuna u suncokretovom ulju' },
      { id: 'lidl-11', naziv: 'Špinat baby',                kategorija: 'Voće & Povrće',      cijena: 1.99, cijenaStara: 2.49, jedinica: 'pak', kolicina: '150 g',   makrosi: { kalorije: 23,  proteini: 2.9,  ugljikohidrati: 3.6,  masti: 0.4  }, naAkciji: true,  slika: '🥬', opis: 'Svježi baby špinat, spreman za jelo' },
      { id: 'lidl-12', naziv: 'Mlijeko 3.5% svježe',       kategorija: 'Mliječni proizvodi', cijena: 0.99, jedinica: 'l',   kolicina: '1 l',     makrosi: { kalorije: 66,  proteini: 3.4,  ugljikohidrati: 4.7,  masti: 3.5  }, naAkciji: false, slika: '🥛', opis: 'Pasterizirano svježe mlijeko' },
      { id: 'lidl-13', naziv: 'Pileća bedra s kostima',     kategorija: 'Meso & Riba',        cijena: 3.49, jedinica: 'kg',  kolicina: '~1 kg',   makrosi: { kalorije: 191, proteini: 17,   ugljikohidrati: 0,    masti: 13   }, naAkciji: false, slika: '🍗', opis: 'Svježa pileća bedra' },
      { id: 'lidl-14', naziv: 'Krumpir mladi',              kategorija: 'Voće & Povrće',      cijena: 1.29, jedinica: 'kg',  kolicina: '1 kg',    makrosi: { kalorije: 77,  proteini: 2,    ugljikohidrati: 17,   masti: 0.1  }, naAkciji: false, slika: '🥔', opis: 'Mladi krumpir, domaći' },
      { id: 'lidl-15', naziv: 'Maslac 82% unsalted',       kategorija: 'Mliječni proizvodi', cijena: 2.79, jedinica: 'pak', kolicina: '250 g',   makrosi: { kalorije: 745, proteini: 0.6,  ugljikohidrati: 0.5,  masti: 82   }, naAkciji: false, slika: '🧈', opis: 'Nesoljeni punomasni maslac' },
      { id: 'lidl-16', naziv: 'Proteinski jogurt vanilija', kategorija: 'Mliječni proizvodi', cijena: 1.89, cijenaStara: 2.39, jedinica: 'kom', kolicina: '200 g',   makrosi: { kalorije: 72,  proteini: 12,   ugljikohidrati: 5,    masti: 0.2  }, naAkciji: true,  slika: '🥛', opis: '12g proteina, nizak šećer' },
      { id: 'lidl-17', naziv: 'Naranče',                    kategorija: 'Voće & Povrće',      cijena: 1.49, jedinica: 'kg',  kolicina: '1 kg',    makrosi: { kalorije: 47,  proteini: 0.9,  ugljikohidrati: 12,   masti: 0.1  }, naAkciji: false, slika: '🍊', opis: 'Svježe naranče iz Španjolske' },
      { id: 'lidl-18', naziv: 'Chia sjemenke',              kategorija: 'Suho & Konzerve',    cijena: 2.99, cijenaStara: 3.99, jedinica: 'pak', kolicina: '250 g',   makrosi: { kalorije: 486, proteini: 17,   ugljikohidrati: 42,   masti: 31   }, naAkciji: true,  slika: '🌱', opis: 'Organske chia sjemenke' },
    ],
  },

  {
    id: 'kaufland', naziv: 'Kaufland', boja: '#e30613', bojaPozadine: '#1a1a1a', emoji: '🔴',
    katalogu: 'https://www.kaufland.hr/aktualni-katalozi.html',
    zadnjiRefresh: '2026-03-19', ukupnoNaAkciji: 98, katalogVrijediDo: '2026-03-25',
    proizvodi: [
      { id: 'kaufland-1',  naziv: 'Govedina mljevena 20%',      kategorija: 'Meso & Riba',        cijena: 6.49, cijenaStara: 8.99,  jedinica: 'kg',  kolicina: '500 g',   makrosi: { kalorije: 254, proteini: 17,   ugljikohidrati: 0,    masti: 20   }, naAkciji: true,  slika: '🥩', opis: 'Svježa mljevena govedina' },
      { id: 'kaufland-2',  naziv: 'Skyr prirodni',              kategorija: 'Mliječni proizvodi', cijena: 1.99, cijenaStara: 2.49,  jedinica: 'kom', kolicina: '500 g',   makrosi: { kalorije: 63,  proteini: 11,   ugljikohidrati: 4,    masti: 0.2  }, naAkciji: true,  slika: '🥛', opis: 'Islandski fermentirani mliječni napitak' },
      { id: 'kaufland-3',  naziv: 'Tunjevina u vodi',           kategorija: 'Suho & Konzerve',    cijena: 1.29, cijenaStara: 1.79,  jedinica: 'kom', kolicina: '160 g',   makrosi: { kalorije: 116, proteini: 26,   ugljikohidrati: 0,    masti: 1    }, naAkciji: true,  slika: '🐟', opis: 'Tuna u vlastitom soku' },
      { id: 'kaufland-4',  naziv: 'Brokula svježa',             kategorija: 'Voće & Povrće',      cijena: 1.29, cijenaStara: 1.69,  jedinica: 'kom', kolicina: '~500 g',  makrosi: { kalorije: 34,  proteini: 2.8,  ugljikohidrati: 7,    masti: 0.4  }, naAkciji: true,  slika: '🥦', opis: 'Svježa brokula, domaća' },
      { id: 'kaufland-5',  naziv: 'Puretina prsa',              kategorija: 'Meso & Riba',        cijena: 7.99, cijenaStara: 10.49, jedinica: 'kg',  kolicina: '~500 g',  makrosi: { kalorije: 135, proteini: 29,   ugljikohidrati: 0,    masti: 1.5  }, naAkciji: true,  slika: '🍗', opis: 'Svježa puretina bez kosti' },
      { id: 'kaufland-6',  naziv: 'Jagode svježe',              kategorija: 'Voće & Povrće',      cijena: 2.49, cijenaStara: 3.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 32,  proteini: 0.7,  ugljikohidrati: 7.7,  masti: 0.3  }, naAkciji: true,  slika: '🍓', opis: 'Svježe jagode, španjolske' },
      { id: 'kaufland-7',  naziv: 'Riža dugog zrna',            kategorija: 'Suho & Konzerve',    cijena: 1.49, jedinica: 'pak', kolicina: '1 kg',    makrosi: { kalorije: 350, proteini: 7,    ugljikohidrati: 77,   masti: 0.6  }, naAkciji: false, slika: '🍚', opis: 'Parboiled riža' },
      { id: 'kaufland-8',  naziv: 'Tjestenina integralna',      kategorija: 'Suho & Konzerve',    cijena: 1.19, jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 348, proteini: 13,   ugljikohidrati: 65,   masti: 2.5  }, naAkciji: false, slika: '🍝', opis: 'Integralna tjestenina penne' },
      { id: 'kaufland-9',  naziv: 'Svinjetina file',            kategorija: 'Meso & Riba',        cijena: 8.49, cijenaStara: 10.99, jedinica: 'kg',  kolicina: '~400 g',  makrosi: { kalorije: 143, proteini: 22,   ugljikohidrati: 0,    masti: 6    }, naAkciji: true,  slika: '🥩', opis: 'Svinjski file, hrv. podrijetlo' },
      { id: 'kaufland-10', naziv: 'Mozzarella 125g',            kategorija: 'Mliječni proizvodi', cijena: 1.49, cijenaStara: 1.99,  jedinica: 'kom', kolicina: '125 g',   makrosi: { kalorije: 280, proteini: 18,   ugljikohidrati: 2.2,  masti: 22   }, naAkciji: true,  slika: '🧀', opis: 'Svježa mozzarella u vodi' },
      { id: 'kaufland-11', naziv: 'Jogurt voćni jagoda',        kategorija: 'Mliječni proizvodi', cijena: 0.79, jedinica: 'kom', kolicina: '180 g',   makrosi: { kalorije: 96,  proteini: 3.5,  ugljikohidrati: 17,   masti: 1.8  }, naAkciji: false, slika: '🥛', opis: 'Voćni jogurt s jagodama' },
      { id: 'kaufland-12', naziv: 'Šargarepa',                  kategorija: 'Voće & Povrće',      cijena: 0.89, jedinica: 'kg',  kolicina: '1 kg',    makrosi: { kalorije: 41,  proteini: 0.9,  ugljikohidrati: 10,   masti: 0.2  }, naAkciji: false, slika: '🥕', opis: 'Domaća šargarepa' },
      { id: 'kaufland-13', naziv: 'Piletina cijela',            kategorija: 'Meso & Riba',        cijena: 4.49, cijenaStara: 5.99,  jedinica: 'kom', kolicina: '~1.4 kg', makrosi: { kalorije: 215, proteini: 18,   ugljikohidrati: 0,    masti: 15   }, naAkciji: true,  slika: '🍗', opis: 'Cijela hrv. piletina' },
      { id: 'kaufland-14', naziv: 'Maslinovo ulje',             kategorija: 'Suho & Konzerve',    cijena: 6.99, cijenaStara: 9.99,  jedinica: 'l',   kolicina: '750 ml',  makrosi: { kalorije: 884, proteini: 0,    ugljikohidrati: 0,    masti: 100  }, naAkciji: true,  slika: '🫒', opis: 'Extra virgin, španjolsko' },
      { id: 'kaufland-15', naziv: 'Cheddar sir',                kategorija: 'Mliječni proizvodi', cijena: 3.99, jedinica: 'pak', kolicina: '200 g',   makrosi: { kalorije: 403, proteini: 25,   ugljikohidrati: 0.1,  masti: 33   }, naAkciji: false, slika: '🧀', opis: 'Rezani cheddar, zreli' },
      { id: 'kaufland-16', naziv: 'Avokado zreli',              kategorija: 'Voće & Povrće',      cijena: 1.29, cijenaStara: 1.79,  jedinica: 'kom', kolicina: '1 kom',   makrosi: { kalorije: 160, proteini: 2,    ugljikohidrati: 9,    masti: 15   }, naAkciji: true,  slika: '🥑', opis: 'Hass avokado, spreman za jelo' },
      { id: 'kaufland-17', naziv: 'Grah bijeli suhi',           kategorija: 'Suho & Konzerve',    cijena: 1.09, jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 337, proteini: 23,   ugljikohidrati: 60,   masti: 1    }, naAkciji: false, slika: '🫘', opis: 'Suhi bijeli grah' },
      { id: 'kaufland-18', naziv: 'Bademi neslani',             kategorija: 'Suho & Konzerve',    cijena: 4.99, cijenaStara: 6.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: { kalorije: 579, proteini: 21,   ugljikohidrati: 22,   masti: 50   }, naAkciji: true,  slika: '🌰', opis: 'Sirovi neslani bademi' },
    ],
  },

  {
    id: 'konzum', naziv: 'Konzum', boja: '#e8001b', bojaPozadine: '#1a1a1a', emoji: '🛒',
    katalogu: 'https://www.konzum.hr/katalozi',
    zadnjiRefresh: '2026-03-19', ukupnoNaAkciji: 156, katalogVrijediDo: '2026-03-25',
    proizvodi: [
      { id: 'konzum-1',  naziv: 'Losos dimljeni',              kategorija: 'Hladnjak',           cijena: 4.99, cijenaStara: 6.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: { kalorije: 172, proteini: 18,   ugljikohidrati: 0,    masti: 10   }, naAkciji: true,  slika: '🐟', opis: 'Norveški dimljeni losos' },
      { id: 'konzum-2',  naziv: 'Kvinoja',                     kategorija: 'Suho & Konzerve',    cijena: 3.29, cijenaStara: 4.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: { kalorije: 368, proteini: 14,   ugljikohidrati: 64,   masti: 6    }, naAkciji: true,  slika: '🌿', opis: 'Bijela kvinoja, bez glutena' },
      { id: 'konzum-3',  naziv: 'Whey protein čokolada',       kategorija: 'Suho & Konzerve',    cijena: 18.99, cijenaStara: 24.99, jedinica: 'pak', kolicina: '900 g',  makrosi: { kalorije: 380, proteini: 75,   ugljikohidrati: 8,    masti: 5    }, naAkciji: true,  slika: '💪', opis: 'Proteinski prah, čokoladni okus' },
      { id: 'konzum-4',  naziv: 'Maslinovo ulje extra virgin',  kategorija: 'Suho & Konzerve',    cijena: 7.99, cijenaStara: 10.99, jedinica: 'l',   kolicina: '750 ml',  makrosi: { kalorije: 884, proteini: 0,    ugljikohidrati: 0,    masti: 100  }, naAkciji: true,  slika: '🫒', opis: 'Dalmatinsko maslinovo ulje' },
      { id: 'konzum-5',  naziv: 'Kranjska kobasica',            kategorija: 'Hladnjak',           cijena: 3.49, cijenaStara: 4.99,  jedinica: 'pak', kolicina: '300 g',   makrosi: { kalorije: 280, proteini: 14,   ugljikohidrati: 2,    masti: 24   }, naAkciji: true,  slika: '🌭', opis: 'Tradicionalna kranjska kobasica' },
      { id: 'konzum-6',  naziv: 'Mlijeko 3.2% UHT',            kategorija: 'Mliječni proizvodi', cijena: 1.09, jedinica: 'l',   kolicina: '1 l',     makrosi: { kalorije: 64,  proteini: 3.3,  ugljikohidrati: 4.8,  masti: 3.2  }, naAkciji: false, slika: '🥛', opis: 'Trajno mlijeko, hrv. podrijetlo' },
      { id: 'konzum-7',  naziv: 'Avokado',                      kategorija: 'Voće & Povrće',      cijena: 1.49, jedinica: 'kom', kolicina: '1 kom',   makrosi: { kalorije: 160, proteini: 2,    ugljikohidrati: 9,    masti: 15   }, naAkciji: false, slika: '🥑', opis: 'Zreli avokado, Hass sorta' },
      { id: 'konzum-8',  naziv: 'Kiseli kupus',                 kategorija: 'Suho & Konzerve',    cijena: 0.89, jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 19,  proteini: 0.9,  ugljikohidrati: 4.3,  masti: 0.1  }, naAkciji: false, slika: '🥬', opis: 'Domaći kiseli kupus' },
      { id: 'konzum-9',  naziv: 'Haringa dimljena',             kategorija: 'Hladnjak',           cijena: 2.99, cijenaStara: 3.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: { kalorije: 217, proteini: 18,   ugljikohidrati: 0,    masti: 15   }, naAkciji: true,  slika: '🐟', opis: 'Dimljena haringa s paprom' },
      { id: 'konzum-10', naziv: 'Kokosovo brašno',              kategorija: 'Suho & Konzerve',    cijena: 2.49, cijenaStara: 3.29,  jedinica: 'pak', kolicina: '300 g',   makrosi: { kalorije: 400, proteini: 18,   ugljikohidrati: 21,   masti: 18   }, naAkciji: true,  slika: '🥥', opis: 'Bezglutensko kokosovo brašno' },
      { id: 'konzum-11', naziv: 'Integralni tost kruh',         kategorija: 'Kruh & Pekara',      cijena: 1.89, jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 247, proteini: 9,    ugljikohidrati: 44,   masti: 3.5  }, naAkciji: false, slika: '🍞', opis: 'Rezani integralni tost' },
      { id: 'konzum-12', naziv: 'Maslac od kikirikija',         kategorija: 'Suho & Konzerve',    cijena: 3.99, cijenaStara: 5.29,  jedinica: 'pak', kolicina: '400 g',   makrosi: { kalorije: 588, proteini: 25,   ugljikohidrati: 20,   masti: 50   }, naAkciji: true,  slika: '🥜', opis: 'Glatki maslac od kikirikija, bez dodanog šećera' },
      { id: 'konzum-13', naziv: 'Paprika crvena',               kategorija: 'Voće & Povrće',      cijena: 1.29, jedinica: 'kom', kolicina: '~200 g',  makrosi: { kalorije: 31,  proteini: 1,    ugljikohidrati: 6,    masti: 0.3  }, naAkciji: false, slika: '🌶️', opis: 'Svježa crvena paprika' },
      { id: 'konzum-14', naziv: 'Kokosovo mlijeko',             kategorija: 'Suho & Konzerve',    cijena: 1.99, jedinica: 'kom', kolicina: '400 ml',  makrosi: { kalorije: 179, proteini: 1.8,  ugljikohidrati: 2.7,  masti: 18   }, naAkciji: false, slika: '🥥', opis: 'Organsko kokosovo mlijeko' },
      { id: 'konzum-15', naziv: 'Suncokretove sjemenke',        kategorija: 'Suho & Konzerve',    cijena: 1.49, jedinica: 'pak', kolicina: '200 g',   makrosi: { kalorije: 584, proteini: 21,   ugljikohidrati: 20,   masti: 51   }, naAkciji: false, slika: '🌻', opis: 'Pečene i soljene suncokretove sjemenke' },
    ],
  },

  {
    id: 'spar', naziv: 'Spar', boja: '#00833f', bojaPozadine: '#1a1a1a', emoji: '🟢',
    katalogu: 'https://www.spar.hr/letci-i-katalozi',
    zadnjiRefresh: '2026-03-19', ukupnoNaAkciji: 87, katalogVrijediDo: '2026-03-25',
    proizvodi: [
      { id: 'spar-1',  naziv: 'Svinjski kotlet',               kategorija: 'Meso & Riba',        cijena: 5.49, cijenaStara: 7.49,  jedinica: 'kg',  kolicina: '~500 g',  makrosi: { kalorije: 215, proteini: 22,   ugljikohidrati: 0,    masti: 14   }, naAkciji: true,  slika: '🥩', opis: 'Svježi svinjski kotlet' },
      { id: 'spar-2',  naziv: 'Edamer sir 45%',                kategorija: 'Mliječni proizvodi', cijena: 2.49, cijenaStara: 3.29,  jedinica: 'pak', kolicina: '200 g',   makrosi: { kalorije: 357, proteini: 25,   ugljikohidrati: 1.4,  masti: 28   }, naAkciji: true,  slika: '🧀', opis: 'Rezani edamer sir' },
      { id: 'spar-3',  naziv: 'Špinat zamrznuta',              kategorija: 'Zamrznuto',          cijena: 1.49, cijenaStara: 1.99,  jedinica: 'pak', kolicina: '450 g',   makrosi: { kalorije: 23,  proteini: 2.9,  ugljikohidrati: 3.6,  masti: 0.4  }, naAkciji: true,  slika: '🥬', opis: 'Sjeckani špinat, zamrznut' },
      { id: 'spar-4',  naziv: 'Proteinska šipka čokolada',     kategorija: 'Slatkiši',           cijena: 1.99, cijenaStara: 2.79,  jedinica: 'kom', kolicina: '60 g',    makrosi: { kalorije: 200, proteini: 20,   ugljikohidrati: 22,   masti: 7    }, naAkciji: true,  slika: '🍫', opis: 'Čokoladni proteinski bar' },
      { id: 'spar-5',  naziv: 'Krumpir',                       kategorija: 'Voće & Povrće',      cijena: 0.79, jedinica: 'kg',  kolicina: '1 kg',    makrosi: { kalorije: 77,  proteini: 2,    ugljikohidrati: 17,   masti: 0.1  }, naAkciji: false, slika: '🥔', opis: 'Domaći krumpir' },
      { id: 'spar-6',  naziv: 'Maslac 82%',                    kategorija: 'Mliječni proizvodi', cijena: 2.99, jedinica: 'pak', kolicina: '250 g',   makrosi: { kalorije: 745, proteini: 0.6,  ugljikohidrati: 0.5,  masti: 82   }, naAkciji: false, slika: '🧈', opis: 'Punomasni maslac' },
      { id: 'spar-7',  naziv: 'Losos file svježi',             kategorija: 'Meso & Riba',        cijena: 9.99, cijenaStara: 12.99, jedinica: 'kom', kolicina: '~300 g',  makrosi: { kalorije: 208, proteini: 20,   ugljikohidrati: 0,    masti: 13   }, naAkciji: true,  slika: '🐟', opis: 'Svježi norveški losos' },
      { id: 'spar-8',  naziv: 'Rajčice na grani',              kategorija: 'Voće & Povrće',      cijena: 2.49, cijenaStara: 3.29,  jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 18,  proteini: 0.9,  ugljikohidrati: 3.9,  masti: 0.2  }, naAkciji: true,  slika: '🍅', opis: 'Rajčice na grani, Hrvatska' },
      { id: 'spar-9',  naziv: 'Pileće prsa s kosti',           kategorija: 'Meso & Riba',        cijena: 4.99, jedinica: 'kg',  kolicina: '~600 g',  makrosi: { kalorije: 197, proteini: 29,   ugljikohidrati: 0,    masti: 8    }, naAkciji: false, slika: '🍗', opis: 'Svježa pileća prsa s kosti' },
      { id: 'spar-10', naziv: 'Lanene sjemenke',               kategorija: 'Suho & Konzerve',    cijena: 1.69, jedinica: 'pak', kolicina: '250 g',   makrosi: { kalorije: 534, proteini: 18,   ugljikohidrati: 29,   masti: 42   }, naAkciji: false, slika: '🌱', opis: 'Zlatne lanene sjemenke' },
      { id: 'spar-11', naziv: 'Jaja M',                        kategorija: 'Hladnjak',           cijena: 2.49, cijenaStara: 3.19,  jedinica: 'pak', kolicina: '10 kom',  makrosi: { kalorije: 155, proteini: 13,   ugljikohidrati: 1.1,  masti: 11   }, naAkciji: true,  slika: '🥚', opis: 'Kaveznog uzgoja, klasa A' },
      { id: 'spar-12', naziv: 'Integralni kruh',               kategorija: 'Kruh & Pekara',      cijena: 1.99, jedinica: 'kom', kolicina: '500 g',   makrosi: { kalorije: 247, proteini: 9,    ugljikohidrati: 44,   masti: 3.5  }, naAkciji: false, slika: '🍞', opis: 'Pečeni integralni kruh' },
      { id: 'spar-13', naziv: 'Grana Padano 100g',             kategorija: 'Delikatesni odjel',  cijena: 2.49, cijenaStara: 3.29,  jedinica: 'pak', kolicina: '100 g',   makrosi: { kalorije: 387, proteini: 33,   ugljikohidrati: 0,    masti: 28   }, naAkciji: true,  slika: '🧀', opis: 'Talijanski tvrdi sir, naribanog' },
    ],
  },

  {
    id: 'tommy', naziv: 'Tommy', boja: '#f7941d', bojaPozadine: '#1a1a1a', emoji: '🟠',
    katalogu: 'https://www.tommy.hr/katalozi',
    zadnjiRefresh: '2026-03-18', ukupnoNaAkciji: 73, katalogVrijediDo: '2026-03-27',
    proizvodi: [
      { id: 'tommy-1', naziv: 'Oslić file svježi',             kategorija: 'Meso & Riba',        cijena: 6.99, cijenaStara: 9.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: { kalorije: 90,  proteini: 18,   ugljikohidrati: 0,    masti: 1.6  }, naAkciji: true,  slika: '🐟', opis: 'Svježi oslić file, bez kosti' },
      { id: 'tommy-2', naziv: 'Rajčica cherry',                kategorija: 'Voće & Povrće',      cijena: 1.99, cijenaStara: 2.69,  jedinica: 'pak', kolicina: '250 g',   makrosi: { kalorije: 18,  proteini: 0.9,  ugljikohidrati: 3.9,  masti: 0.2  }, naAkciji: true,  slika: '🍅', opis: 'Cherry rajčice, slatke' },
      { id: 'tommy-3', naziv: 'Sok od naranče 100%',           kategorija: 'Pića',               cijena: 1.99, cijenaStara: 2.79,  jedinica: 'l',   kolicina: '1 l',     makrosi: { kalorije: 45,  proteini: 0.7,  ugljikohidrati: 10,   masti: 0.2  }, naAkciji: true,  slika: '🍊', opis: 'Sok od naranče bez dodanog šećera' },
      { id: 'tommy-4', naziv: 'Leća crvena',                   kategorija: 'Suho & Konzerve',    cijena: 1.59, jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 353, proteini: 26,   ugljikohidrati: 60,   masti: 1.1  }, naAkciji: false, slika: '🫘', opis: 'Suha crvena leća' },
      { id: 'tommy-5', naziv: 'Crveni grah u konzervi',        kategorija: 'Suho & Konzerve',    cijena: 0.99, jedinica: 'kom', kolicina: '400 g',   makrosi: { kalorije: 127, proteini: 8.7,  ugljikohidrati: 22,   masti: 0.5  }, naAkciji: false, slika: '🫘', opis: 'Kuhani crveni grah u konzervi' },
      { id: 'tommy-6', naziv: 'Dagnje svježe',                 kategorija: 'Meso & Riba',        cijena: 4.49, cijenaStara: 5.99,  jedinica: 'kg',  kolicina: '500 g',   makrosi: { kalorije: 86,  proteini: 12,   ugljikohidrati: 3.7,  masti: 2.2  }, naAkciji: true,  slika: '🐚', opis: 'Svježe jadranke dagnje' },
      { id: 'tommy-7', naziv: 'Smokve svježe',                 kategorija: 'Voće & Povrće',      cijena: 3.29, cijenaStara: 4.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: { kalorije: 74,  proteini: 0.8,  ugljikohidrati: 19,   masti: 0.3  }, naAkciji: true,  slika: '🍑', opis: 'Dalmatinske svježe smokve' },
      { id: 'tommy-8', naziv: 'Maslinovo ulje Dalmacija',      kategorija: 'Suho & Konzerve',    cijena: 9.99, cijenaStara: 13.49, jedinica: 'l',   kolicina: '500 ml',  makrosi: { kalorije: 884, proteini: 0,    ugljikohidrati: 0,    masti: 100  }, naAkciji: true,  slika: '🫒', opis: 'Premium dalmatinsko maslinovo ulje' },
    ],
  },

  {
    id: 'eurospin', naziv: 'Eurospin', boja: '#e30613', bojaPozadine: '#003087', emoji: '🔵',
    katalogu: 'https://www.eurospin.hr/akcija/',
    zadnjiRefresh: '2026-03-18', ukupnoNaAkciji: 62, katalogVrijediDo: '2026-03-24',
    proizvodi: [
      { id: 'eurospin-1', naziv: 'Piletina cijela svježa',     kategorija: 'Meso & Riba',        cijena: 3.99, cijenaStara: 5.49,  jedinica: 'kg',  kolicina: '~1.2 kg', makrosi: { kalorije: 215, proteini: 18,   ugljikohidrati: 0,    masti: 15   }, naAkciji: true,  slika: '🍗', opis: 'Cijela piletina svježa' },
      { id: 'eurospin-2', naziv: 'Ricotta svježa',             kategorija: 'Mliječni proizvodi', cijena: 1.49, cijenaStara: 2.19,  jedinica: 'kom', kolicina: '250 g',   makrosi: { kalorije: 174, proteini: 11,   ugljikohidrati: 3,    masti: 13   }, naAkciji: true,  slika: '🧀', opis: 'Talijanska ricotta' },
      { id: 'eurospin-3', naziv: 'Zamrznuta pizza margherita', kategorija: 'Zamrznuto',          cijena: 2.49, cijenaStara: 3.49,  jedinica: 'kom', kolicina: '320 g',   makrosi: { kalorije: 245, proteini: 10,   ugljikohidrati: 33,   masti: 8    }, naAkciji: true,  slika: '🍕', opis: 'Klasična margherita, tanka' },
      { id: 'eurospin-4', naziv: 'Tjestenina špageti',         kategorija: 'Suho & Konzerve',    cijena: 0.79, jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 353, proteini: 12,   ugljikohidrati: 71,   masti: 1.5  }, naAkciji: false, slika: '🍝', opis: 'Klasični špageti br. 5' },
      { id: 'eurospin-5', naziv: 'Pelati cijeli paradajz',     kategorija: 'Suho & Konzerve',    cijena: 0.89, jedinica: 'kom', kolicina: '400 g',   makrosi: { kalorije: 24,  proteini: 1.2,  ugljikohidrati: 4.5,  masti: 0.2  }, naAkciji: false, slika: '🍅', opis: 'Talijanski pelati bez soli' },
      { id: 'eurospin-6', naziv: 'Salama milano',              kategorija: 'Hladnjak',           cijena: 2.29, cijenaStara: 3.29,  jedinica: 'pak', kolicina: '150 g',   makrosi: { kalorije: 450, proteini: 22,   ugljikohidrati: 1,    masti: 40   }, naAkciji: true,  slika: '🍖', opis: 'Talijanska milano salama' },
      { id: 'eurospin-7', naziv: 'Parmigiano Reggiano',        kategorija: 'Delikatesni odjel',  cijena: 3.99, cijenaStara: 5.49,  jedinica: 'pak', kolicina: '100 g',   makrosi: { kalorije: 431, proteini: 38,   ugljikohidrati: 0,    masti: 29   }, naAkciji: true,  slika: '🧀', opis: 'Naribanog Parmigiano Reggiano' },
      { id: 'eurospin-8', naziv: 'Tjestenina fusilli',         kategorija: 'Suho & Konzerve',    cijena: 0.89, jedinica: 'pak', kolicina: '500 g',   makrosi: { kalorije: 353, proteini: 12,   ugljikohidrati: 71,   masti: 1.5  }, naAkciji: false, slika: '🍝', opis: 'Uvijeni fusilli' },
    ],
  },

  {
    id: 'plodine', naziv: 'Plodine', boja: '#009b3a', bojaPozadine: '#1a1a1a', emoji: '🌿',
    katalogu: 'https://www.plodine.hr',
    zadnjiRefresh: '2026-03-18', ukupnoNaAkciji: 91, katalogVrijediDo: '2026-03-25',
    proizvodi: [
      { id: 'plodine-1', naziv: 'Goveđi odrezak svježi',       kategorija: 'Meso & Riba',        cijena: 9.99, cijenaStara: 13.49, jedinica: 'kg',  kolicina: '~300 g',  makrosi: { kalorije: 271, proteini: 26,   ugljikohidrati: 0,    masti: 17   }, naAkciji: true,  slika: '🥩', opis: 'Hrv. govedina, svježi odrezak' },
      { id: 'plodine-2', naziv: 'Grožđe bijelo',               kategorija: 'Voće & Povrće',      cijena: 2.29, cijenaStara: 3.19,  jedinica: 'kg',  kolicina: '500 g',   makrosi: { kalorije: 69,  proteini: 0.7,  ugljikohidrati: 18,   masti: 0.2  }, naAkciji: true,  slika: '🍇', opis: 'Slatko bijelo grožđe' },
      { id: 'plodine-3', naziv: 'Sardine u ulju',              kategorija: 'Suho & Konzerve',    cijena: 1.39, cijenaStara: 1.89,  jedinica: 'kom', kolicina: '125 g',   makrosi: { kalorije: 208, proteini: 25,   ugljikohidrati: 0,    masti: 11   }, naAkciji: true,  slika: '🐟', opis: 'Mediteranske sardine, maslinovo ulje' },
      { id: 'plodine-4', naziv: 'Prirodni jogurt 3.2%',        kategorija: 'Mliječni proizvodi', cijena: 0.99, jedinica: 'kom', kolicina: '180 g',   makrosi: { kalorije: 61,  proteini: 3.5,  ugljikohidrati: 4.9,  masti: 3.2  }, naAkciji: false, slika: '🥛', opis: 'Čvrsti prirodni jogurt' },
      { id: 'plodine-5', naziv: 'Škampi svježi',               kategorija: 'Meso & Riba',        cijena: 12.99, cijenaStara: 16.99, jedinica: 'kg', kolicina: '500 g',   makrosi: { kalorije: 99,  proteini: 21,   ugljikohidrati: 0,    masti: 0.9  }, naAkciji: true,  slika: '🦐', opis: 'Svježi jadrasnki škampi' },
      { id: 'plodine-6', naziv: 'Mlinci hrv.',                 kategorija: 'Suho & Konzerve',    cijena: 1.29, jedinica: 'pak', kolicina: '400 g',   makrosi: { kalorije: 350, proteini: 11,   ugljikohidrati: 72,   masti: 2    }, naAkciji: false, slika: '🍽️', opis: 'Domaći mlinci' },
      { id: 'plodine-7', naziv: 'Rakija lozovača',             kategorija: 'Pića',               cijena: 8.99, cijenaStara: 11.99, jedinica: 'l',   kolicina: '700 ml',  makrosi: { kalorije: 231, proteini: 0,    ugljikohidrati: 0,    masti: 0    }, naAkciji: true,  slika: '🥃', opis: 'Domaća lozovača 40%' },
    ],
  },

  {
    id: 'studenac', naziv: 'Studenac', boja: '#0066cc', bojaPozadine: '#1a1a1a', emoji: '💙',
    katalogu: 'https://www.studenac.hr/katalozi',
    zadnjiRefresh: '2026-03-17', ukupnoNaAkciji: 54, katalogVrijediDo: '2026-03-30',
    proizvodi: [
      { id: 'studenac-1', naziv: 'Pileći file dimljeni',       kategorija: 'Hladnjak',           cijena: 2.49, cijenaStara: 3.29,  jedinica: 'pak', kolicina: '150 g',   makrosi: { kalorije: 145, proteini: 22,   ugljikohidrati: 2,    masti: 5    }, naAkciji: true,  slika: '🍗', opis: 'Dimljeni pileći file, narezani' },
      { id: 'studenac-2', naziv: 'Batat slatki krumpir',       kategorija: 'Voće & Povrće',      cijena: 1.99, cijenaStara: 2.69,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: { kalorije: 86,  proteini: 1.6,  ugljikohidrati: 20,   masti: 0.1  }, naAkciji: true,  slika: '🍠', opis: 'Narančasti slatki krumpir' },
      { id: 'studenac-3', naziv: 'Kefir 1.5%',                kategorija: 'Mliječni proizvodi', cijena: 1.19, jedinica: 'l',   kolicina: '1 l',     makrosi: { kalorije: 40,  proteini: 3.3,  ugljikohidrati: 3.9,  masti: 1.5  }, naAkciji: false, slika: '🥛', opis: 'Domaći kefir, hrv. podrijetlo' },
      { id: 'studenac-4', naziv: 'Slanina dimljena',           kategorija: 'Hladnjak',           cijena: 3.49, cijenaStara: 4.69,  jedinica: 'pak', kolicina: '200 g',   makrosi: { kalorije: 541, proteini: 14,   ugljikohidrati: 0,    masti: 53   }, naAkciji: true,  slika: '🥓', opis: 'Dimljena slanina, hrv. podrijetlo' },
      { id: 'studenac-5', naziv: 'Krastavci svježi',           kategorija: 'Voće & Povrće',      cijena: 0.69, jedinica: 'kom', kolicina: '~300 g',  makrosi: { kalorije: 15,  proteini: 0.7,  ugljikohidrati: 3.6,  masti: 0.1  }, naAkciji: false, slika: '🥒', opis: 'Svježi krastavac, domaći' },
      { id: 'studenac-6', naziv: 'Bijeli kruh',                kategorija: 'Kruh & Pekara',      cijena: 0.99, cijenaStara: 1.39,  jedinica: 'kom', kolicina: '500 g',   makrosi: { kalorije: 265, proteini: 8,    ugljikohidrati: 52,   masti: 2    }, naAkciji: true,  slika: '🍞', opis: 'Svježe pečeni bijeli kruh' },
    ],
  },
];

// ─── Helper funkcije ──────────────────────────────────────────────────────────

export function sviProizvodiNaAkciji(): (Proizvod & { trgovinaId: string; trgovinaNaziv: string })[] {
  return TRGOVINE.flatMap(t =>
    t.proizvodi.filter(p => p.naAkciji).map(p => ({ ...p, trgovinaId: t.id, trgovinaNaziv: t.naziv }))
  );
}

// Svi proizvodi iz svih trgovina, akcijski prvi
export function sviProizvodiSortirani(): (Proizvod & { trgovinaId: string; trgovinaNaziv: string; trgovinaEmoji: string })[] {
  return TRGOVINE.flatMap(t =>
    t.proizvodi.map(p => ({ ...p, trgovinaId: t.id, trgovinaNaziv: t.naziv, trgovinaEmoji: t.emoji }))
  ).sort((a, b) => {
    if (a.naAkciji && !b.naAkciji) return -1;
    if (!a.naAkciji && b.naAkciji) return 1;
    return 0;
  });
}

export function ukupanBrojAkcija(): number {
  return TRGOVINE.reduce((sum, t) => sum + t.ukupnoNaAkciji, 0);
}
