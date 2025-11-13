/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css';

function initPostSlider(templateEl) {
	if (!templateEl) return;
	const cls = templateEl.classList || { contains: () => false };
	const isSliderClass = cls.contains('is-post-slider') || cls.contains('is-style-post-slider');
	const isSliderData = templateEl.dataset && templateEl.dataset.postSlider === 'true';
	if (!isSliderClass && !isSliderData) return;
	if (templateEl.closest('.splide')) return; // already initialized

	// Build Splide structure: wrap templateEl (ul/div) into .splide > .splide__track
	const listEl = templateEl;

	// Add required classes to list items
	Array.from(listEl.children).forEach((child) => {
		child.classList.add('splide__slide');
	});

	listEl.classList.add('splide__list');

	const track = document.createElement('div');
	track.className = 'splide__track';

	const splide = document.createElement('div');
	splide.className = 'splide post-slider__splide';

	// Insert structure
	const parent = listEl.parentNode;
	parent.insertBefore(splide, listEl);
	splide.appendChild(track);
	track.appendChild(listEl);

	let options = {};
	try {
		let raw = listEl.dataset.splideOptions || '{}';
		// Decode common HTML entities that may be present from PHP escaping
		raw = raw
			.replace(/&quot;/g, '"')
			.replace(/&#34;/g, '"')
			.replace(/&#x22;/gi, '"')
			.replace(/&#39;/g, "'")
			.replace(/&#x27;/gi, "'")
			.replace(/&amp;/g, '&');
		options = JSON.parse(raw);
	} catch (e) {
		options = {};
	}

	// Sensible defaults if missing
	const perPageDesktop = options.perPageDesktop ?? options.perPage ?? 1;
	const perPageTablet  = options.perPageTablet ?? Math.min(perPageDesktop, 2);
	const perPageMobile  = options.perPageMobile ?? 1;

	const bpTablet = Number.parseInt(options.breakpointTablet, 10) || 1024;
	const bpMobile = Number.parseInt(options.breakpointMobile, 10) || 600;

	const responsiveBreakpoints = {};
	responsiveBreakpoints[bpTablet] = { perPage: perPageTablet };
	responsiveBreakpoints[bpMobile] = { perPage: perPageMobile };

	const defaultOptions = {
		type: 'loop',
		perPage: perPageDesktop,
		perMove: options.perMove ?? 1,
		// gap removed; theme/block gap can handle spacing
		autoplay: options.autoplay ?? true,
		interval: options.interval ?? 5000,
		speed: options.speed ?? 400,
		arrows: options.arrows ?? true,
		pagination: options.pagination ?? true,
		rewind: options.rewind ?? false,
		pauseOnHover: options.pauseOnHover ?? true,
		pauseOnFocus: options.pauseOnFocus ?? true,
		breakpoints: responsiveBreakpoints,
	};

	// Keep Splide defaults for arrows and pagination positioning

	const finalOptions = { ...defaultOptions, ...options };
	const splideInstance = new Splide(splide, finalOptions);
	splideInstance.mount();
	if (finalOptions.autoplay) {
		// Ensure autoplay starts even if a component paused during mount.
		try {
			const AP = splideInstance?.Components?.Autoplay;
			if (AP && typeof AP.play === 'function') {
				AP.play();
			}
		} catch (e) {
			// ignore
		}
	}
}

function initAll() {
	const selectors = [
		'.wp-block-post-template.is-post-slider',
		'.wp-block-post-template.is-style-post-slider',
		'.wp-block-post-template[data-post-slider="true"]',
	];
	const candidates = document.querySelectorAll(selectors.join(','));
	candidates.forEach((el) => initPostSlider(el));
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initAll);
} else {
	initAll();
}
