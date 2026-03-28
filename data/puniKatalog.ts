// ─────────────────────────────────────────────────────────────────────────────
// Puni katalog prehrambenih proizvoda po trgovinama
// Sadrži sve uobičajene prehrambene artikle koje te trgovine prodaju
// Akcijski proizvodi su u glavnom katalog.ts — ovdje su SAMO redovni artikli
// ─────────────────────────────────────────────────────────────────────────────

import { Proizvod } from './trgovine';

export interface PuniKatalogStavka extends Proizvod {
  trgovinaId: string;
  trgovinaNaziv: string;
  trgovinaEmoji: string;
}

const mk = (kalorije: number, proteini: number, ugljikohidrati: number, masti: number) =>
  ({ kalorije, proteini, ugljikohidrati, masti });

// ── LIDL ──────────────────────────────────────────────────────────────────────
const LIDL_PUNI: Proizvod[] = [
  // Meso & Riba
  { id: 'lp-1',  naziv: 'Pileći bataci',              kategorija: 'Meso & Riba',        cijena: 2.99,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(215,17,0,15),    naAkciji: false, slika: '🍗', opis: 'Svježi pileći bataci s kožom' },
  { id: 'lp-2',  naziv: 'Pileća krilca',              kategorija: 'Meso & Riba',        cijena: 3.49,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(203,18,0,14),    naAkciji: false, slika: '🍗', opis: 'Svježa pileća krilca' },
  { id: 'lp-3',  naziv: 'Svinjski vrat',              kategorija: 'Meso & Riba',        cijena: 6.99,  jedinica: 'kg',  kolicina: '~500 g',  makrosi: mk(271,17,0,22),    naAkciji: false, slika: '🥩', opis: 'Svježi svinjski vrat bez kosti' },
  { id: 'lp-4',  naziv: 'Mljevena svinjetina',        kategorija: 'Meso & Riba',        cijena: 5.49,  jedinica: 'kg',  kolicina: '500 g',   makrosi: mk(263,16,0,22),    naAkciji: false, slika: '🥩', opis: 'Svježe mljevena svinjetina' },
  { id: 'lp-5',  naziv: 'Miješano mljeveno meso',    kategorija: 'Meso & Riba',        cijena: 5.99,  jedinica: 'kg',  kolicina: '500 g',   makrosi: mk(254,17,0,20),    naAkciji: false, slika: '🥩', opis: 'Mješavina svinjetine i govedine' },
  { id: 'lp-6',  naziv: 'Goveđa juneća plećka',      kategorija: 'Meso & Riba',        cijena: 9.49,  jedinica: 'kg',  kolicina: '~400 g',  makrosi: mk(218,22,0,14),    naAkciji: false, slika: '🥩', opis: 'Svježa goveđa plećka' },
  { id: 'lp-7',  naziv: 'Šnicla od puretine',        kategorija: 'Meso & Riba',        cijena: 8.99,  jedinica: 'kg',  kolicina: '~400 g',  makrosi: mk(157,24,0,6),     naAkciji: false, slika: '🍗', opis: 'Tanke puretine šnicle' },
  { id: 'lp-8',  naziv: 'Skuša svježa',               kategorija: 'Meso & Riba',        cijena: 3.99,  jedinica: 'kg',  kolicina: '~500 g',  makrosi: mk(205,19,0,14),    naAkciji: false, slika: '🐟', opis: 'Svježa atlantska skuša' },
  { id: 'lp-9',  naziv: 'Štuka svježa',               kategorija: 'Meso & Riba',        cijena: 5.99,  jedinica: 'kg',  kolicina: '~400 g',  makrosi: mk(88,18,0,1),      naAkciji: false, slika: '🐟', opis: 'Svježa štuka, domaća' },
  { id: 'lp-10', naziv: 'Dagnje u ljusci',             kategorija: 'Meso & Riba',        cijena: 3.49,  jedinica: 'kg',  kolicina: '500 g',   makrosi: mk(86,12,4,2),      naAkciji: false, slika: '🐚', opis: 'Svježe dagnje' },
  // Mliječni
  { id: 'lp-11', naziv: 'Kiselo vrhnje 20%',           kategorija: 'Mliječni proizvodi', cijena: 0.99,  jedinica: 'kom', kolicina: '200 g',   makrosi: mk(195,3,3,20),     naAkciji: false, slika: '🥛', opis: 'Kiselo vrhnje za kuhanje' },
  { id: 'lp-12', naziv: 'Slatko vrhnje za šlag',      kategorija: 'Mliječni proizvodi', cijena: 1.49,  jedinica: 'kom', kolicina: '200 ml',  makrosi: mk(292,2,3,30),     naAkciji: false, slika: '🥛', opis: 'Slatko vrhnje za tučenje' },
  { id: 'lp-13', naziv: 'Svježi sir (skuta)',          kategorija: 'Mliječni proizvodi', cijena: 1.29,  jedinica: 'kom', kolicina: '250 g',   makrosi: mk(110,14,4,4),     naAkciji: false, slika: '🧀', opis: 'Domaći svježi sir' },
  { id: 'lp-14', naziv: 'Emmental sir',                kategorija: 'Mliječni proizvodi', cijena: 3.99,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(380,27,1,30),    naAkciji: false, slika: '🧀', opis: 'Rezani emmental, 45% m.u.s.' },
  { id: 'lp-15', naziv: 'Čvrsti jogurt prirodni',     kategorija: 'Mliječni proizvodi', cijena: 0.89,  jedinica: 'kom', kolicina: '180 g',   makrosi: mk(61,3,5,3),       naAkciji: false, slika: '🥛', opis: 'Čvrsti bijeli jogurt 3.2%' },
  { id: 'lp-16', naziv: 'Parmezan naribanog',          kategorija: 'Mliječni proizvodi', cijena: 2.49,  jedinica: 'pak', kolicina: '80 g',    makrosi: mk(431,38,0,29),    naAkciji: false, slika: '🧀', opis: 'Naribanog parmezan' },
  { id: 'lp-17', naziv: 'Punomasno mlijeko UHT',      kategorija: 'Mliječni proizvodi', cijena: 1.09,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(66,3,5,4),       naAkciji: false, slika: '🥛', opis: 'UHT punomasno mlijeko 3.5%' },
  { id: 'lp-18', naziv: 'Obrano mlijeko UHT',         kategorija: 'Mliječni proizvodi', cijena: 0.99,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(34,3,5,0),       naAkciji: false, slika: '🥛', opis: 'UHT obrano mlijeko 0.3%' },
  { id: 'lp-19', naziv: 'Biljno mlijeko zob',         kategorija: 'Mliječni proizvodi', cijena: 1.99,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(45,1,6,2),       naAkciji: false, slika: '🥛', opis: 'Zobeno biljno mlijeko' },
  { id: 'lp-20', naziv: 'Biljno mlijeko soja',        kategorija: 'Mliječni proizvodi', cijena: 1.79,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(33,3,0,2),       naAkciji: false, slika: '🥛', opis: 'Sojino biljno mlijeko' },
  // Voće & Povrće
  { id: 'lp-21', naziv: 'Jabuke Gala',                 kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(52,0,14,0),      naAkciji: false, slika: '🍎', opis: 'Svježe jabuke Gala' },
  { id: 'lp-22', naziv: 'Kruške Viljamovka',          kategorija: 'Voće & Povrće',      cijena: 1.89,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(57,0,15,0),      naAkciji: false, slika: '🍐', opis: 'Svježe kruške' },
  { id: 'lp-23', naziv: 'Lubenica',                    kategorija: 'Voće & Povrće',      cijena: 0.59,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(30,1,8,0),       naAkciji: false, slika: '🍉', opis: 'Svježa lubenica' },
  { id: 'lp-24', naziv: 'Dinja',                       kategorija: 'Voće & Povrće',      cijena: 0.99,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(34,1,8,0),       naAkciji: false, slika: '🍈', opis: 'Svježa mirisna dinja' },
  { id: 'lp-25', naziv: 'Mandarine',                   kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(53,1,13,0),      naAkciji: false, slika: '🍊', opis: 'Svježe mandarine' },
  { id: 'lp-26', naziv: 'Limuni',                      kategorija: 'Voće & Povrće',      cijena: 1.29,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(29,1,9,0),       naAkciji: false, slika: '🍋', opis: 'Svježi limuni' },
  { id: 'lp-27', naziv: 'Šljive',                      kategorija: 'Voće & Povrće',      cijena: 1.99,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(46,1,11,0),      naAkciji: false, slika: '🫐', opis: 'Svježe šljive' },
  { id: 'lp-28', naziv: 'Borůvky (borovnica)',        kategorija: 'Voće & Povrće',      cijena: 2.99,  jedinica: 'pak', kolicina: '125 g',   makrosi: mk(57,1,14,0),      naAkciji: false, slika: '🫐', opis: 'Svježe borovnice' },
  { id: 'lp-29', naziv: 'Paprika zelena',              kategorija: 'Voće & Povrće',      cijena: 1.09,  jedinica: 'kom', kolicina: '~200 g',  makrosi: mk(20,1,5,0),       naAkciji: false, slika: '🫑', opis: 'Svježa zelena paprika' },
  { id: 'lp-30', naziv: 'Luk crveni',                  kategorija: 'Voće & Povrće',      cijena: 0.89,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(40,1,9,0),       naAkciji: false, slika: '🧅', opis: 'Domaći crveni luk' },
  { id: 'lp-31', naziv: 'Luk bijeli',                  kategorija: 'Voće & Povrće',      cijena: 0.79,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(40,1,9,0),       naAkciji: false, slika: '🧅', opis: 'Domaći bijeli luk' },
  { id: 'lp-32', naziv: 'Češnjak',                     kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'pak', kolicina: '3 kom',   makrosi: mk(149,6,33,1),     naAkciji: false, slika: '🧄', opis: 'Svježi češnjak' },
  { id: 'lp-33', naziv: 'Tikvica zelena',              kategorija: 'Voće & Povrće',      cijena: 1.29,  jedinica: 'kom', kolicina: '~400 g',  makrosi: mk(17,1,4,0),       naAkciji: false, slika: '🥒', opis: 'Svježa zelena tikvica' },
  { id: 'lp-34', naziv: 'Patlidžan',                   kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'kom', kolicina: '~400 g',  makrosi: mk(25,1,6,0),       naAkciji: false, slika: '🍆', opis: 'Svježi patlidžan' },
  { id: 'lp-35', naziv: 'Kupus bijeli',                kategorija: 'Voće & Povrće',      cijena: 0.69,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(25,1,6,0),       naAkciji: false, slika: '🥬', opis: 'Svježi bijeli kupus' },
  { id: 'lp-36', naziv: 'Kelj',                        kategorija: 'Voće & Povrće',      cijena: 1.29,  jedinica: 'kom', kolicina: '~500 g',  makrosi: mk(49,4,9,1),       naAkciji: false, slika: '🥬', opis: 'Svježi zeleni kelj' },
  { id: 'lp-37', naziv: 'Celer korijen',               kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'kom', kolicina: '~500 g',  makrosi: mk(42,1,10,0),      naAkciji: false, slika: '🥬', opis: 'Svježi celer korijen' },
  { id: 'lp-38', naziv: 'Peršin svježi',               kategorija: 'Voće & Povrće',      cijena: 0.49,  jedinica: 'snop', kolicina: '1 snop', makrosi: mk(36,3,6,1),       naAkciji: false, slika: '🌿', opis: 'Svježi peršin' },
  // Kruh & Pekara
  { id: 'lp-39', naziv: 'Bijeli kruh okrugli',         kategorija: 'Kruh & Pekara',      cijena: 0.89,  jedinica: 'kom', kolicina: '400 g',   makrosi: mk(265,8,52,2),     naAkciji: false, slika: '🍞', opis: 'Svježe pečen bijeli kruh' },
  { id: 'lp-40', naziv: 'Kifle',                       kategorija: 'Kruh & Pekara',      cijena: 0.19,  jedinica: 'kom', kolicina: '1 kom',   makrosi: mk(274,8,52,4),     naAkciji: false, slika: '🥐', opis: 'Svježa kipla' },
  { id: 'lp-41', naziv: 'Bagel sezam',                 kategorija: 'Kruh & Pekara',      cijena: 0.59,  jedinica: 'kom', kolicina: '1 kom',   makrosi: mk(257,10,47,3),    naAkciji: false, slika: '🥯', opis: 'Bagel sa sezamom' },
  { id: 'lp-42', naziv: 'Brašno pšenično T-550',      kategorija: 'Kruh & Pekara',      cijena: 0.99,  jedinica: 'pak', kolicina: '1 kg',    makrosi: mk(364,10,76,1),    naAkciji: false, slika: '🌾', opis: 'Bijelo pšenično brašno' },
  { id: 'lp-43', naziv: 'Brašno integralno',           kategorija: 'Kruh & Pekara',      cijena: 1.29,  jedinica: 'pak', kolicina: '1 kg',    makrosi: mk(340,13,72,2),    naAkciji: false, slika: '🌾', opis: 'Integralno pšenično brašno' },
  // Suho & Konzerve
  { id: 'lp-44', naziv: 'Tjestenina penne',            kategorija: 'Suho & Konzerve',    cijena: 0.99,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(353,12,71,2),    naAkciji: false, slika: '🍝', opis: 'Klasična penne tjestenina' },
  { id: 'lp-45', naziv: 'Tjestenina tagliatelle',      kategorija: 'Suho & Konzerve',    cijena: 1.19,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(349,12,70,1),    naAkciji: false, slika: '🍝', opis: 'Tagliatelle iz jaja' },
  { id: 'lp-46', naziv: 'Kus-kus',                     kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(376,13,78,1),    naAkciji: false, slika: '🍚', opis: 'Instant kus-kus' },
  { id: 'lp-47', naziv: 'Bulgur',                      kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(342,12,76,1),    naAkciji: false, slika: '🌾', opis: 'Pšenični bulgur' },
  { id: 'lp-48', naziv: 'Proso',                       kategorija: 'Suho & Konzerve',    cijena: 1.39,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(378,11,73,4),    naAkciji: false, slika: '🌾', opis: 'Proso za kuhanje' },
  { id: 'lp-49', naziv: 'Slanutak suhi',               kategorija: 'Suho & Konzerve',    cijena: 1.29,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(364,19,61,6),    naAkciji: false, slika: '🫘', opis: 'Suhi slanutak' },
  { id: 'lp-50', naziv: 'Leća zelena suha',            kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(352,25,60,1),    naAkciji: false, slika: '🫘', opis: 'Zelena suha leća' },
  { id: 'lp-51', naziv: 'Konzerva grah bijeli',        kategorija: 'Suho & Konzerve',    cijena: 0.89,  jedinica: 'kom', kolicina: '400 g',   makrosi: mk(127,8,24,1),     naAkciji: false, slika: '🫘', opis: 'Kuhani bijeli grah iz konzerve' },
  { id: 'lp-52', naziv: 'Konzerva slanutak',           kategorija: 'Suho & Konzerve',    cijena: 0.99,  jedinica: 'kom', kolicina: '400 g',   makrosi: mk(164,9,27,3),     naAkciji: false, slika: '🫘', opis: 'Kuhani slanutak iz konzerve' },
  { id: 'lp-53', naziv: 'Kokice za mikrovalu',         kategorija: 'Suho & Konzerve',    cijena: 0.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(375,8,74,5),     naAkciji: false, slika: '🍿', opis: 'Kokice s maslacem' },
  { id: 'lp-54', naziv: 'Orasi',                       kategorija: 'Suho & Konzerve',    cijena: 4.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(654,15,14,65),   naAkciji: false, slika: '🌰', opis: 'Ljušteni orasi' },
  { id: 'lp-55', naziv: 'Lješnjaci',                   kategorija: 'Suho & Konzerve',    cijena: 3.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(628,15,17,61),   naAkciji: false, slika: '🌰', opis: 'Pečeni lješnjaci' },
  { id: 'lp-56', naziv: 'Grožđice',                    kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(299,3,79,0),     naAkciji: false, slika: '🍇', opis: 'Sušene grožđice bez koštica' },
  { id: 'lp-57', naziv: 'Med cvjetni',                 kategorija: 'Suho & Konzerve',    cijena: 3.99,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(304,0,82,0),     naAkciji: false, slika: '🍯', opis: 'Domaći cvjetni med' },
  { id: 'lp-58', naziv: 'Džem jagoda',                 kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(250,1,62,0),     naAkciji: false, slika: '🍓', opis: 'Džem od jagoda 50% voća' },
  { id: 'lp-59', naziv: 'Ketchup',                     kategorija: 'Suho & Konzerve',    cijena: 1.29,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(112,2,26,1),     naAkciji: false, slika: '🍅', opis: 'Klasični ketchup' },
  { id: 'lp-60', naziv: 'Senf',                        kategorija: 'Suho & Konzerve',    cijena: 0.89,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(67,4,5,4),       naAkciji: false, slika: '🫙', opis: 'Klasični žuti senf' },
  { id: 'lp-61', naziv: 'Soja umak',                   kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'pak', kolicina: '150 ml',  makrosi: mk(53,8,5,0),       naAkciji: false, slika: '🫙', opis: 'Tamni soja umak' },
  { id: 'lp-62', naziv: 'Jabučni ocat',                kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '500 ml',  makrosi: mk(22,0,1,0),       naAkciji: false, slika: '🍎', opis: 'Jabučni ocat s majkom' },
  // Pića
  { id: 'lp-63', naziv: 'Voda mineralna gazirana',     kategorija: 'Pića',               cijena: 0.49,  jedinica: 'l',   kolicina: '1.5 l',   makrosi: mk(0,0,0,0),        naAkciji: false, slika: '💧', opis: 'Gazirana mineralna voda' },
  { id: 'lp-64', naziv: 'Voda mineralna negazirana',   kategorija: 'Pića',               cijena: 0.39,  jedinica: 'l',   kolicina: '1.5 l',   makrosi: mk(0,0,0,0),        naAkciji: false, slika: '💧', opis: 'Negazirana mineralna voda' },
  { id: 'lp-65', naziv: 'Sok od jabuke 100%',         kategorija: 'Pića',               cijena: 1.29,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(46,0,11,0),      naAkciji: false, slika: '🍎', opis: '100% jabučni sok' },
  { id: 'lp-66', naziv: 'Sok od grožđa 100%',        kategorija: 'Pića',               cijena: 1.49,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(60,1,14,0),      naAkciji: false, slika: '🍇', opis: '100% sok od grožđa' },
  { id: 'lp-67', naziv: 'Zeleni čaj',                  kategorija: 'Pića',               cijena: 1.99,  jedinica: 'pak', kolicina: '25 vrećica', makrosi: mk(1,0,0,0),     naAkciji: false, slika: '🍵', opis: 'Zeleni čaj vrećice' },
  { id: 'lp-68', naziv: 'Kava mljevena',               kategorija: 'Pića',               cijena: 3.99,  jedinica: 'pak', kolicina: '250 g',   makrosi: mk(0,0,0,0),        naAkciji: false, slika: '☕', opis: 'Mljevena arabica kava' },
  { id: 'lp-69', naziv: 'Nescafé instant kava',        kategorija: 'Pića',               cijena: 3.49,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(0,0,0,0),        naAkciji: false, slika: '☕', opis: 'Instant kava Classic' },
  // Zamrznuto
  { id: 'lp-70', naziv: 'Zamrznute miješane mahunarke', kategorija: 'Zamrznuto',         cijena: 1.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(83,5,15,1),      naAkciji: false, slika: '🫘', opis: 'Mix graška, mrkve i kukuruza' },
  { id: 'lp-71', naziv: 'Zamrznuti grašak',            kategorija: 'Zamrznuto',          cijena: 1.29,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(81,5,14,1),      naAkciji: false, slika: '🟢', opis: 'Zamrznuti mladi grašak' },
  { id: 'lp-72', naziv: 'Zamrznuti kukuruz',           kategorija: 'Zamrznuto',          cijena: 1.19,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(86,3,19,1),      naAkciji: false, slika: '🌽', opis: 'Zamrznuti cijeli kukuruz' },
  { id: 'lp-73', naziv: 'Zamrznuta brokula',           kategorija: 'Zamrznuto',          cijena: 1.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(34,3,7,0),       naAkciji: false, slika: '🥦', opis: 'Zamrznuta brokula cvjetovi' },
  { id: 'lp-74', naziv: 'Zamrznuti losos file',        kategorija: 'Zamrznuto',          cijena: 7.99,  jedinica: 'pak', kolicina: '2×100 g', makrosi: mk(208,20,0,13),    naAkciji: false, slika: '🐟', opis: 'Zamrznuti losos fileti' },
  { id: 'lp-75', naziv: 'Zamrznuta piletina prsa',     kategorija: 'Zamrznuto',          cijena: 5.49,  jedinica: 'pak', kolicina: '600 g',   makrosi: mk(165,31,0,4),     naAkciji: false, slika: '🍗', opis: 'Zamrznuta pileća prsa' },
  { id: 'lp-76', naziv: 'Sladoled vanilija stick',     kategorija: 'Zamrznuto',          cijena: 0.79,  jedinica: 'kom', kolicina: '1 kom',   makrosi: mk(225,3,28,11),    naAkciji: false, slika: '🍦', opis: 'Klasični štap sladoled' },
  // Hladnjak
  { id: 'lp-77', naziv: 'Pureći prut kuhani',          kategorija: 'Hladnjak',           cijena: 2.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(115,22,2,2),     naAkciji: false, slika: '🍗', opis: 'Kuhani pureći prut narezanog' },
  { id: 'lp-78', naziv: 'Šunka kuhana',                kategorija: 'Hladnjak',           cijena: 2.29,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(125,18,2,5),     naAkciji: false, slika: '🍖', opis: 'Kuhana svinjska šunka' },
  { id: 'lp-79', naziv: 'Salama čajna kobasica',       kategorija: 'Hladnjak',           cijena: 1.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(310,14,2,27),    naAkciji: false, slika: '🌭', opis: 'Čajna kobasica u komadu' },
  { id: 'lp-80', naziv: 'Margarin',                    kategorija: 'Hladnjak',           cijena: 1.49,  jedinica: 'pak', kolicina: '250 g',   makrosi: mk(600,0,1,65),     naAkciji: false, slika: '🧈', opis: 'Biljni margarin za mazanje' },
];

