# Verificare — 30 octombrie 2026

Mediu: Node.js 24.22.0, Chrome local, macOS.

- `npm test`: **47/47 trecute**. Calculator, warning-uri, scoring, telefon,
  validare, consimțământ, stocare, duplicate, filtre, paginare, CSV, rate limit,
  Origin, sesiuni și date calendaristice inclusiv schimbarea orei în România.
- `npm run typecheck`: trecut.
- `APP_URL=http://localhost:3002 npm run build`: build production trecut.
- `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`: **6/6 trecute**.
  Fluxul complet pe mobil și desktop: landing cu UTM → wizard cu Back/Next →
  rezultat înainte de contact → consimțământ obligatoriu → lead în DB → admin
  protejat → date calculator/UTM → modificare status/note → CSV filtrat → logout.
  API-urile sunt verificate separat pentru acces neautorizat, Origin, validare,
  duplicate, consimțământ, honeypot și limitarea cererilor.
- Capturi QA în `artifacts/`: landing și rezultat pentru mobil/desktop.
- Migrații și seed rulate de două ori într-o DB temporară: fără dublare.
- Seed: toate cele 3 contacte salvate sunt intenționat neapelabile.
- Backup SQLite consistent: deschis separat și verificat cu cele 3 fișe demo.
- Retenție: dry run păstrează datele; `--apply` elimină doar fișa expirată.
- `sh -n docker-entrypoint.sh` și `sh -n deploy/deploy.sh`: trecute.
- `npm run format:check`: verificare Prettier pentru întregul proiect.

## Verificarea producției

Ulterior verificărilor locale, în aceeași zi:

- GitHub Actions: build, teste, typecheck, deploy, health public și curățare trecute.
- Registry DO: o singură imagine latest, confirmată în dashboard și prin logul
  `Cleanup verified: 1 current manifest(s) remain.`
- Direct pe droplet: cloudflared active/enabled, container healthy, homepage local
  și public 200, health principal și www 200.
- Utilizatorul a confirmat un lead creat prin formularul site-ului și vizibil în admin.
- Cele 4 variabile operator/disclosure sunt configurate. Valorile nu sunt documentate.

## Limite și separarea verificărilor

Docker nu este instalat pe Mac; buildul imaginii și rularea Compose au fost
confirmate prin workflow și producție. Cele 6 teste browser sunt verificările
locale anterioare, nu o suită browser rerulată pe DB-ul real. Nu au fost trimise
automat solicitări către furnizori. Testele de stocare folosesc DB-uri temporare.
Analytics este neconfigurat. Nu s-a testat restaurarea DB-ului de producție.
CuStrăini a fost referință; repository-ul său nu a fost modificat de implementare.

Vezi [wiki](docs/wiki/README.md) pentru configurația finală și limitele operaționale.

Verificare suplimentară: puterea PV lipsă blochează pasul 1 chiar dacă următorii
pași nu sunt completați. Progresul salvat incomplet revine la primul pas invalid,
păstrează consumul introdus și permite finalizarea după corectare. Testat pe mobil
și desktop.

## Production-readiness pass — 31 octombrie 2026

- npm ci: trecut, registry public; audit după actualizare: 0 vulnerabilități.
- Next 16.4.3, Zod 4.6.7, dependențe tranzitive compatibile actualizate.
- npm test: 56/56; include validarea config/health, separarea cheilor CF, rollback
  tranzacție, restart în proces nou, migrații repetate și backup consistent.
- npm run typecheck, npm run format, npm run build: trecute.
- Playwright Chrome: 8/8, mobil/desktop, HTTPS local cu certificat temporar; DB temporară.
  GA ID sintetic și stub de script, fără telemetrie trimisă unui cont real.
- Include căutare admin fără q în URL, CSV, logout și consent analytics.
- Teste arhivare și backup zilnic cu upload reușit/eșuat, fără credentials/provider real.
- Regulile gitignore acoperă toate căile cerute; .env.example este permis.

Aceste verificări sunt locale; noua versiune nu a fost publicată. Nu s-a schimbat
ENV de producție, nu s-a instalat cron, Access sau storage extern. Docker nu este
instalat local: candidate preflight/Compose trebuie verificate la următorul deploy.
React 18 rămâne păstrat; Next 16 avertizează că suportul va fi eliminat în Next 17.

## Ștergere lead din admin — 2 noiembrie 2026

- 57/57 teste unitare/integrate trecute; verifică ștergerea leadului și istoricului,
  păstrarea duplicatelor și eliminarea referinței către înregistrarea ștearsă.
- TypeScript și build production trecute.
- 8/8 teste Playwright Chrome, mobil și desktop: anulare fără ștergere, confirmare,
  revenire la listă, excludere din CSV, 404 la ștergere repetată, refuz fără sesiune
  admin sau cu Origin absent/străin. Numai baze temporare, fără ștergeri în producție.
- README și wiki operațiuni actualizate. Copiile de backup și exporturile vechi
  sunt în afara ștergerii manuale din aplicație.

