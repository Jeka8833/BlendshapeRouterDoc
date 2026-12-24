# Website of BlendshapeRouter

The documentation for people. The library itself: <https://github.com/Jeka8833/BlendshapeRouter>. Built with [Starlight](https://starlight.astro.build/), hosted on Cloudflare Pages.

## Work on it

```bash
npm install
npm run dev       # http://localhost:4321, shows every change at once
npm run build     # into dist/, also finds broken links between the pages
npm run preview   # shows dist/
```

| What | Where |
|---|---|
| Pages | `src/content/docs`, one `.md` or `.mdx` file for a page |
| Menu | The groups are in `astro.config.mjs`. The pages of a group are the files of its folder, their order is `sidebar.order` in the first lines |
| Title, links, address of the site | `astro.config.mjs` |
| Pictures and charts as parts of a page | `src/components`: `Faces`, `Flow`, `LineChart`, `Bars`, `Shapes` |
| Pictures of faces, numbers of the charts | `src/assets/faces`, `src/data`. They are calculated by the library, do not change them by hand |
| Files that are copied as they are | `public` |

## Add a language

The components contain no words, everything is in the pages and in `astro.config.mjs`. So a translation is a copy of the pages. For example Russian:

1. In `astro.config.mjs` add the language to `locales`: `ru: { label: 'Русский', lang: 'ru' }`. Now the site has a list of languages, and every page exists in Russian with the English text and a notice.
2. In the same file translate the groups of the menu: `group('Start here', 'start', { ru: '...' })`.
3. Copy a page to the same place in `src/content/docs/ru`, for example `src/content/docs/ru/start/install.mdx`, and translate it: the text, the title in the first lines, and the words in `<Faces>`, `<LineChart>` and the other components. The code stays.
4. Links get the language: `/start/install/` becomes `/ru/start/install/`. The build finds links to the wrong language.

Pages can be translated one after another. The buttons of the site itself are already translated by Starlight.

## Cloudflare Pages

Create it once: Workers & Pages, Create, Pages, connect this repository.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |

The version of Node comes from `.node-version`. It is 24 and not newer on purpose: since version 25 Node needs the system library `libatomic`, and the documentation of Cloudflare does not say whether the build machine has it. A push to `main` updates
the site, every other branch gets its own preview. After the first deployment write the address of the site into `astro.config.mjs`, `site`.

## Updates

Dependabot opens one pull request a week. If its preview works, merge it. By hand:

```bash
npx @astrojs/upgrade     # Astro and Starlight, tells about breaking changes
npx npm-check-updates    # everything else
```

## Licences of the pictures

The face comes from [ICT-FaceKit](https://github.com/USC-ICT/ICT-FaceKit) (MIT, © 2020 USC Institute for Creative Technologies), the tongue from NVIDIA Audio2Face-3D (NVIDIA Open Model License). The page `reference/licences` names them, keep it.
