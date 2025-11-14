/**
 * Registers a new block provided a unique name and an object defining its behavior.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
import {
	registerBlockType,
	registerBlockVariation,
	registerBlockStyle,
} from "@wordpress/blocks";
import { addFilter } from "@wordpress/hooks";
import { createHigherOrderComponent } from "@wordpress/compose";
import { InspectorControls } from "@wordpress/block-editor";
import {
	PanelBody,
	ToggleControl,
	RangeControl,
	SelectControl,
} from "@wordpress/components";
import { Fragment } from "@wordpress/element";

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * All files containing `style` keyword are bundled together. The code used
 * gets applied both to the front of your site and to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import "./style.scss";

/**
 * Internal dependencies
 */
import Edit from "./edit";
import save from "./save";
import metadata from "./block.json";

// Register a variation and style on core/post-template to enable slider mode
registerBlockVariation("core/post-template", {
	name: "post-slider",
	title: "Post Slider",
	description: "Display the Post Template as a slider.",
	scope: ["inserter", "transform"],
	attributes: {
		className: "is-post-slider",
	},
	innerBlocks: [["core/post-title"], ["core/post-date"], ["core/post-excerpt"]],
	isActive: (blockAttributes) =>
		(blockAttributes?.className || "").includes("is-post-slider"),
});

registerBlockStyle("core/post-template", {
	name: "post-slider",
	label: "Post Slider",
});

// Extend core/post-template with slider attributes
addFilter(
	"blocks.registerBlockType",
	"post-slider/extend-post-template-attributes",
	(settings, name) => {
		if (name !== "core/post-template") return settings;
		const extraAttributes = {
			postSliderOptions: {
				type: "object",
				default: {
					type: "loop",
					perPageDesktop: 1,
					perPageTablet: 1,
					perPageMobile: 1,
					breakpointTablet: 1024,
					breakpointMobile: 600,
					perMove: 1,
					autoplay: true,
					interval: 5000,
					speed: 400,
					arrows: true,
					pagination: true,
					// control positions: 'inside' or 'outside'
					arrowsPosition: 'inside',
					paginationPosition: 'inside',
					rewind: false,
					pauseOnHover: true,
					pauseOnFocus: true,
				},
			},
		};
		return {
			...settings,
			attributes: { ...settings.attributes, ...extraAttributes },
		};
	},
);