## Confirmare curățare registry — 2 noiembrie 2026

- 20/20 teste dedicate curățării trecute, inclusiv listă lentă care depășește
  vechea limită, timeout persistent și parametri de retry invalizi.
- bash -n deploy/cleanup-registry.sh, TypeScript și git diff --check trecute.
- Timeout implicit extins la 18 citiri cu pauze de 10 secunde; verificarea finală
  rămâne read-only și păstrează failure dacă lista nu converge.
- README și wiki actualizate. Modificarea nu a fost încă verificată printr-o
  execuție reală DOCR; logul primit arată deploy/health reușite înainte de timeout.

## Navigație și huburi publice — 2 decembrie 2026

- `git diff --check`: trecut. Verificarea Prettier pentru componentele, paginile și
  testul E2E nou adăugate: trecută. Verificarea completă Prettier a raportat
  diferențe de formatare în 101 fișiere; nu a fost aplicată formatarea globală.
- Dependențele au fost instalate într-o copie temporară izolată, fără `.env`, baze de
  date sau artefacte. `npm run typecheck`: trecut.
- `APP_URL=http://localhost:3002 npm run build`: trecut; compilare, TypeScript și
  generarea paginilor au terminat cu succes.
- `npm test`: 50/60 teste trecute. Cele 10 eșecuri țin de facilități Linux indisponibile
  în Windows-ul folosit la verificare: creare symlink, `jq`/`flock` pentru scripturile
  shell de backup și cleanup. Testele acestea nu au fost modificate.
- Playwright Chrome: 10/10 teste E2E trecute pe mobil și desktop, cu DB temporară.
  Include fluxul existent calculator → lead → admin și noul test de meniu, CTA,
  submeniu, linkuri de header/footer, pagină activă și overflow mobil. PATH-ul copiei
  temporare a inclus OpenSSL-ul deja instalat cu Git for Windows pentru HTTPS local.
- Manifestul de rute produs de compilare include toate paginile publice noi și
  păstrate. Verificarea statică a destinațiilor din meniu, footer și huburi a găsit
  rute pentru toate linkurile. `git diff --check` și verificarea formatării țintite
  au trecut.
- Serverul local existent pe portul 3002 a răspuns HTTP 500; nu a fost repornit.
  Build-ul și testele browser au folosit copia temporară izolată.

## Avertisment scroll Next.js — 2 decembrie 2026

- CSS-ul setează `scroll-behavior: smooth`; rădăcina HTML a fost actualizată cu
  `data-scroll-behavior="smooth"`, conform opțiunii Next.js 16 pentru tranzițiile
  de rută. Modificarea elimină avertismentul de dezvoltare fără să dezactiveze
  derularea smooth pentru navigarea din pagină.
- Typecheck-ul și build-ul au trecut în copia temporară izolată. Testul de
  navigație în Next.js dev a trecut pe mobil și desktop; avertismentul de scroll
  nu a mai apărut în log.

## Hub Ghiduri — 2 decembrie 2026

- `/ghiduri` include cinci categorii, ilustrații SVG locale, un empty state pentru
  articole și legături către calculatoarele existente și verificarea ofertelor.
  Categoriile duc la secțiuni de pe pagină; nu au fost create rute goale.
- `npm run typecheck` și `APP_URL=http://localhost:3002 npm run build`: trecute
  în copia temporară izolată cu Node 24; `/ghiduri` este generată static. Next 16
  afișează avertismentul existent pentru React 18.
- Playwright Chrome: 12/12 teste trecute, mobil și desktop. Verifică imaginile
  încărcate, linkurile către rutele existente, overflow-ul și absența erorilor în
  consolă, împreună cu fluxurile E2E existente.
- `git diff --check` și formatarea Prettier țintită: trecute. Docker Desktop nu
  avea daemonul pornit; imaginea Docker nu a fost construită. Pornirea standalone
  și livrarea asset-urilor publice au fost verificate prin suita E2E.

## Template articole Ghiduri — 2 decembrie 2026

- Articolele folosesc module TypeScript cu blocuri tipizate; registrul public rămâne
  gol. Nu au fost adăugate articole, dependențe, tabele DB sau modificări în package
  manifests.
- `npm run typecheck`, testele unitare dedicate (5/5) și build-ul cu registrul gol:
  trecute în copia temporară izolată cu Node 24. Build-ul generează `/ghiduri/[slug]`
  numai pentru articolele declarate în registru.
- Playwright Chrome cu registrul gol: 12 teste trecute, 2 teste ale template-ului
  sărite deoarece fixture-ul nu este publicat.
- Pentru randarea template-ului, două fixture-uri temporare au fost înregistrate numai
  în copia izolată. Build-ul lor a trecut, iar testul articolului a trecut 2/2 pe mobil
  și desktop; verifică metadata, canonical, Open Graph, JSON-LD, cuprinsul, blocurile,
  imaginile, tabelul responsive și linkurile.
- `git diff --check` și Prettier țintit: trecute. Modificările locale din `next-env.d.ts`
  au rămas neatinse.
