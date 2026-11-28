# NusaStats — Indonesia in Numbers

[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zzlau777/nusastats/rank.svg)
![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zzlau777/nusastats/reward.svg)

Entry in the make.fun competition [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

**NusaStats** is a national statistics almanac for **Indonesia**, built entirely from the
publications of **BPS — Statistics Indonesia** (Badan Pusat Statistik). It presents the official
record the way a good yearbook should: a broadsheet front page of headline indicators, then
Economy, Population, Provinces, Topics and Sources sections — every figure carrying its table
number, and a Sources page naming the BPS release behind each one.

## What's inside

- **Overview** — eight headline indicators with sparklines (population 284.4 M, GDP
  IDR 23,821 trillion, growth 5.11%, inflation, poverty, unemployment, HDI 76.59, trade surplus),
  the lead growth story, and the provincial extremes.
- **Economy** — GDP 2015–2025 with a switchable chart (level / growth / per capita), the 2025
  sector structure, GDP by expenditure (households 53.88% of GDP), an anatomy of the
  December 2025 inflation print (food group +4.58%), the five-year run of trade surpluses, and
  the 2025 export mix (manufacturing 80.27% of exports).
- **Population & society** — the SUPAS 2025 count (284,667,253), poverty down to 8.07% by
  March 2026, Sakernas labour data, the HDI path to 76.59, and a full August 2025 labour-market
  panel (participation 70.59%, average wage IDR 3.33 M, informal work 57.80%, jobs by sector).
- **Provinces explorer** — all **38 provinces** on a **tile-grid choropleth map** (one square
  per province at its approximate position, coloured by GRDP per capita, population, poverty
  or **HDI 2025**, clickable into the detail panel), in one searchable, sortable,
  island-filterable table (SUPAS 2025 population, BPS GRDP per capita 2024–2025, SUSENAS
  March 2025 poverty), a per-province detail panel, and a **two-province comparison tool**
  with winner highlighting and paired charts.
- **Topics** — five short briefings: the 2026 price spike, informal work behind low
  unemployment, the east–west output gap, the demographic dividend window, and the trade split.
- **Sources & method** — the ten BPS releases behind the site, with method notes (including
  why GRDP per capita is output per resident, not income).

## Performance shape

The first load is `app/index.html` alone: the shell, its critical styles, the Overview front
page and the boot router are inlined in that one file. Every other section is a module fetched
with `import()` on first visit (counted as "loaded later", not in the first load), with its
styles in `app/css/views.css`. Source stays split by job: `js/data-*.js` hold the BPS figures,
`js/views-*.js` render one section each, `js/charts.js` and `js/format.js` are the shared kit.

## Data provenance

No figure is invented. National series come from BPS Official Statistics News releases
(GDP No. 18/02/Th. XXIX; Poverty Profile No. 63/07/Th. XXVIII; HDI No. 104/11/Th. XXVIII and the
2026 release; Sakernas February 2025; the December 2025 trade release), provincial GRDP per
capita from *GRDP of Provinces by Industry 2021–2025* (publication 07100.26001, Table 3), and
provincial population from SUPAS 2025. The full citation list ships inside the site itself.

## Running it

The site is plain static files — no build step, no network requests at runtime.

```sh
# from the repository root: build the judge's dossier (copies app/ + screenshots/ to the output dir)
MAKEFUN_OUTPUT_DIR=out node main.ts

# or just browse the site: serve app/ with any static file server, e.g.
cd app && python3 -m http.server 8080   # then open http://localhost:8080
```

`main.ts` (Node 22, standard library only) audits the payload before copying — file and byte
caps for `app/`, and for each screenshot the byte cap plus the pixel-dimension rules read from
the PNG/JPEG headers themselves — then writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library, exactly as the scorer recomputes it.

## Screenshots

`shots.json` lists the four staged views in `screenshots/` (deterministic `?shot=` modes in
the boot script in `app/index.html`): the overview front page, the provinces section with its
tile-grid choropleth map, the economy section with its switchable GDP chart, and the
population section at a 390×844 phone size.

## License

MIT — see `LICENSE`. Statistics © BPS-Statistics Indonesia; presentation and code © the author.