// Add Inspector controls when the post template is marked as a slider
const withPostSliderControls = createHigherOrderComponent((BlockEdit) => {
	return (props) => {
		if (props.name !== "core/post-template") {
			return <BlockEdit {...props} />;
		}

		const { attributes, setAttributes } = props;
		const className = attributes?.className || "";
		const isSlider = className.includes("is-post-slider");

		const opts = attributes.postSliderOptions || {};

		const setOpt = (key, value) => {
			setAttributes({ postSliderOptions: { ...opts, [key]: value } });
		};

		// Ensure numeric RangeControl values are stored as numbers
		const setOptNumber = (key, value) => {
			const num = typeof value === "string" ? parseInt(value, 10) : value;
			setOpt(key, Number.isNaN(num) ? undefined : num);
		};

		return (
			<Fragment>
				<BlockEdit {...props} />
				{isSlider && (
					<InspectorControls>
						{/* Animation */}
						<PanelBody title="Animation" initialOpen={true}>
							<SelectControl
								label="Type"
								value={opts.type || "loop"}
								options={[
									{ label: "Loop", value: "loop" },
									{ label: "Slide", value: "slide" },
									{ label: "Fade", value: "fade" },
								]}
								onChange={(val) => setOpt("type", val)}
							/>
							<RangeControl
								label="Transition speed (ms)"
								value={Number(opts.speed ?? 400)}
								onChange={(val) => setOptNumber("speed", val)}
								min={100}
								max={3000}
								step={50}
							/>
							{(opts.type || "loop") === "slide" && (
								<ToggleControl
									label="Rewind at end"
									checked={!!opts.rewind}
									onChange={(val) => setOpt("rewind", val)}
								/>
							)}
							<RangeControl
								label="Slides per move"
								value={Number(opts.perMove ?? 1)}
								onChange={(val) => setOptNumber("perMove", val)}
								min={1}
								max={6}
								step={1}
							/>
						</PanelBody>
						{/* Autoplay */}
						<PanelBody title="Autoplay" initialOpen={false}>
							<ToggleControl
								label="Enable autoplay"
								checked={!!opts.autoplay}
								onChange={(val) => setOpt("autoplay", val)}
							/>
							<RangeControl
								label="Interval (ms)"
								value={Number(opts.interval ?? 5000)}
								onChange={(val) => setOptNumber("interval", val)}
								min={1000}
								max={15000}
								step={500}
							/>
							<ToggleControl
								label="Pause on hover"
								checked={opts.pauseOnHover !== false}
								onChange={(val) => setOpt("pauseOnHover", val)}
							/>
							<ToggleControl
								label="Pause on focus"
								checked={opts.pauseOnFocus !== false}
								onChange={(val) => setOpt("pauseOnFocus", val)}
							/>
						</PanelBody>

						{/* Navigation */}
						<PanelBody title="Navigation" initialOpen={false}>
						<SelectControl
							label="Arrows"
							value={opts.arrowsPosition || 'inside'}
							options={[
								{ label: 'Inside', value: 'inside' },
								{ label: 'Outside', value: 'outside' },
								{ label: 'Hide', value: 'hidden' }
							]}
							onChange={(val) => setOpt('arrowsPosition', val)}
						/>
						<SelectControl
							label="Pagination"
							value={opts.paginationPosition || 'inside'}
							options={[
								{ label: 'Inside', value: 'inside' },
								{ label: 'Outside', value: 'outside' },
								{ label: 'Hide', value: 'hidden' }
							]}
							onChange={(val) => setOpt('paginationPosition', val)}
						/>
						</PanelBody>

						{/* Layout */}
						<PanelBody title="Layout" initialOpen={false}>
							<RangeControl
								label="Slides per view (desktop)"
								value={Number(opts.perPageDesktop ?? 1)}
								onChange={(val) => setOptNumber("perPageDesktop", val)}
								min={1}
								max={6}
								step={1}
							/>
							<RangeControl
								label="Slides per view (tablet)"
								value={Number(opts.perPageTablet ?? 1)}
								onChange={(val) => setOptNumber("perPageTablet", val)}
								min={1}
								max={6}
								step={1}
							/>
							<RangeControl
								label="Slides per view (mobile)"
								value={Number(opts.perPageMobile ?? 1)}
								onChange={(val) => setOptNumber("perPageMobile", val)}
								min={1}
								max={3}
								step={1}
							/>
						</PanelBody>

						{/* Breakpoints */}
						<PanelBody title="Breakpoints" initialOpen={false}>
							<RangeControl
								label="Tablet (px)"
								value={Number(opts.breakpointTablet ?? 1024)}
								onChange={(val) => setOptNumber("breakpointTablet", val)}
								min={600}
								max={1600}
								step={10}
							/>
							<RangeControl
								label="Mobile (px)"
								value={Number(opts.breakpointMobile ?? 600)}
								onChange={(val) => setOptNumber("breakpointMobile", val)}
								min={360}
								max={1200}
								step={10}
							/>
						</PanelBody>

					</InspectorControls>
				)}
			</Fragment>
		);
	};
}, "withPostSliderControls");

addFilter(
	"editor.BlockEdit",
	"post-slider/add-controls",
	withPostSliderControls,
);

// Add data attributes to saved content for frontend script
addFilter(
	"blocks.getSaveContent.extraProps",
	"post-slider/add-save-props",
	(extraProps, blockType, attributes) => {
		if (blockType.name !== "core/post-template") return extraProps;
		const className = attributes?.className || "";
		const isSlider =
			className.includes("is-post-slider") ||
			className.includes("is-style-post-slider");
		if (!isSlider) return extraProps;

		const options = attributes.postSliderOptions || {};
		return {
			...extraProps,
			"data-post-slider": "true",
			"data-splide-options": JSON.stringify(options),
		};
	},
);

/**
 * Every block starts by registering a new block type definition.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
registerBlockType(metadata.name, {
	/**
	 * @see ./edit.js
	 */
	edit: Edit,

	/**
	 * @see ./save.js
	 */
	save,
});
