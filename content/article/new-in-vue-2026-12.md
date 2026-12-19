---
file: 'new-in-vue-2026-12'
cat: 'web'
title: 'New in Vue - Prosinec 2026'
dscr: 'Novinky ze světa Vue.js, Nuxt a Vite za prosinec 2026'
tags: ['Vue', 'Nuxt', 'Vite', 'Pinia', 'JavaScript']
date: '2026-12-19'
created: '19.12.2026'
edited: '19.12.2026'
english: 'https://dev.to/aloisseckar/new-in-vue-december-2026-1ldo'
---

[Minulý měsíc](https://dev.to/aloisseckar/new-in-vue-november-2026-4l2m) jsem doufal, že před koncem roku 2026 stihnu připravit ještě jeden newsletter. A co myslíte? **Je tu!** Připravte se - přichází zimní várka aktualizací Vue, Nuxtu, Vite a spol.

::vue-newsletter
::

---

Úžasný Nuxt tým pro nás připravil předčasný vánoční dárek a vydal [alfa verzi **Nuxtu 5**](https://github.com/nuxt/nuxt/releases/tag/v5.0.0-alpha.0). Už řadu měsíců šlo v Nuxtu 4 aktivovat funkce v5 pomocí [nastavení forward compatibility](https://nuxt.com/docs/4.x/getting-started/upgrade#testing-nuxt-5). Od 16. prosince ale konečně máme víceméně stabilní samostatné vydání v5 větve. Jde samozřejmě stále o rozpracovanou verzi a dá se očekávat ještě několik zásadních změn. Už dnes ale můžete začít zkoušet, experimentovat a testovat. Včera jsem dal dohromady [starter projekt](https://github.com/AloisSeckar/nuxt-v5-starter) s vestavěnou ESLint podporou, takže pokud chcete ušetřit čas, můžete začít rovnou s ní.

Navenek by se toho moc měnit nemělo. Rozdíl mezi **v4** a **v5** spočívá hlavně v interní architektuře a výkonu. Mezi hlavní změny patří přechod na [Nitro v3](https://nitro.build/), explicitní závislost na balíčku `nitro` a sjednocení Vite buildu pomocí nového [Environment API](https://vite.dev/guide/api-environment). To s sebou přinese i některé změny chování. [Migration guide](https://nuxt.com/docs/5.x/getting-started/upgrade) ostatně aktuálně obsahuje **69** položek - 50 minimálních, 15 středních, 3 závažnější (odlišné Nitro API, proměnné prostředí respektující definovaný typ bez automatického převodu na řetězec a jiné formáty chyb - HTML stránka nebo JSON) a 1 zásadní (změna chování nastavení `app.baseURL`). Migrace stávající aplikace na Nuxt 5 tedy může dát trochu práce, ale neměla by vyžadovat její kompletní přepsání.

Jedna věc je jasná: spuštění veřejné alfa verze v polovině prosince zároveň znamená, že původně odhadovaný termín vydání Nuxt 5 v _Q4 2026_ byl „oficiálně“ odložen. Pro finální stabilní verzi `5.0.0` teď vypadá reálně únor nebo březen 2027. Čas ale letí, takže tu bude dřív, než se nadějeme.

Mezitím stabilní větev Nuxt v4 pokročila na verzi **`4.7.1`**. [Release post](https://nuxt.com/blog/v4-7) shrnuje hlavní vylepšení, jako je lepší CLI, propracovanější diagnostika, vyšší výkon a pravděpodobně nejzásadnější novinka - experimentální **WebMCP API**. Tohle téma si zaslouží samostatný článek a **Michael Hoffman** už [jeden vynikající napsal](https://mokkapps.de/blog/make-your-nuxt-app-agent-ready-with-webmcp). Pokud chcete své aplikace lépe připravit pro práci s AI, určitě si ho přečtěte.

Mezi další nová vydání v ekosystému Nuxtu patří:

- `@nuxt/test-utils` - [`4.5.0`](https://github.com/nuxt/test-utils/releases/tag/v4.5.0)
- `@nuxt/cli` - [`4.2.0`](https://github.com/nuxt/cli/releases/tag/v4.2.0)
- `@nuxt/ui` - [`4.13.0`](https://github.com/nuxt/ui/releases/tag/v4.13.0) + 3 patch verze

**Vue** na hlavní větvi **v3.5** nadále zůstává v udržovacím režimu. Od mého posledního souhrnu vyšly další tři patche a aktuálně nejnovější verzí je [`**3.5.48**`](https://github.com/vuejs/core/blob/main/CHANGELOG.md#3548-2026-12-18). Cestu k **v3.6** mezitím dláždí hned PĚT nových release candidate verzí - ta nejnovější, [`3.6.0-rc.20`](https://github.com/vuejs/core/blob/minor/CHANGELOG.md#360-rc20-2026-12-18), vyšla včera. Už se nemůžu dočkat, až uvidím nový Vapor mode v akci, ale ještě si budeme muset počkat. Tým chce mít jistotu, že vše vyladí co nejlépe, než novou verzi konečně pustí do světa.

**Vitest** chystá verzi **v5.2**. Za poslední měsíc vyšly tři beta verze a finální vydání je [naplánováno](https://github.com/vitest-dev/vitest/milestone/29) na 18. ledna.

**Vite** povýšil minor verzi na **v8.4**, přičemž nejnovějším dostupným tagem je [`8.4.4`](https://github.com/vitejs/vite/releases/tag/v8.4.4). Přehled novinek najdete v [tomto release postu](https://vite.dev/blog/announcing-vite8-4).

A v neposlední řadě **Pinia Colada** [přešla na v2](https://github.com/posva/pinia-colada/releases/tag/v2.0.0). Pokud se o tomto zajímavém nástroji, který propojuje správu stavu se SSR-friendly načítáním a aktualizací dat, chcete dozvědět víc, mrkněte na [web projektu](https://pinia-colada.esm.dev/).

Tak, a to už je za rok 2026 ode mě vše! Užijte si zbytek prosince, krásné svátky a úspěšný vstup do nového roku 2027. Já se vrátím.
