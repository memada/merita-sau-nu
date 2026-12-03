# Conținutul Ghiduri

Articolele sunt păstrate ca module TypeScript în `content/guides/articles/` și
sunt înregistrate explicit în `content/guides/index.ts`. Primul articol din registru
este `cat-costa-sistem-fotovoltaic-romania-2026`, în categoria `panouri-fotovoltaice`.

Un modul de articol exportă un obiect `GuideArticle` definit în `types.ts`.
Conținutul este o listă de blocuri tipizate (`heading`, `paragraph`, `list`,
`image`, `table`, `callout`), din care componenta generează cuprinsul și randarea.
Titlurile H2/H3 primesc identificatori automat, iar timpul de citire este estimat
din text la 200 de cuvinte pe minut.

Pentru publicare, redactează și verifică textul și sursele, apoi adaugă modulul în
registru. Pentru prețuri, consemnează URL-ul sursei, data consultării, echipamentele
și lucrările incluse, TVA-ul, montajul și excluderile; separă exemplele atribuite de
estimările generale și nu prezenta un exemplu drept tarif garantat. Revizuiește
materialele când se schimbă prețurile sau regulile citate. Ruta `/ghiduri/[slug]`,
metadata, datele Article/BreadcrumbList și sitemap-ul sunt generate din articolele
înregistrate. Nu adăuga date demo sau surse fictive în registrul public.

Categoria `Panouri fotovoltaice` are pagina publică
`/ghiduri/panouri-fotovoltaice`. Pagina folosește definiția categoriei din
`categories.ts` și afișează numai articolele înregistrate cu același `categoryId`;
articolele neînregistrate nu sunt publicate. Ruta are metadata canonical, link de
navigare din pagina `/ghiduri` și intrare în sitemap. Celelalte categorii nu au încă
pagini dedicate.
