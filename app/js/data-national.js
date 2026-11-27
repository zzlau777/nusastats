// NusaStats — national time series and headline indicators for Indonesia.
// Every figure is a published BPS (Statistics Indonesia) number; the release
// behind each block is named in SOURCES (js/data-sources.js) and on the
// site's Sources page. Series are annual unless the label says otherwise.

export const YEARS_2015_2025 = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// GDP at current market prices, trillion IDR. BPS national accounts;
// 2025: IDR 23,821.1 trillion (OSN 18/02/Th. XXIX, 5 Feb 2026).
export const GDP_NOMINAL_IDR_TN = [11526.3, 12401.7, 13589.8, 14838.7, 15832.6, 15443.4, 16976.7, 19588.5, 20892.3, 22139.0, 23821.1];

// Real GDP growth, percent year on year. 2025: 5.11% (2024: 5.03%).
export const GDP_GROWTH_PCT = [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03, 5.11];

// GDP per capita at current prices, million IDR (2019–2025).
export const GDP_PER_CAPITA_YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const GDP_PER_CAPITA_IDR_M = [59.1, 56.9, 62.2, 71.0, 75.0, 78.6, 83.7];

// Consumer price inflation, December year on year, percent.
// 2025: 2.92% (core 2.38%, volatile food 6.21%, administered prices 1.93%).
export const INFLATION_DEC_PCT = [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57, 2.92];

// Poverty rate, March of each year, percent of population (SUSENAS).
// March 2025: 8.47% — 23.85 million people; poverty line IDR 609,160/month.
export const POVERTY_MARCH_PCT = [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03, 8.47];

// Open unemployment rate (TPT), February Sakernas, percent of labour force.
// February 2025: 4.76% — 7.28 million unemployed of a 153.05 million
// labour force; August 2025: 4.85% (7.46 million).
export const UNEMPLOYMENT_FEB_PCT = [5.81, 5.50, 5.33, 5.13, 5.01, 4.99, 6.26, 5.83, 5.45, 4.82, 4.76];

// Mid-year population, million people (BPS projections; 2020 is the
// September 2020 census count of 270.20 million).
export const POPULATION_MIDYEAR_M = [255.5, 258.7, 261.9, 265.0, 268.1, 270.2, 272.7, 275.8, 278.7, 281.6, 284.4];

// Human Development Index (IPM, BPS method), 2020–2026. 2025: 75.90 with
// life expectancy 74.47 years, expected schooling 13.30 years, mean
// schooling 9.07 years, adjusted expenditure IDR 12.802 million a year.
export const HDI_YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
export const HDI_INDEX = [72.81, 73.16, 73.77, 74.39, 75.02, 75.90, 76.59];

// Merchandise trade balance, billion USD (2019–2025). 2025: exports
// US$282.91 billion (+6.15%), imports US$241.86 billion (+2.83%).
export const TRADE_YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const TRADE_BALANCE_USD_BN = [-3.6, 21.6, 35.3, 54.5, 36.9, 31.3, 41.1];
export const EXPORTS_2025_USD_BN = 282.91;
export const IMPORTS_2025_USD_BN = 241.86;

// GDP by industry, full-year 2025 shares at current prices, percent.
// Top five are the BPS release figures; the residual is 100 minus the six
// charted sectors (transport is published as about 6%).
export const GDP_SECTORS_2025 = [
  { name: 'Manufacturing', share: 19.07, growth: 5.30 },
  { name: 'Wholesale & retail trade', share: 13.17, growth: 5.49 },
  { name: 'Agriculture, forestry & fishing', share: 13.10, growth: null },
  { name: 'Construction', share: 9.83, growth: null },
  { name: 'Mining & quarrying', share: 8.75, growth: -0.66 },
  { name: 'Transportation & storage', share: 6.0, growth: 8.87 },
  { name: 'All other sectors (11)', share: 30.08, growth: null },
];

// GDP by expenditure, full-year 2025, current prices: share of GDP and
// real growth. BPS OSN No. 18/02/Th. XXIX (5 Feb 2026). Household
// consumption was the largest source of growth (2.62 of the 5.11 points);
// exports of goods and services were the fastest-growing component.
export const GDP_EXPENDITURE_2025 = [
  { name: 'Household consumption', share: 53.88, growth: 4.98 },
  { name: 'Gross fixed capital formation', share: 28.77, growth: 5.09 },
  { name: 'Government consumption', share: null, growth: 4.55 },
  { name: 'Exports of goods & services', share: null, growth: 7.03 },
];