// ── KAUFLAND ──────────────────────────────────────────────────────────────────
const KAUFLAND_PUNI: Proizvod[] = [
  { id: 'kp-1',  naziv: 'Pileći file dimljeni',        kategorija: 'Hladnjak',           cijena: 2.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(145,22,2,5),     naAkciji: false, slika: '🍗', opis: 'Dimljeni pileći file narezanog' },
  { id: 'kp-2',  naziv: 'Šunka od puretine',           kategorija: 'Hladnjak',           cijena: 2.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(105,20,2,2),     naAkciji: false, slika: '🍗', opis: 'Niskokaloična pureća šunka' },
  { id: 'kp-3',  naziv: 'Chorizo salama',              kategorija: 'Hladnjak',           cijena: 3.49,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(462,22,1,40),    naAkciji: false, slika: '🌭', opis: 'Španjolska chorizo salama' },
  { id: 'kp-4',  naziv: 'Bresaola',                    kategorija: 'Hladnjak',           cijena: 3.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(152,28,0,5),     naAkciji: false, slika: '🥩', opis: 'Talijanska sušena govedina' },
  { id: 'kp-5',  naziv: 'Mortadela',                   kategorija: 'Hladnjak',           cijena: 2.29,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(311,14,2,28),    naAkciji: false, slika: '🌭', opis: 'Talijanska mortadela' },
  { id: 'kp-6',  naziv: 'Svježe pile butovi',          kategorija: 'Meso & Riba',        cijena: 3.99,  jedinica: 'kg',  kolicina: '~800 g',  makrosi: mk(187,17,0,13),    naAkciji: false, slika: '🍗', opis: 'Svježi pileći butovi' },
  { id: 'kp-7',  naziv: 'Goveđi odresci za gulaš',    kategorija: 'Meso & Riba',        cijena: 8.99,  jedinica: 'kg',  kolicina: '500 g',   makrosi: mk(218,22,0,14),    naAkciji: false, slika: '🥩', opis: 'Goveđi odresci narezani' },
  { id: 'kp-8',  naziv: 'Janjeće meso',                kategorija: 'Meso & Riba',        cijena: 12.99, jedinica: 'kg',  kolicina: '~400 g',  makrosi: mk(258,25,0,17),    naAkciji: false, slika: '🥩', opis: 'Svježe janjeće meso' },
  { id: 'kp-9',  naziv: 'Inćuni u ulju',               kategorija: 'Suho & Konzerve',    cijena: 2.49,  jedinica: 'pak', kolicina: '60 g',    makrosi: mk(210,29,0,10),    naAkciji: false, slika: '🐟', opis: 'Soljeni inćuni u maslinovom ulju' },
  { id: 'kp-10', naziv: 'Škampi zamrznuti',            kategorija: 'Zamrznuto',          cijena: 9.99,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(99,21,0,1),      naAkciji: false, slika: '🦐', opis: 'Zamrznuti oguljeni škampi' },
  { id: 'kp-11', naziv: 'Losos smoke pack',            kategorija: 'Hladnjak',           cijena: 5.99,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(172,18,0,10),    naAkciji: false, slika: '🐟', opis: 'Dimljeni losos u vakuumu' },
  { id: 'kp-12', naziv: 'Crvena leća u konzervi',      kategorija: 'Suho & Konzerve',    cijena: 1.09,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(116,9,20,0),     naAkciji: false, slika: '🫘', opis: 'Kuhana crvena leća' },
  { id: 'kp-13', naziv: 'Kokosovo ulje',               kategorija: 'Suho & Konzerve',    cijena: 3.99,  jedinica: 'pak', kolicina: '400 ml',  makrosi: mk(862,0,0,100),    naAkciji: false, slika: '🥥', opis: 'Extra djevičansko kokosovo ulje' },
  { id: 'kp-14', naziv: 'Suncokretovo ulje',           kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(900,0,0,100),    naAkciji: false, slika: '🌻', opis: 'Rafinirano suncokretovo ulje' },
  { id: 'kp-15', naziv: 'Repičino ulje',               kategorija: 'Suho & Konzerve',    cijena: 1.79,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(900,0,0,100),    naAkciji: false, slika: '🫒', opis: 'Rafinirano repičino ulje' },
  { id: 'kp-16', naziv: 'Šećer bijeli',                kategorija: 'Suho & Konzerve',    cijena: 1.09,  jedinica: 'pak', kolicina: '1 kg',    makrosi: mk(400,0,100,0),    naAkciji: false, slika: '🍚', opis: 'Kristal šećer' },
  { id: 'kp-17', naziv: 'Šećer smeđi',                kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(380,0,98,0),     naAkciji: false, slika: '🍚', opis: 'Smeđi muscovado šećer' },
  { id: 'kp-18', naziv: 'Kuhinjska sol',               kategorija: 'Suho & Konzerve',    cijena: 0.49,  jedinica: 'pak', kolicina: '1 kg',    makrosi: mk(0,0,0,0),        naAkciji: false, slika: '🧂', opis: 'Morska kuhinjska sol' },
  { id: 'kp-19', naziv: 'Sol himalajska roza',        kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(0,0,0,0),        naAkciji: false, slika: '🧂', opis: 'Ružičasta himalajska sol' },
  { id: 'kp-20', naziv: 'Crni papar mljeveni',        kategorija: 'Suho & Konzerve',    cijena: 1.29,  jedinica: 'pak', kolicina: '50 g',    makrosi: mk(251,10,49,3),    naAkciji: false, slika: '🫙', opis: 'Mljeveni crni papar' },
  { id: 'kp-21', naziv: 'Crvena paprika mljevena',    kategorija: 'Suho & Konzerve',    cijena: 1.19,  jedinica: 'pak', kolicina: '50 g',    makrosi: mk(282,14,34,13),   naAkciji: false, slika: '🫙', opis: 'Slatka mljevena paprika' },
  { id: 'kp-22', naziv: 'Kurkuma',                     kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '30 g',    makrosi: mk(354,8,65,10),    naAkciji: false, slika: '🫙', opis: 'Mljevena kurkuma' },
  { id: 'kp-23', naziv: 'Cimet mljeveni',              kategorija: 'Suho & Konzerve',    cijena: 1.29,  jedinica: 'pak', kolicina: '30 g',    makrosi: mk(247,4,81,1),     naAkciji: false, slika: '🫙', opis: 'Mljeveni cimet' },
  { id: 'kp-24', naziv: 'Rajčica konzerva',            kategorija: 'Suho & Konzerve',    cijena: 0.79,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(24,1,5,0),       naAkciji: false, slika: '🍅', opis: 'Sjeckana rajčica u konzervi' },
  { id: 'kp-25', naziv: 'Pasirani paradajz (passata)', kategorija: 'Suho & Konzerve',   cijena: 0.99,  jedinica: 'pak', kolicina: '500 ml',  makrosi: mk(27,2,5,0),       naAkciji: false, slika: '🍅', opis: 'Passata od rajčice' },
  { id: 'kp-26', naziv: 'Kruh toast bijeli',           kategorija: 'Kruh & Pekara',      cijena: 1.29,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(265,8,51,3),     naAkciji: false, slika: '🍞', opis: 'Bijeli toast kruh' },
  { id: 'kp-27', naziv: 'Kruh bez glutena',            kategorija: 'Kruh & Pekara',      cijena: 2.99,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(237,3,49,3),     naAkciji: false, slika: '🍞', opis: 'Bezglutenski kruh' },
  { id: 'kp-28', naziv: 'Koktel krafne',               kategorija: 'Kruh & Pekara',      cijena: 1.29,  jedinica: 'pak', kolicina: '4 kom',   makrosi: mk(386,6,47,20),    naAkciji: false, slika: '🍩', opis: 'Małe krafne s marmeladom' },
  { id: 'kp-29', naziv: 'Majoneza classic',            kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(680,1,3,74),     naAkciji: false, slika: '🫙', opis: 'Klasična majoneza' },
  { id: 'kp-30', naziv: 'Hummus',                      kategorija: 'Hladnjak',           cijena: 2.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(166,8,14,10),    naAkciji: false, slika: '🫘', opis: 'Kremasti hummus od slanutka' },
  { id: 'kp-31', naziv: 'Tahinni pasta',               kategorija: 'Suho & Konzerve',    cijena: 3.49,  jedinica: 'pak', kolicina: '250 g',   makrosi: mk(595,17,21,54),   naAkciji: false, slika: '🫙', opis: 'Pasta od sezama' },
  { id: 'kp-32', naziv: 'Pesto rosso',                 kategorija: 'Suho & Konzerve',    cijena: 2.99,  jedinica: 'pak', kolicina: '190 g',   makrosi: mk(318,7,11,30),    naAkciji: false, slika: '🫙', opis: 'Crveni pesto s sušenim rajčicama' },
  { id: 'kp-33', naziv: 'Pesto genovese',              kategorija: 'Suho & Konzerve',    cijena: 2.99,  jedinica: 'pak', kolicina: '190 g',   makrosi: mk(360,5,6,37),     naAkciji: false, slika: '🫙', opis: 'Zeleni pesto s bosiljkom' },
  { id: 'kp-34', naziv: 'Jabuka fuji',                 kategorija: 'Voće & Povrće',      cijena: 1.79,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(52,0,14,0),      naAkciji: false, slika: '🍎', opis: 'Svježe jabuke Fuji' },
  { id: 'kp-35', naziv: 'Breskve',                     kategorija: 'Voće & Povrće',      cijena: 2.49,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(39,1,10,0),      naAkciji: false, slika: '🍑', opis: 'Svježe breskve' },
  { id: 'kp-36', naziv: 'Nektarine',                   kategorija: 'Voće & Povrće',      cijena: 2.29,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(44,1,11,0),      naAkciji: false, slika: '🍑', opis: 'Svježe nektarine' },
  { id: 'kp-37', naziv: 'Ananas',                      kategorija: 'Voće & Povrće',      cijena: 1.99,  jedinica: 'kom', kolicina: '~1 kg',   makrosi: mk(50,1,13,0),      naAkciji: false, slika: '🍍', opis: 'Svježi ananas' },
  { id: 'kp-38', naziv: 'Mango',                       kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'kom', kolicina: '~400 g',  makrosi: mk(60,1,15,0),      naAkciji: false, slika: '🥭', opis: 'Svježi mango Tommy Atkins' },
  { id: 'kp-39', naziv: 'Kivi',                        kategorija: 'Voće & Povrće',      cijena: 1.99,  jedinica: 'pak', kolicina: '4 kom',   makrosi: mk(61,1,15,1),      naAkciji: false, slika: '🥝', opis: 'Svježi kivi Hayward' },
  { id: 'kp-40', naziv: 'Šampinjoni',                  kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(22,3,3,0),       naAkciji: false, slika: '🍄', opis: 'Svježi bijeli šampinjoni' },
  { id: 'kp-41', naziv: 'Portobello gljive',           kategorija: 'Voće & Povrće',      cijena: 2.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(29,3,5,0),       naAkciji: false, slika: '🍄', opis: 'Krupne portobello gljive' },
  { id: 'kp-42', naziv: 'Poriluk',                     kategorija: 'Voće & Povrće',      cijena: 0.99,  jedinica: 'kom', kolicina: '~300 g',  makrosi: mk(61,2,14,0),      naAkciji: false, slika: '🌿', opis: 'Svježi poriluk' },
  { id: 'kp-43', naziv: 'Komorač',                     kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'kom', kolicina: '~500 g',  makrosi: mk(31,1,7,0),       naAkciji: false, slika: '🌿', opis: 'Svježi komorač' },
  { id: 'kp-44', naziv: 'Salata ledena',               kategorija: 'Voće & Povrće',      cijena: 1.29,  jedinica: 'kom', kolicina: '~300 g',  makrosi: mk(14,1,2,0),       naAkciji: false, slika: '🥬', opis: 'Svježa ledena salata' },
  { id: 'kp-45', naziv: 'Salata rukola',               kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(25,3,4,1),       naAkciji: false, slika: '🥬', opis: 'Svježa rukola' },
  { id: 'kp-46', naziv: 'Svježi maslac light',         kategorija: 'Mliječni proizvodi', cijena: 2.49,  jedinica: 'pak', kolicina: '250 g',   makrosi: mk(400,1,1,43),     naAkciji: false, slika: '🧈', opis: 'Light maslac s manje masti' },
  { id: 'kp-47', naziv: 'Kefir',                       kategorija: 'Mliječni proizvodi', cijena: 1.19,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(40,3,4,2),       naAkciji: false, slika: '🥛', opis: 'Domaći kefir' },
  { id: 'kp-48', naziv: 'Acidophilus mlijeko',         kategorija: 'Mliječni proizvodi', cijena: 1.29,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(42,3,5,2),       naAkciji: false, slika: '🥛', opis: 'Acidophilus probiotičko mlijeko' },
];

