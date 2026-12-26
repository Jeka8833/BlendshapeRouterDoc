// Helps the translators of browsers (Chrome, Edge, Firefox, Safari): code and lonely names get `translate="no"`.
// A name inside of a sentence stays without a mark: Google cuts the sentence there and translates it worse.
import { defineMiddleware } from 'astro:middleware';
import { parse, type DefaultTreeAdapterTypes } from 'parse5';

type Node = DefaultTreeAdapterTypes.Node;

const code = new Set(['code', 'kbd', 'pre', 'samp']);

/** A whole label like `Rust`, `Unreal Engine`, `JawOpen` or `one_euro(1, 0.5, 1)`: without a sentence it looks like a usual word. */
const name = /^(?:Rust|C#|Java|Python|VRChat|Warudo|Unreal Engine|\w*[a-z][A-Z]\w*|[a-z]+_\w+(?:\([^()]*\))?)$/;

const words = (node: Node) => ('value' in node ? node.value.trim() : '');

function mark(html: string): string {
	let result = '';
	let done = 0;
	const visit = (node: Node) => {
		if (!('childNodes' in node)) return;
		if ('attrs' in node && node.sourceCodeLocation) {
			if (node.nodeName === 'head' || node.attrs.some((a) => a.name === 'translate')) return;
			const label = node.childNodes.length === 1 && name.test(words(node.childNodes[0])) && !node.parentNode?.childNodes.some(words);
			const block = node.attrs.some((a) => a.name === 'class' && a.value.split(' ').includes('expressive-code'));
			if (block || code.has(node.nodeName) || label) {
				const place = node.sourceCodeLocation.startOffset + 1 + node.nodeName.length;
				result += html.slice(done, place) + ' translate="no"';
				done = place;
				return;
			}
		}
		node.childNodes.forEach(visit);
	};
	visit(parse(html, { sourceCodeLocationInfo: true }));
	return result + html.slice(done);
}

export const onRequest = defineMiddleware(async (_, next) => {
	const response = await next();
	if (!response.headers.get('content-type')?.startsWith('text/html')) return response;
	return new Response(mark(await response.text()), response);
});