// What Indonesia sells to the world: merchandise exports by sector,
// full-year 2025, percent of total exports (US$282.91 billion).
// BPS trade release, 2 Feb 2026. Non-oil exports were US$269.84 billion
// (+7.66%); oil & gas exports US$13.07 billion (−17.69%).
export const EXPORT_STRUCTURE_2025 = [
  { name: 'Manufacturing', share: 80.27 },
  { name: 'Mining & other', share: 12.67 },
  { name: 'Oil & gas', share: 4.62 },
  { name: 'Agriculture', share: 2.43 },
];
export const EXPORTS_NON_OIL_2025_USD_BN = 269.84;
export const EXPORTS_OIL_GAS_2025_USD_BN = 13.07;

// Anatomy of December 2025 inflation (year on year, percent). BPS CPI
// release (Berita Resmi Statistik, 5 Jan 2026): the food, beverages &
// tobacco group rose 4.58% and contributed 1.33 of the 2.92 headline
// points — the largest group contribution; gold jewellery was the
// single largest contributing commodity of 2025.
export const CPI_ANATOMY_DEC_2025 = [
  { name: 'Volatile food component', value: 6.21 },
  { name: 'Food, beverages & tobacco group', value: 4.58 },
  { name: 'Headline CPI', value: 2.92 },
  { name: 'Core component', value: 2.38 },
  { name: 'Administered prices component', value: 1.93 },
];

// The labour market in August 2025 — Sakernas, BPS Official Statistics
// News No. 103/11/Th. XXVIII (5 Nov 2025). Employment by sector is from
// the companion BPS Labour Market Indicators publication, August 2025;
// "all other sectors" is the residual of the three published shares.
export const LABOUR_AUG_2025 = {
  labourForceM: 154.00,
  employedM: 146.54,
  participationPct: 70.59,
  participationMenPct: 84.40,
  participationWomenPct: 56.63,
  unemploymentPct: 4.85,
  unemployedM: 7.46,
  averageWageIdrM: 3.33,
  wageGrowthPct: 1.94,
  formalSharePct: 42.20,
  informalSharePct: 57.80,
  youthUnemploymentPct: 16.89,
  partTimeSharePct: 24.77,
  sectors: [
    { name: 'Agriculture, forestry & fishing', share: 28.15 },
    { name: 'Wholesale & retail trade, vehicle repair', share: 18.73 },
    { name: 'Manufacturing', share: 13.86 },
    { name: 'All other sectors (residual)', share: 39.26 },
  ],
};

// Headline indicators for the Overview KPI rail. `series` feeds the
// sparkline; `note` is the dated context printed under the value.
export const HEADLINES = [
  { id: 'population', label: 'Population', value: '284.4 M', sub: 'mid-2025 · 4th largest in the world', series: POPULATION_MIDYEAR_M, years: YEARS_2015_2025, note: 'SUPAS 2025 counted 284.67 million residents' },
  { id: 'gdp', label: 'GDP (current prices)', value: 'IDR 23,821 tn', sub: '2025 · ≈ US$1.43 trillion', series: GDP_NOMINAL_IDR_TN, years: YEARS_2015_2025, note: 'GDP per capita IDR 83.7 M (US$5,083)' },
  { id: 'growth', label: 'Economic growth', value: '+5.11%', sub: '2025, year on year', series: GDP_GROWTH_PCT, years: YEARS_2015_2025, note: 'Q4 2025 grew 5.39% y/y; Q1 2026 5.61%' },
  { id: 'inflation', label: 'Inflation', value: '3.2%', sub: 'October 2026, year on year', series: INFLATION_DEC_PCT, years: YEARS_2015_2025, note: 'Sparkline: December rate; Dec 2025 was 2.92%' },
  { id: 'poverty', label: 'Poverty rate', value: '8.07%', sub: 'March 2026 · 22.93 million people', series: POVERTY_MARCH_PCT, years: YEARS_2015_2025, note: 'Sparkline: March rate; Mar 2025 was 8.47%' },
  { id: 'unemployment', label: 'Unemployment (TPT)', value: '4.76%', sub: 'February 2025 · 7.28 million people', series: UNEMPLOYMENT_FEB_PCT, years: YEARS_2015_2025, note: 'August 2025: 4.85%; informal work 57.80% of jobs' },
  { id: 'hdi', label: 'Human Development Index', value: '76.59', sub: '2026 · high category', series: HDI_INDEX, years: HDI_YEARS, note: 'Life expectancy 74.47 years (2025)' },
  { id: 'trade', label: 'Trade surplus', value: 'US$41.1 bn', sub: '2025 · 68 straight monthly surpluses', series: TRADE_BALANCE_USD_BN, years: TRADE_YEARS, note: 'Exports US$282.9 bn, imports US$241.9 bn' },
];