// ── KONZUM ─────────────────────────────────────────────────────────────────────
const KONZUM_PUNI: Proizvod[] = [
  { id: 'cop-1',  naziv: 'Piletina Vindija 1 kg',       kategorija: 'Meso & Riba',        cijena: 5.49,  jedinica: 'pak', kolicina: '1 kg',    makrosi: mk(165,31,0,4),     naAkciji: false, slika: '🍗', opis: 'Svježa pileća prsa Vindija' },
  { id: 'cop-2',  naziv: 'Goveđa lungića',              kategorija: 'Meso & Riba',        cijena: 15.99, jedinica: 'kg',  kolicina: '~300 g',  makrosi: mk(272,26,0,18),    naAkciji: false, slika: '🥩', opis: 'Svježa goveđa lungića' },
  { id: 'cop-3',  naziv: 'Panceta svježa',              kategorija: 'Meso & Riba',        cijena: 7.49,  jedinica: 'kg',  kolicina: '~400 g',  makrosi: mk(518,10,0,53),    naAkciji: false, slika: '🥓', opis: 'Svježa svinjska panceta' },
  { id: 'cop-4',  naziv: 'Zubatac svježi',              kategorija: 'Meso & Riba',        cijena: 18.99, jedinica: 'kg',  kolicina: '~300 g',  makrosi: mk(117,20,0,4),     naAkciji: false, slika: '🐟', opis: 'Svježi jadranski zubatac' },
  { id: 'cop-5',  naziv: 'Brancin svježi',              kategorija: 'Meso & Riba',        cijena: 14.99, jedinica: 'kg',  kolicina: '~350 g',  makrosi: mk(97,18,0,3),      naAkciji: false, slika: '🐟', opis: 'Svježi jadranski brancin' },
  { id: 'cop-6',  naziv: 'Orada svježa',                kategorija: 'Meso & Riba',        cijena: 12.99, jedinica: 'kg',  kolicina: '~350 g',  makrosi: mk(96,18,0,2),      naAkciji: false, slika: '🐟', opis: 'Svježa jadranska orada' },
  { id: 'cop-7',  naziv: 'Lignje svježe',               kategorija: 'Meso & Riba',        cijena: 9.99,  jedinica: 'kg',  kolicina: '~400 g',  makrosi: mk(92,16,1,1),      naAkciji: false, slika: '🦑', opis: 'Svježe jadranke lignje' },
  { id: 'cop-8',  naziv: 'Kozice oguljene',             kategorija: 'Meso & Riba',        cijena: 11.99, jedinica: 'pak', kolicina: '200 g',   makrosi: mk(99,21,0,1),      naAkciji: false, slika: '🦐', opis: 'Oguljene i očišćene kozice' },
  { id: 'cop-9',  naziv: 'Skuta Vindija',               kategorija: 'Mliječni proizvodi', cijena: 1.49,  jedinica: 'pak', kolicina: '250 g',   makrosi: mk(110,14,4,4),     naAkciji: false, slika: '🧀', opis: 'Svježa skuta Vindija' },
  { id: 'cop-10', naziv: 'Kiselo mlijeko',              kategorija: 'Mliječni proizvodi', cijena: 0.99,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(42,3,5,2),       naAkciji: false, slika: '🥛', opis: 'Kiselo mlijeko za piće' },
  { id: 'cop-11', naziv: 'Jogurt med-lješnjak',         kategorija: 'Mliječni proizvodi', cijena: 0.89,  jedinica: 'kom', kolicina: '180 g',   makrosi: mk(128,5,18,4),     naAkciji: false, slika: '🥛', opis: 'Jogurt s medom i lješnjacima' },
  { id: 'cop-12', naziv: 'Jogurt protein borovnica',    kategorija: 'Mliječni proizvodi', cijena: 1.29,  jedinica: 'kom', kolicina: '200 g',   makrosi: mk(78,12,5,1),      naAkciji: false, slika: '🥛', opis: 'Proteinski jogurt s borovnicom' },
  { id: 'cop-13', naziv: 'Kremasta skuta dimljena',     kategorija: 'Hladnjak',           cijena: 2.49,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(290,8,2,27),     naAkciji: false, slika: '🧀', opis: 'Kremasti sir za mazanje' },
  { id: 'cop-14', naziv: 'Feta sir',                    kategorija: 'Mliječni proizvodi', cijena: 2.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(264,14,4,22),    naAkciji: false, slika: '🧀', opis: 'Grčki feta sir u salamuri' },
  { id: 'cop-15', naziv: 'Halloumi sir',                kategorija: 'Mliječni proizvodi', cijena: 3.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(321,22,2,25),    naAkciji: false, slika: '🧀', opis: 'Ciparski halloumi za roštilj' },
  { id: 'cop-16', naziv: 'Chevre kozji sir',            kategorija: 'Delikatesni odjel',  cijena: 4.49,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(364,22,2,30),    naAkciji: false, slika: '🧀', opis: 'Svježi kozji sir' },
  { id: 'cop-17', naziv: 'Camembert',                   kategorija: 'Delikatesni odjel',  cijena: 3.49,  jedinica: 'pak', kolicina: '125 g',   makrosi: mk(299,20,1,24),    naAkciji: false, slika: '🧀', opis: 'Francuski camembert' },
  { id: 'cop-18', naziv: 'Brie',                        kategorija: 'Delikatesni odjel',  cijena: 3.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(334,21,0,28),    naAkciji: false, slika: '🧀', opis: 'Kremansti brie' },
  { id: 'cop-19', naziv: 'Roquefort',                   kategorija: 'Delikatesni odjel',  cijena: 4.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(369,22,2,31),    naAkciji: false, slika: '🧀', opis: 'Plavi sir Roquefort' },
  { id: 'cop-20', naziv: 'Tempeh',                      kategorija: 'Hladnjak',           cijena: 3.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(193,19,9,11),    naAkciji: false, slika: '🌱', opis: 'Fermentirana soja tempeh' },
  { id: 'cop-21', naziv: 'Tofu prirodni',               kategorija: 'Hladnjak',           cijena: 2.99,  jedinica: 'pak', kolicina: '300 g',   makrosi: mk(76,8,2,4),       naAkciji: false, slika: '🌱', opis: 'Svježi prirodni tofu' },
  { id: 'cop-22', naziv: 'Edamame zamrznuto',           kategorija: 'Zamrznuto',          cijena: 2.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(122,11,10,5),    naAkciji: false, slika: '🫘', opis: 'Zamrznuta zelena soja' },
  { id: 'cop-23', naziv: 'Amaranth',                    kategorija: 'Suho & Konzerve',    cijena: 3.29,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(371,14,65,7),    naAkciji: false, slika: '🌾', opis: 'Sjemenke amaranth' },
  { id: 'cop-24', naziv: 'Spelt pšenica',               kategorija: 'Suho & Konzerve',    cijena: 2.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(338,15,70,2),    naAkciji: false, slika: '🌾', opis: 'Suha spelt pšenica' },
  { id: 'cop-25', naziv: 'Protein bar višnja',          kategorija: 'Slatkiši',           cijena: 2.29,  jedinica: 'kom', kolicina: '65 g',    makrosi: mk(210,20,22,6),    naAkciji: false, slika: '🍒', opis: 'Proteinska pločica s višnjom' },
  { id: 'cop-26', naziv: 'Granola s voćem',             kategorija: 'Suho & Konzerve',    cijena: 3.49,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(420,8,65,14),    naAkciji: false, slika: '🌾', opis: 'Hrskava granola s sušenim voćem' },
  { id: 'cop-27', naziv: 'Protein müsli',               kategorija: 'Suho & Konzerve',    cijena: 3.99,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(380,18,55,8),    naAkciji: false, slika: '🌾', opis: 'Müsli obogaćen proteinima' },
  { id: 'cop-28', naziv: 'Proteinski shake vanilija',   kategorija: 'Pića',               cijena: 2.49,  jedinica: 'pak', kolicina: '330 ml',  makrosi: mk(150,25,10,3),    naAkciji: false, slika: '🥛', opis: 'Proteinski napitak RTD' },
  { id: 'cop-29', naziv: 'Creatine monohydrat',         kategorija: 'Suho & Konzerve',    cijena: 9.99,  jedinica: 'pak', kolicina: '300 g',   makrosi: mk(0,0,0,0),        naAkciji: false, slika: '💊', opis: 'Kreatin monohidrat prah' },
  { id: 'cop-30', naziv: 'BCAA amino kiseline',         kategorija: 'Suho & Konzerve',    cijena: 14.99, jedinica: 'pak', kolicina: '250 g',   makrosi: mk(0,0,0,0),        naAkciji: false, slika: '💊', opis: 'BCAA 2:1:1 prah' },
  { id: 'cop-31', naziv: 'Multivitamin tableta',        kategorija: 'Suho & Konzerve',    cijena: 6.99,  jedinica: 'pak', kolicina: '30 tab',  makrosi: mk(0,0,0,0),        naAkciji: false, slika: '💊', opis: 'Dnevni multivitamin' },
  { id: 'cop-32', naziv: 'Omega-3 kapsule',             kategorija: 'Suho & Konzerve',    cijena: 8.99,  jedinica: 'pak', kolicina: '60 kap',  makrosi: mk(0,0,0,0),        naAkciji: false, slika: '💊', opis: 'Riblje omega-3 masne kiseline' },
];

