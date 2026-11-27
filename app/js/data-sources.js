// NusaStats — the publication behind every figure on the site.
// BPS is Statistics Indonesia (Badan Pusat Statistik). Release numbers and
// dates are given so any number on the site can be traced to its table.

export const SOURCES = [
  {
    id: 'growth-2025',
    title: 'Indonesia’s Economic Growth in 2025',
    publisher: 'BPS — Statistics Indonesia',
    release: 'Official Statistics News No. 18/02/Th. XXIX, 5 February 2026',
    usedFor: 'GDP at current prices 2015–2025, real growth, GDP per capita, GDP by industry (2025 shares), GDP by expenditure 2025 (household consumption 53.88% of GDP, +4.98%; fixed investment 28.77%, +5.09%; exports of goods & services +7.03%), quarterly growth',
  },
  {
    id: 'poverty-mar-2025',
    title: 'Indonesia Poverty Profile in March 2025',
    publisher: 'BPS — Statistics Indonesia',
    release: 'Official Statistics News No. 63/07/Th. XXVIII, 25 July 2025',
    usedFor: 'Poverty rate March 2014–2025 (Tables 1–2), poverty by province March 2025 (Table 8), poverty line IDR 609,160, extreme poverty 0.85%',
  },
  {
    id: 'poverty-2026',
    title: 'Poverty releases for September 2025 and March 2026',
    publisher: 'BPS — Statistics Indonesia',
    release: 'Official Statistics News, 5 February 2026 and 5 August 2026',
    usedFor: 'Poverty 8.25% (Sep 2025) and 8.07% / 22.93 million (Mar 2026); urban 6.34%, rural 10.67% in March 2026',
  },
  {
    id: 'hdi',
    title: 'Human Development Index (IPM)',
    publisher: 'BPS — Statistics Indonesia',
    release: 'Official Statistics News No. 104/11/Th. XXVIII, 5 November 2025; 2026 release, 5 November 2026',
    usedFor: 'HDI 2020–2026, life expectancy 74.47 years, expected schooling 13.30 years, mean schooling 9.07 years, adjusted expenditure IDR 12.802 million; HDI by province 2025 (Table 2) — Jakarta 85.05, Yogyakarta 82.48, Riau Islands 80.53 at the top, Highland Papua 54.91 at the foot; three provinces “very high”, one “low”',
  },
  {
    id: 'sakernas',
    title: 'Labour Force Situation in Indonesia, February 2025',
    publisher: 'BPS — Statistics Indonesia (Sakernas)',
    release: 'Press release, 5 May 2025; August 2025 round, 5 November 2025',
    usedFor: 'Open unemployment (TPT) February series, 4.76% in Feb 2025, labour force 153.05 million, employed 145.77 million, informal share 59.40%, youth unemployment 16.2%',
  },
  {
    id: 'supas',
    title: 'Intercensal Population Survey (SUPAS) 2025 and mid-year population projections',
    publisher: 'BPS — Statistics Indonesia',
    release: 'SUPAS 2025 results, published 2025–2026',
    usedFor: 'Population by province 2025 (284,667,253 counted), mid-year population 284.44 million, growth 1.08%, fertility 2.13, age 60+ share 11.97%, Java share 55.65%',
  },
  {
    id: 'grdp-provinces',
    title: 'Gross Regional Domestic Product of Provinces in Indonesia by Industry 2021–2025',
    publisher: 'BPS — Statistics Indonesia',
    release: 'Publication No. 07100.26001, 13 April 2026, Table 3',
    usedFor: 'GRDP per capita at current market prices by province, 2024 (preliminary) and 2025 (very preliminary)',
  },
  {
    id: 'trade-2025',
    title: 'Indonesia’s Exports and Imports, December 2025',
    publisher: 'BPS — Statistics Indonesia',
    release: 'Press release, 2 February 2026',
    usedFor: 'Exports US$282.91 billion (+6.15%), imports US$241.86 billion (+2.83%), trade surplus US$41.05 billion in 2025; largest surpluses with the United States, India and the Philippines; exports by sector 2025 — manufacturing 80.27% of exports, mining & other 12.67%, oil & gas 4.62%, agriculture 2.43%; non-oil exports US$269.84 billion (+7.66%), oil & gas exports US$13.07 billion (−17.69%)',
  },
  {
    id: 'cpi-2025',
    title: 'Consumer Price Index, December 2025',
    publisher: 'BPS — Statistics Indonesia, via Bank Indonesia release, 5 January 2026',
    release: 'Monthly CPI releases through October 2026',
    usedFor: 'December inflation series; Dec 2025 headline 2.92%, core 2.38%, volatile food 6.21%, administered prices 1.93%; December 2025 by group — food, beverages & tobacco +4.58% year on year, contributing 1.33 of the 2.92 points, gold jewellery the year’s largest single contributing commodity; October 2026 inflation 3.2% year on year',
  },
  {
    id: 'sakernas-aug-2025',
    title: 'Indonesia’s Employment Situation, August 2025',
    publisher: 'BPS — Statistics Indonesia (Sakernas)',
    release: 'Official Statistics News No. 103/11/Th. XXVIII, 5 November 2025; BPS Labour Market Indicators, August 2025',
    usedFor: 'Labour force 154.00 million, participation 70.59% (men 84.40%, women 56.63%), open unemployment 4.85% (7.46 million), average employee wage IDR 3.33 million a month (+1.94%), formal work 42.20% / informal 57.80%, youth (15–24) unemployment 16.89%, part-time work 24.77%; employment by sector — agriculture 28.15%, trade & vehicle repair 18.73%, manufacturing 13.86%',
  },
];

export const METHOD_NOTES = [
  'GDP and GRDP per capita are output divided by residents. They are not household income: a mine or a head office raises a province’s figure without paying every resident that amount.',
  'BPS labels provincial GRDP per capita for 2024 preliminary and for 2025 very preliminary; both can be revised in later releases.',
  'Population appears twice on purpose: the mid-year projection (284.44 million for 2025) is the denominator of national per-capita figures, while SUPAS 2025 is a survey count (284.67 million) and the source of the provincial table.',
  'Poverty is measured against the BPS national poverty line — IDR 609,160 per person per month in March 2025 — not the World Bank’s international lines, which give different rates.',
  'Inflation figures labelled “December” are December-over-December rates; the annual average for 2025 was 1.9%.',
  'GDP by expenditure is shown at current prices. Its exports aggregate covers goods and services; the trade table covers merchandise only, so the two export figures differ by design.',
  '“All other sectors” in the August 2025 employment chart is a residual — 100 minus the three sector shares BPS published — and is labelled derived wherever it appears.',
  'Shares are republished as BPS rounds them; a set of shares can therefore sum to 99.99 or 100.01 rather than exactly 100.',
];
