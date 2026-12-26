# Website of BlendshapeRouter

Documentation for people. `README.md` has the commands, the structure and how to add a language.

- **Simple English, short sentences, a picture before a long text.** The reader may know nothing about face tracking. Explain a word when it comes for the first time.
- English pages are the source. Do not translate before the owner asks.
- **Readers translate the pages with the browser.** A short label has no sentence around it, so take words with one meaning: "Size of the pupils" and not "Pupils", "package" and not "crate". No `translate="no"` inside of a sentence, see `src/middleware.ts`.
- **No words inside of components.** They come from the page, otherwise they cannot be translated.
- Pictures of faces and the numbers in `src/data` come from the real library. Do not draw or invent them, and do not change them by hand.
- Every fact and every name must be checked in the repository of the library, not taken from memory. Say plainly what was not tried in the real program.
- Code: one block for each language in `<Tabs syncKey="language">`, always in the order Rust, C#, Java, Python. A block with `title="..."` is a whole program. Any other block goes on with the first program and may use only `router`, `face` and
  `connection`. Build and run every changed block with the published packages.
- `npm run build` after every change: it also checks the links between the pages.
- `astro dev --background` starts the server without blocking, `astro dev stop` ends it, `astro dev logs` shows its output.
- Before adding a package or a component of our own, look whether Starlight already has it: <https://starlight.astro.build/components/using-components/>.