// ── SPAR ──────────────────────────────────────────────────────────────────────
const SPAR_PUNI: Proizvod[] = [
  { id: 'sp-1',  naziv: 'Cervelas kobasica',            kategorija: 'Hladnjak',           cijena: 2.29,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(320,14,2,28),    naAkciji: false, slika: '🌭', opis: 'Kuhana svinjska cervelas' },
  { id: 'sp-2',  naziv: 'Pileća salama',                kategorija: 'Hladnjak',           cijena: 2.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(155,18,2,8),     naAkciji: false, slika: '🍗', opis: 'Niskokaloična pileća salama' },
  { id: 'sp-3',  naziv: 'Panceta dimljena',             kategorija: 'Hladnjak',           cijena: 2.99,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(541,14,0,53),    naAkciji: false, slika: '🥓', opis: 'Dimljena panceta narezana' },
  { id: 'sp-4',  naziv: 'Pileći roštilj marinirani',   kategorija: 'Meso & Riba',        cijena: 6.99,  jedinica: 'pak', kolicina: '~500 g',  makrosi: mk(180,22,3,9),     naAkciji: false, slika: '🍗', opis: 'Marinirana pileća bedra za roštilj' },
  { id: 'sp-5',  naziv: 'Juneći burger patty',          kategorija: 'Meso & Riba',        cijena: 5.99,  jedinica: 'pak', kolicina: '2×150 g', makrosi: mk(246,17,0,19),    naAkciji: false, slika: '🍔', opis: 'Juneće pljeskavice za burger' },
  { id: 'sp-6',  naziv: 'Tunjevina u vlastitom soku',  kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '160 g',   makrosi: mk(116,26,0,1),     naAkciji: false, slika: '🐟', opis: 'Tuna u vlastitom soku' },
  { id: 'sp-7',  naziv: 'Pastrva dimljena',             kategorija: 'Hladnjak',           cijena: 4.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(195,21,0,12),    naAkciji: false, slika: '🐟', opis: 'Dimljena pastrva fileti' },
  { id: 'sp-8',  naziv: 'Pohane ribice (fish fingers)', kategorija: 'Zamrznuto',          cijena: 2.99,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(220,12,22,9),    naAkciji: false, slika: '🐟', opis: 'Zamrznute pohane ribice' },
  { id: 'sp-9',  naziv: 'Riža basmati',                 kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'pak', kolicina: '1 kg',    makrosi: mk(348,8,78,1),     naAkciji: false, slika: '🍚', opis: 'Aromatična basmati riža' },
  { id: 'sp-10', naziv: 'Riža sushi',                   kategorija: 'Suho & Konzerve',    cijena: 2.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(356,7,80,1),     naAkciji: false, slika: '🍚', opis: 'Kratko zrno sushi riža' },
  { id: 'sp-11', naziv: 'Tjestenina orzo',              kategorija: 'Suho & Konzerve',    cijena: 1.29,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(353,12,71,2),    naAkciji: false, slika: '🍚', opis: 'Orzo rižasta tjestenina' },
  { id: 'sp-12', naziv: 'Konzerva kukuruz',             kategorija: 'Suho & Konzerve',    cijena: 0.89,  jedinica: 'kom', kolicina: '340 g',   makrosi: mk(86,3,19,1),      naAkciji: false, slika: '🌽', opis: 'Slatki kukuruz u konzervi' },
  { id: 'sp-13', naziv: 'Masline zelene',               kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'pak', kolicina: '300 g',   makrosi: mk(145,1,4,15),     naAkciji: false, slika: '🫒', opis: 'Zelene masline bez koštica' },
  { id: 'sp-14', naziv: 'Masline crne',                 kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'pak', kolicina: '300 g',   makrosi: mk(115,1,6,11),     naAkciji: false, slika: '🫒', opis: 'Crne masline bez koštica' },
  { id: 'sp-15', naziv: 'Kapari',                       kategorija: 'Suho & Konzerve',    cijena: 2.49,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(23,2,5,1),       naAkciji: false, slika: '🫙', opis: 'Kapari u salamuri' },
  { id: 'sp-16', naziv: 'Pistacije pečene',             kategorija: 'Suho & Konzerve',    cijena: 4.99,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(557,20,28,44),   naAkciji: false, slika: '🌰', opis: 'Pečene pistacije s koricom' },
  { id: 'sp-17', naziv: 'Makadamia orah',               kategorija: 'Suho & Konzerve',    cijena: 5.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(718,8,14,76),    naAkciji: false, slika: '🌰', opis: 'Neslani makadamija orah' },
  { id: 'sp-18', naziv: 'Sušene brusnice',              kategorija: 'Suho & Konzerve',    cijena: 2.99,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(325,0,82,0),     naAkciji: false, slika: '🍒', opis: 'Sušene brusnice' },
  { id: 'sp-19', naziv: 'Sušene marelice',              kategorija: 'Suho & Konzerve',    cijena: 2.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(241,3,63,0),     naAkciji: false, slika: '🍑', opis: 'Sušene marelice bez sumpora' },
  { id: 'sp-20', naziv: 'Datulje bez koštica',          kategorija: 'Suho & Konzerve',    cijena: 2.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(282,2,75,0),     naAkciji: false, slika: '🟤', opis: 'Sušene datulje bez koštica' },
  { id: 'sp-21', naziv: 'Maca prah',                    kategorija: 'Suho & Konzerve',    cijena: 4.99,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(325,14,65,4),    naAkciji: false, slika: '🌱', opis: 'Organski maca prah' },
  { id: 'sp-22', naziv: 'Spirulina',                    kategorija: 'Suho & Konzerve',    cijena: 6.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(290,57,24,8),    naAkciji: false, slika: '🌿', opis: 'Spirulina alge prah' },
  { id: 'sp-23', naziv: 'Kelp nori listovi',            kategorija: 'Suho & Konzerve',    cijena: 2.49,  jedinica: 'pak', kolicina: '50 g',    makrosi: mk(35,6,4,0),       naAkciji: false, slika: '🌿', opis: 'Suhi nori listovi za sushi' },
  { id: 'sp-24', naziv: 'Teff brašno',                  kategorija: 'Suho & Konzerve',    cijena: 3.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(367,13,73,2),    naAkciji: false, slika: '🌾', opis: 'Bezglutensko teff brašno' },
  { id: 'sp-25', naziv: 'Kefir zobeni',                 kategorija: 'Mliječni proizvodi', cijena: 2.49,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(47,2,7,2),       naAkciji: false, slika: '🥛', opis: 'Biljni zobeni kefir' },
  { id: 'sp-26', naziv: 'Yaourt grčki 10%',             kategorija: 'Mliječni proizvodi', cijena: 2.49,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(133,6,4,10),     naAkciji: false, slika: '🥛', opis: 'Kremasti grčki jogurt punomasni' },
  { id: 'sp-27', naziv: 'Quark 0.2%',                   kategorija: 'Mliječni proizvodi', cijena: 1.79,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(59,12,4,0),      naAkciji: false, slika: '🧀', opis: 'Posni quark sir' },
];

