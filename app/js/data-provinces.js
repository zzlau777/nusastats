// NusaStats — province dataset for all 38 Indonesian provinces.
//
// Four BPS (Statistics Indonesia) series joined on the province:
//   pop2025    — residents counted by the 2025 Intercensal Population Survey
//                (SUPAS 2025), persons.
//   grdpPc2025 — GRDP per capita at current market prices, 2025 (very
//                preliminary), million IDR per person per year; grdpPc2024 is
//                the preliminary 2024 figure from the same table.
//                Source: BPS, "Gross Regional Domestic Product of Provinces in
//                Indonesia by Industry 2021–2025", pub. 07100.26001, Table 3.
//   poverty    — share of residents below the national poverty line,
//                March 2025, percent. Source: BPS Official Statistics News
//                No. 63/07/Th. XXVIII (25 July 2025), Table 8 (SUSENAS).
// GRDP per capita is economic output per resident, not household income:
// mining and headquarters provinces score high on small populations.

export const PROVINCE_FIELDS = {
  pop2025: 'Population, SUPAS 2025 (persons)',
  grdpPc2025: 'GRDP per capita 2025 (million IDR)',
  poverty: 'Poverty rate, March 2025 (%)',
  hdi2025: 'Human Development Index 2025',
};

export const PROVINCES = [
  { id: 'aceh', name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', pop2025: 5631760, grdpPc2025: 45.770, grdpPc2024: 43.782, poverty: 12.33 },
  { id: 'sumut', name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop2025: 15801821, grdpPc2025: 78.310, grdpPc2024: 73.575, poverty: 7.36 },
  { id: 'sumbar', name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', pop2025: 5920701, grdpPc2025: 59.549, grdpPc2024: 57.083, poverty: 5.35 },
  { id: 'riau', name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', pop2025: 6817892, grdpPc2025: 176.385, grdpPc2024: 165.350, poverty: 6.16 },
  { id: 'jambi', name: 'Jambi', capital: 'Jambi City', island: 'Sumatra', pop2025: 3772062, grdpPc2025: 92.786, grdpPc2024: 86.775, poverty: 7.19 },
  { id: 'sumsel', name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', pop2025: 8935870, grdpPc2025: 80.663, grdpPc2024: 75.132, poverty: 10.15 },
  { id: 'bengkulu', name: 'Bengkulu', capital: 'Bengkulu City', island: 'Sumatra', pop2025: 2140142, grdpPc2025: 52.305, grdpPc2024: 49.233, poverty: 12.08 },
  { id: 'lampung', name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', pop2025: 9531282, grdpPc2025: 55.009, grdpPc2024: 51.387, poverty: 10.00 },
  { id: 'babel', name: 'Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatra', pop2025: 1552391, grdpPc2025: 75.323, grdpPc2024: 70.193, poverty: 5.00 },
  { id: 'kepri', name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', pop2025: 2215913, grdpPc2025: 172.459, grdpPc2024: 161.424, poverty: 4.44 },
  { id: 'jakarta', name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop2025: 10724334, grdpPc2025: 367.687, grdpPc2024: 344.383, poverty: 4.28 },
  { id: 'jabar', name: 'West Java', capital: 'Bandung', island: 'Java', pop2025: 50942801, grdpPc2025: 59.865, grdpPc2024: 56.082, poverty: 7.02 },
  { id: 'jateng', name: 'Central Java', capital: 'Semarang', island: 'Java', pop2025: 38261423, grdpPc2025: 50.824, grdpPc2024: 47.970, poverty: 9.48 },
  { id: 'yogyakarta', name: 'Yogyakarta', capital: 'Yogyakarta City', island: 'Java', pop2025: 3783309, grdpPc2025: 55.039, grdpPc2024: 51.486, poverty: 10.23 },
  { id: 'jatim', name: 'East Java', capital: 'Surabaya', island: 'Java', pop2025: 42111119, grdpPc2025: 80.856, grdpPc2024: 75.770, poverty: 9.50 },
  { id: 'banten', name: 'Banten', capital: 'Serang', island: 'Java', pop2025: 12582516, grdpPc2025: 74.673, grdpPc2024: 70.276, poverty: 5.63 },
  { id: 'bali', name: 'Bali', capital: 'Denpasar', island: 'Bali & Nusa Tenggara', pop2025: 4463510, grdpPc2025: 72.658, grdpPc2024: 67.318, poverty: 3.72 },
  { id: 'ntb', name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Bali & Nusa Tenggara', pop2025: 5738081, grdpPc2025: 33.667, grdpPc2024: 32.282, poverty: 11.78 },
  { id: 'ntt', name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Bali & Nusa Tenggara', pop2025: 5749684, grdpPc2025: 25.837, grdpPc2024: 24.303, poverty: 18.60 },
  { id: 'kalbar', name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', pop2025: 5771745, grdpPc2025: 56.984, grdpPc2024: 52.703, poverty: 6.16 },
  { id: 'kalteng', name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', pop2025: 2847856, grdpPc2025: 84.730, grdpPc2024: 79.320, poverty: 5.19 },
  { id: 'kalsel', name: 'South Kalimantan', capital: 'Banjarbaru', island: 'Kalimantan', pop2025: 4327375, grdpPc2025: 70.577, grdpPc2024: 67.122, poverty: 3.84 },
  { id: 'kaltim', name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', pop2025: 4050637, grdpPc2025: 208.331, grdpPc2024: 212.117, poverty: 5.17 },
  { id: 'kaltara', name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', pop2025: 750146, grdpPc2025: 208.210, grdpPc2024: 198.677, poverty: 5.54 },
  { id: 'sulut', name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', pop2025: 2723020, grdpPc2025: 75.235, grdpPc2024: 69.352, poverty: 6.71 },
  { id: 'sulteng', name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', pop2025: 3158895, grdpPc2025: 131.643, grdpPc2024: 120.750, poverty: 10.92 },
  { id: 'sulsel', name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', pop2025: 9571273, grdpPc2025: 78.748, grdpPc2024: 73.573, poverty: 7.60 },
  { id: 'sultra', name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', pop2025: 2840318, grdpPc2025: 72.031, grdpPc2024: 67.840, poverty: 10.54 },
  { id: 'gorontalo', name: 'Gorontalo', capital: 'Gorontalo City', island: 'Sulawesi', pop2025: 1243416, grdpPc2025: 47.477, grdpPc2024: 44.437, poverty: 13.24 },
  { id: 'sulbar', name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', pop2025: 1527159, grdpPc2025: 46.654, grdpPc2024: 42.718, poverty: 10.41 },
  { id: 'maluku', name: 'Maluku', capital: 'Ambon', island: 'Maluku', pop2025: 1972606, grdpPc2025: 33.652, grdpPc2024: 32.199, poverty: 15.38 },
  { id: 'malut', name: 'North Maluku', capital: 'Sofifi', island: 'Maluku', pop2025: 1375306, grdpPc2025: 97.262, grdpPc2024: 71.517, poverty: 5.81 },
  { id: 'pabar', name: 'West Papua', capital: 'Manokwari', island: 'Papua', pop2025: 588374, grdpPc2025: 139.213, grdpPc2024: 131.636, poverty: 20.66 },
  { id: 'pabd', name: 'Southwest Papua', capital: 'Sorong', island: 'Papua', pop2025: 637189, grdpPc2025: 61.624, grdpPc2024: 59.064, poverty: 17.95 },
  { id: 'papua', name: 'Papua', capital: 'Jayapura', island: 'Papua', pop2025: 1074761, grdpPc2025: 84.305, grdpPc2024: 81.009, poverty: 19.16 },
  { id: 'pasel', name: 'South Papua', capital: 'Merauke', island: 'Papua', pop2025: 550308, grdpPc2025: 64.928, grdpPc2024: 61.622, poverty: 19.71 },
  { id: 'pateng', name: 'Central Papua', capital: 'Nabire', island: 'Papua', pop2025: 1493906, grdpPc2025: 107.566, grdpPc2024: 118.774, poverty: 28.90 },
  { id: 'papeg', name: 'Highland Papua', capital: 'Wamena', island: 'Papua', pop2025: 1486352, grdpPc2025: 19.111, grdpPc2024: 18.105, poverty: 30.03 },
];

// Human Development Index (IPM) by province, 2025. Source: BPS Official
// Statistics News No. 104/11/Th. XXVIII (5 Nov 2025), Table 2. Three
// provinces rate "very high" (Jakarta, Yogyakarta, Riau Islands); only
// Highland Papua is still "low". Joined onto each province below.
export const HDI_2025 = {
  aceh: 76.23, sumut: 76.47, sumbar: 77.27, riau: 76.31, jambi: 75.13,
  sumsel: 74.76, bengkulu: 75.68, lampung: 73.98, babel: 75.26, kepri: 80.53,
  jakarta: 85.05, jabar: 75.90, jateng: 74.77, yogyakarta: 82.48, jatim: 76.13,
  banten: 77.25, bali: 79.37, ntb: 73.97, ntt: 69.89, kalbar: 72.09,
  kalteng: 74.86, kalsel: 76.10, kaltim: 79.39, kaltara: 74.04, sulut: 76.32,
  sulteng: 72.82, sulsel: 75.92, sultra: 74.25, gorontalo: 72.62, sulbar: 71.16,
  maluku: 74.09, malut: 72.52, pabar: 68.48, pabd: 70.55, papua: 74.69,
  pasel: 69.54, pateng: 60.64, papeg: 54.91,
};
for (const p of PROVINCES) p.hdi2025 = HDI_2025[p.id];

export const ISLANDS = ['All islands', 'Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku', 'Papua'];

export const NATIONAL_BENCHMARK = {
  popTotal2025: 284667253, // SUPAS 2025 count summed over the 38 provinces
  grdpPcNational2025: 83.7, // GDP per capita 2025, million IDR (BPS)
  povertyNationalMar2025: 8.47,
  hdiNational2025: 75.90, // BPS IPM 2025
};

export function provinceById(id) {
  return PROVINCES.find((p) => p.id === id) || null;
}

export function rankOf(list, province, key) {
  const sorted = [...list].sort((a, b) => b[key] - a[key]);
  return sorted.findIndex((p) => p.id === province.id) + 1;
}
