// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLinksValidator from 'starlight-links-validator';

/** A group of the menu with all pages of a folder. The order of the pages is `sidebar.order` in their first lines. */
const group = (/** @type {string} */ label, /** @type {string} */ directory, translations = {}) => ({
	label,
	translations, // for example { ru: '...' }
	items: [{ autogenerate: { directory } }],
});

export default defineConfig({
	// The public address. Set it as soon as it is known: the sitemap and the canonical links need it.
	// site: 'https://example.com',
	integrations: [
		starlight({
			title: 'BlendshapeRouter',
			description: 'Send one tracked face to VRChat, ChilloutVR, Unreal Engine, Warudo and other programs. For Rust, C#, Java and Python.',
			// English pages are directly in src/content/docs. README.md tells how to add another language.
			locales: {
				root: { label: 'English', lang: 'en' },
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Jeka8833/BlendshapeRouter' }],
			sidebar: [
				group('Start here', 'start'),
				group('Guides', 'guides'),
				group('Programs', 'programs'),
				group('Your own parts (Rust)', 'extend'),
				group('Reference', 'reference'),
			],
			plugins: [
				starlightLinksValidator({
					errorOnFallbackPages: false, // a translated page may link to one that is not translated yet
					errorOnInconsistentLocale: true, // but not to a page of another language
				}),
			],
		}),
	],
});