// ── TOMMY ─────────────────────────────────────────────────────────────────────
const TOMMY_PUNI: Proizvod[] = [
  { id: 'tp-1',  naziv: 'Gregada riba mješavina',      kategorija: 'Meso & Riba',        cijena: 8.99,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(100,18,0,3),     naAkciji: false, slika: '🐟', opis: 'Mješavina ribe za gregadu' },
  { id: 'tp-2',  naziv: 'Srdele svježe',               kategorija: 'Meso & Riba',        cijena: 3.99,  jedinica: 'kg',  kolicina: '500 g',   makrosi: mk(208,25,0,12),    naAkciji: false, slika: '🐟', opis: 'Svježe jadranske srdele' },
  { id: 'tp-3',  naziv: 'Hobotnica svježa',            kategorija: 'Meso & Riba',        cijena: 12.99, jedinica: 'kg',  kolicina: '~1 kg',   makrosi: mk(82,15,0,1),      naAkciji: false, slika: '🐙', opis: 'Svježa jadranska hobotnica' },
  { id: 'tp-4',  naziv: 'Jastog',                      kategorija: 'Delikatesni odjel',  cijena: 29.99, jedinica: 'kom', kolicina: '~500 g',  makrosi: mk(89,19,0,1),      naAkciji: false, slika: '🦞', opis: 'Živi jadranski jastog' },
  { id: 'tp-5',  naziv: 'Bakalar suhi',                kategorija: 'Suho & Konzerve',    cijena: 14.99, jedinica: 'pak', kolicina: '400 g',   makrosi: mk(290,64,0,2),     naAkciji: false, slika: '🐟', opis: 'Sušeni slani bakalar' },
  { id: 'tp-6',  naziv: 'Pršut dalmatinski',           kategorija: 'Delikatesni odjel',  cijena: 5.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(270,30,0,16),    naAkciji: false, slika: '🍖', opis: 'Tanko narezani pršut iz Dalmacije' },
  { id: 'tp-7',  naziv: 'Paška janjetina',             kategorija: 'Meso & Riba',        cijena: 16.99, jedinica: 'kg',  kolicina: '~300 g',  makrosi: mk(294,25,0,21),    naAkciji: false, slika: '🥩', opis: 'Paška janjetina svježa' },
  { id: 'tp-8',  naziv: 'Domaća kobasica za roštilj', kategorija: 'Meso & Riba',        cijena: 5.49,  jedinica: 'pak', kolicina: '~400 g',  makrosi: mk(350,15,2,31),    naAkciji: false, slika: '🌭', opis: 'Domaće svinjske kobasice' },
  { id: 'tp-9',  naziv: 'Slatki krompir batat',        kategorija: 'Voće & Povrće',      cijena: 1.99,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(86,2,20,0),      naAkciji: false, slika: '🍠', opis: 'Narančasti slatki krumpir' },
  { id: 'tp-10', naziv: 'Artičoke svježe',             kategorija: 'Voće & Povrće',      cijena: 2.99,  jedinica: 'kom', kolicina: '1 kom',   makrosi: mk(47,3,11,0),      naAkciji: false, slika: '🌿', opis: 'Svježe artičoke' },
  { id: 'tp-11', naziv: 'Kapula crvena',               kategorija: 'Voće & Povrće',      cijena: 1.29,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(40,1,9,0),       naAkciji: false, slika: '🧅', opis: 'Domaća kapula (crveni luk)' },
  { id: 'tp-12', naziv: 'Raštika dalmatinska',         kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'kom', kolicina: '~500 g',  makrosi: mk(49,4,9,1),       naAkciji: false, slika: '🥬', opis: 'Svježa raštika za prilog' },
  { id: 'tp-13', naziv: 'Blitva svježa',               kategorija: 'Voće & Povrće',      cijena: 1.29,  jedinica: 'snop', kolicina: '~400 g', makrosi: mk(19,2,4,0),       naAkciji: false, slika: '🥬', opis: 'Svježa mediteranska blitva' },
  { id: 'tp-14', naziv: 'Pinjoli',                     kategorija: 'Suho & Konzerve',    cijena: 5.99,  jedinica: 'pak', kolicina: '50 g',    makrosi: mk(673,14,13,68),   naAkciji: false, slika: '🌰', opis: 'Pinjoli za umak' },
  { id: 'tp-15', naziv: 'Crno brašno',                 kategorija: 'Kruh & Pekara',      cijena: 1.49,  jedinica: 'pak', kolicina: '1 kg',    makrosi: mk(340,13,72,2),    naAkciji: false, slika: '🌾', opis: 'Raženo crno brašno' },
  { id: 'tp-16', naziv: 'Rogač prah',                  kategorija: 'Suho & Konzerve',    cijena: 2.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(222,4,49,1),     naAkciji: false, slika: '🌿', opis: 'Domaći prah od rogača' },
  { id: 'tp-17', naziv: 'Šipak sirup',                 kategorija: 'Pića',               cijena: 3.49,  jedinica: 'pak', kolicina: '500 ml',  makrosi: mk(280,0,70,0),     naAkciji: false, slika: '🍹', opis: 'Domaći sirup od šipka' },
  { id: 'tp-18', naziv: 'Prošek',                      kategorija: 'Pića',               cijena: 5.99,  jedinica: 'l',   kolicina: '500 ml',  makrosi: mk(220,0,34,0),     naAkciji: false, slika: '🍷', opis: 'Dalmatinski desertni prošek' },
];

// ── EUROSPIN ──────────────────────────────────────────────────────────────────
const EUROSPIN_PUNI: Proizvod[] = [
  { id: 'ep-1',  naziv: 'Špek talijanski',              kategorija: 'Hladnjak',           cijena: 2.99,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(600,12,0,63),    naAkciji: false, slika: '🥓', opis: 'Talijanski speck narezani' },
  { id: 'ep-2',  naziv: 'Prosciutto crudo',             kategorija: 'Delikatesni odjel',  cijena: 3.49,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(250,27,0,15),    naAkciji: false, slika: '🍖', opis: 'Talijanski prosciutto crudo' },
  { id: 'ep-3',  naziv: 'Provolone sir',                kategorija: 'Mliječni proizvodi', cijena: 2.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(352,26,3,27),    naAkciji: false, slika: '🧀', opis: 'Talijanski provolone dolce' },
  { id: 'ep-4',  naziv: 'Scamorza',                     kategorija: 'Mliječni proizvodi', cijena: 2.49,  jedinica: 'kom', kolicina: '250 g',   makrosi: mk(334,24,3,25),    naAkciji: false, slika: '🧀', opis: 'Talijanski dimljeni scamorza' },
  { id: 'ep-5',  naziv: 'Tiramisu desert',              kategorija: 'Hladnjak',           cijena: 2.99,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(287,6,28,17),    naAkciji: false, slika: '🍮', opis: 'Klasični talijanski tiramisu' },
  { id: 'ep-6',  naziv: 'Cannoli punjeni',              kategorija: 'Slatkiši',           cijena: 2.49,  jedinica: 'pak', kolicina: '4 kom',   makrosi: mk(352,7,38,20),    naAkciji: false, slika: '🧁', opis: 'Puniani sicilijski cannoli' },
  { id: 'ep-7',  naziv: 'Tjestenina rigatoni',          kategorija: 'Suho & Konzerve',    cijena: 0.89,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(353,12,71,2),    naAkciji: false, slika: '🍝', opis: 'Rigatoni rebrasta tjestenina' },
  { id: 'ep-8',  naziv: 'Tjestenina conchiglie',        kategorija: 'Suho & Konzerve',    cijena: 0.89,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(353,12,71,2),    naAkciji: false, slika: '🍝', opis: 'Ljuskice tjestenina' },
  { id: 'ep-9',  naziv: 'Arborio riža za rižoto',      kategorija: 'Suho & Konzerve',    cijena: 1.79,  jedinica: 'pak', kolicina: '1 kg',    makrosi: mk(362,7,79,1),     naAkciji: false, slika: '🍚', opis: 'Kratko zrno arborio riža' },
  { id: 'ep-10', naziv: 'Polenta gruba',                kategorija: 'Suho & Konzerve',    cijena: 1.09,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(362,8,75,2),     naAkciji: false, slika: '🌽', opis: 'Kukuruzna krupica polenta' },
  { id: 'ep-11', naziv: 'Mascarpone',                   kategorija: 'Mliječni proizvodi', cijena: 1.99,  jedinica: 'pak', kolicina: '250 g',   makrosi: mk(430,5,3,45),     naAkciji: false, slika: '🧀', opis: 'Kremasti mascarpone' },
  { id: 'ep-12', naziv: 'Ricotta salata',               kategorija: 'Mliječni proizvodi', cijena: 2.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(185,12,2,15),    naAkciji: false, slika: '🧀', opis: 'Suhi slani ricotta sir' },
  { id: 'ep-13', naziv: 'Biscotti',                     kategorija: 'Slatkiši',           cijena: 1.49,  jedinica: 'pak', kolicina: '200 g',   makrosi: mk(417,9,70,13),    naAkciji: false, slika: '🍪', opis: 'Talijanski dvostruko pečeni keksi' },
  { id: 'ep-14', naziv: 'Panettone mini',               kategorija: 'Slatkiši',           cijena: 1.99,  jedinica: 'kom', kolicina: '100 g',   makrosi: mk(376,7,53,16),    naAkciji: false, slika: '🎂', opis: 'Mini talijanski panettone' },
  { id: 'ep-15', naziv: 'San Pellegrino',               kategorija: 'Pića',               cijena: 0.89,  jedinica: 'l',   kolicina: '750 ml',  makrosi: mk(0,0,0,0),        naAkciji: false, slika: '💧', opis: 'Talijanska gazirana mineralna voda' },
];

// ── PLODINE ────────────────────────────────────────────────────────────────────
const PLODINE_PUNI: Proizvod[] = [
  { id: 'pp-1',  naziv: 'Pileća jetra',                 kategorija: 'Meso & Riba',        cijena: 2.49,  jedinica: 'kg',  kolicina: '~500 g',  makrosi: mk(136,20,1,6),     naAkciji: false, slika: '🍗', opis: 'Svježa pileća jetra' },
  { id: 'pp-2',  naziv: 'Svinjska rebra',               kategorija: 'Meso & Riba',        cijena: 5.99,  jedinica: 'kg',  kolicina: '~800 g',  makrosi: mk(292,18,0,24),    naAkciji: false, slika: '🥩', opis: 'Svježa svinjska rebra za roštilj' },
  { id: 'pp-3',  naziv: 'Janjeće kotlete',              kategorija: 'Meso & Riba',        cijena: 11.99, jedinica: 'kg',  kolicina: '~400 g',  makrosi: mk(252,23,0,17),    naAkciji: false, slika: '🥩', opis: 'Janjeći kotleti na kosti' },
  { id: 'pp-4',  naziv: 'Tuna steak svježa',            kategorija: 'Meso & Riba',        cijena: 14.99, jedinica: 'kg',  kolicina: '~300 g',  makrosi: mk(144,23,0,5),     naAkciji: false, slika: '🐟', opis: 'Svježi tuna odrezak' },
  { id: 'pp-5',  naziv: 'Rak rak',                      kategorija: 'Meso & Riba',        cijena: 9.99,  jedinica: 'pak', kolicina: '~400 g',  makrosi: mk(97,19,0,2),      naAkciji: false, slika: '🦀', opis: 'Svježi morski rak' },
  { id: 'pp-6',  naziv: 'Slavonska kobasica',           kategorija: 'Hladnjak',           cijena: 3.99,  jedinica: 'pak', kolicina: '300 g',   makrosi: mk(380,18,2,33),    naAkciji: false, slika: '🌭', opis: 'Slavonska začinjena kobasica' },
  { id: 'pp-7',  naziv: 'Kulen slavonski',              kategorija: 'Delikatesni odjel',  cijena: 5.99,  jedinica: 'pak', kolicina: '100 g',   makrosi: mk(470,25,0,40),    naAkciji: false, slika: '🌭', opis: 'Začinjena slavonska kobasica' },
  { id: 'pp-8',  naziv: 'Paški sir',                    kategorija: 'Delikatesni odjel',  cijena: 5.99,  jedinica: 'pak', kolicina: '150 g',   makrosi: mk(387,27,2,31),    naAkciji: false, slika: '🧀', opis: 'Zaštićeni paški ovčji sir' },
  { id: 'pp-9',  naziv: 'Lički krumpir',                kategorija: 'Voće & Povrće',      cijena: 0.99,  jedinica: 'kg',  kolicina: '1 kg',    makrosi: mk(77,2,17,0),      naAkciji: false, slika: '🥔', opis: 'Domaći lički krumpir' },
  { id: 'pp-10', naziv: 'Grah žuti',                    kategorija: 'Voće & Povrće',      cijena: 1.49,  jedinica: 'kg',  kolicina: '500 g',   makrosi: mk(31,2,7,0),       naAkciji: false, slika: '🫘', opis: 'Svježi žuti mahuni' },
  { id: 'pp-11', naziv: 'Kukuruz šećerac',              kategorija: 'Voće & Povrće',      cijena: 0.99,  jedinica: 'kom', kolicina: '1 kom',   makrosi: mk(86,3,19,1),      naAkciji: false, slika: '🌽', opis: 'Svježi šećerni kukuruz' },
  { id: 'pp-12', naziv: 'Lubenica mini',                kategorija: 'Voće & Povrće',      cijena: 2.99,  jedinica: 'kom', kolicina: '~2 kg',   makrosi: mk(30,1,8,0),       naAkciji: false, slika: '🍉', opis: 'Mini lubenica bez sjemenki' },
  { id: 'pp-13', naziv: 'Ribizle crvene',               kategorija: 'Voće & Povrće',      cijena: 3.49,  jedinica: 'pak', kolicina: '250 g',   makrosi: mk(56,1,14,0),      naAkciji: false, slika: '🍒', opis: 'Svježe crvene ribizle' },
  { id: 'pp-14', naziv: 'Ocat jabučni domaći',          kategorija: 'Suho & Konzerve',    cijena: 2.49,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(22,0,1,0),       naAkciji: false, slika: '🍎', opis: 'Tradicionalni jabučni ocat' },
  { id: 'pp-15', naziv: 'Džem šljiva domaći',           kategorija: 'Suho & Konzerve',    cijena: 2.99,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(250,1,62,0),     naAkciji: false, slika: '🫐', opis: 'Domaći džem od šljiva' },
];

// ── STUDENAC ──────────────────────────────────────────────────────────────────
const STUDENAC_PUNI: Proizvod[] = [
  { id: 'stp-1',  naziv: 'Svježe mlijeko 1 l',          kategorija: 'Mliječni proizvodi', cijena: 1.09,  jedinica: 'l',   kolicina: '1 l',     makrosi: mk(64,3,5,3),       naAkciji: false, slika: '🥛', opis: 'Pasterizirano svježe mlijeko' },
  { id: 'stp-2',  naziv: 'Kiselo vrhnje 12%',           kategorija: 'Mliječni proizvodi', cijena: 0.79,  jedinica: 'kom', kolicina: '180 g',   makrosi: mk(130,3,4,12),     naAkciji: false, slika: '🥛', opis: 'Kiselo vrhnje za mazanje' },
  { id: 'stp-3',  naziv: 'Maslac domaći',               kategorija: 'Mliječni proizvodi', cijena: 3.49,  jedinica: 'pak', kolicina: '250 g',   makrosi: mk(745,1,1,82),     naAkciji: false, slika: '🧈', opis: 'Domaći punomasni maslac' },
  { id: 'stp-4',  naziv: 'Jaja domaća L',               kategorija: 'Hladnjak',           cijena: 3.49,  jedinica: 'pak', kolicina: '10 kom',  makrosi: mk(155,13,1,11),    naAkciji: false, slika: '🥚', opis: 'Domaća jaja slobodnog uzgoja' },
  { id: 'stp-5',  naziv: 'Svinjska mast',               kategorija: 'Suho & Konzerve',    cijena: 2.99,  jedinica: 'pak', kolicina: '500 g',   makrosi: mk(900,0,0,99),     naAkciji: false, slika: '🫙', opis: 'Topljena svinjska mast' },
  { id: 'stp-6',  naziv: 'Kobasica hrenovka',           kategorija: 'Hladnjak',           cijena: 2.49,  jedinica: 'pak', kolicina: '4 kom',   makrosi: mk(290,12,2,26),    naAkciji: false, slika: '🌭', opis: 'Klasične svinjske hrenovke' },
  { id: 'stp-7',  naziv: 'Pašteta jetrena',             kategorija: 'Hladnjak',           cijena: 0.99,  jedinica: 'kom', kolicina: '100 g',   makrosi: mk(320,15,5,27),    naAkciji: false, slika: '🥫', opis: 'Jetrena pašteta za kruh' },
  { id: 'stp-8',  naziv: 'Konzerva govedina',           kategorija: 'Suho & Konzerve',    cijena: 2.99,  jedinica: 'kom', kolicina: '300 g',   makrosi: mk(185,22,0,10),    naAkciji: false, slika: '🥫', opis: 'Goveđi gulaš iz konzerve' },
  { id: 'stp-9',  naziv: 'Kruh od kukuruza',            kategorija: 'Kruh & Pekara',      cijena: 1.29,  jedinica: 'kom', kolicina: '400 g',   makrosi: mk(265,6,55,3),     naAkciji: false, slika: '🍞', opis: 'Domaći kukuruzni kruh' },
  { id: 'stp-10', naziv: 'Pita burek mesni',            kategorija: 'Hladnjak',           cijena: 1.99,  jedinica: 'kom', kolicina: '~300 g',  makrosi: mk(280,12,28,14),   naAkciji: false, slika: '🥐', opis: 'Burek s mesom' },
  { id: 'stp-11', naziv: 'Pita sa sirom',               kategorija: 'Hladnjak',           cijena: 1.99,  jedinica: 'kom', kolicina: '~300 g',  makrosi: mk(260,10,26,13),   naAkciji: false, slika: '🥐', opis: 'Pita punjena sirom i jajima' },
  { id: 'stp-12', naziv: 'Domaće rezanci',              kategorija: 'Suho & Konzerve',    cijena: 1.99,  jedinica: 'pak', kolicina: '400 g',   makrosi: mk(352,13,71,3),    naAkciji: false, slika: '🍝', opis: 'Suhi domaći rezanci s jajima' },
  { id: 'stp-13', naziv: 'Domaći med lipa',             kategorija: 'Suho & Konzerve',    cijena: 5.99,  jedinica: 'pak', kolicina: '450 g',   makrosi: mk(304,0,82,0),     naAkciji: false, slika: '🍯', opis: 'Domaći med od lipe' },
  { id: 'stp-14', naziv: 'Kompot breskvica',            kategorija: 'Suho & Konzerve',    cijena: 1.49,  jedinica: 'pak', kolicina: '700 g',   makrosi: mk(70,0,18,0),      naAkciji: false, slika: '🍑', opis: 'Kompot od breskvica' },
  { id: 'stp-15', naziv: 'Planinarska voda',            kategorija: 'Pića',               cijena: 0.39,  jedinica: 'l',   kolicina: '2 l',     makrosi: mk(0,0,0,0),        naAkciji: false, slika: '💧', opis: 'Planinska izvorska voda' },
];

// ── Spoji sve u jedan export ───────────────────────────────────────────────────
export const PUNI_KATALOG: PuniKatalogStavka[] = [
  ...LIDL_PUNI.map(p => ({ ...p, trgovinaId: 'lidl',     trgovinaNaziv: 'Lidl',     trgovinaEmoji: '🟡' })),
  ...KAUFLAND_PUNI.map(p => ({ ...p, trgovinaId: 'kaufland', trgovinaNaziv: 'Kaufland', trgovinaEmoji: '🔴' })),
  ...KONZUM_PUNI.map(p => ({ ...p, trgovinaId: 'konzum',  trgovinaNaziv: 'Konzum',  trgovinaEmoji: '🛒' })),
  ...SPAR_PUNI.map(p => ({ ...p, trgovinaId: 'spar',    trgovinaNaziv: 'Spar',    trgovinaEmoji: '🟢' })),
  ...TOMMY_PUNI.map(p => ({ ...p, trgovinaId: 'tommy',   trgovinaNaziv: 'Tommy',   trgovinaEmoji: '🟠' })),
  ...EUROSPIN_PUNI.map(p => ({ ...p, trgovinaId: 'eurospin', trgovinaNaziv: 'Eurospin', trgovinaEmoji: '🔵' })),
  ...PLODINE_PUNI.map(p => ({ ...p, trgovinaId: 'plodine', trgovinaNaziv: 'Plodine', trgovinaEmoji: '🌿' })),
  ...STUDENAC_PUNI.map(p => ({ ...p, trgovinaId: 'studenac', trgovinaNaziv: 'Studenac', trgovinaEmoji: '💙' })),
];

export function puniKatalogPoTrgovini(trgovinaId: string): PuniKatalogStavka[] {
  return PUNI_KATALOG.filter(p => p.trgovinaId === trgovinaId);
}
