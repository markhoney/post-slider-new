=== Post Slider ===
Contributors:      The WordPress Contributors
Tags:              block, slider, carousel, posts, query loop
Requires at least: 6.7
Tested up to:      6.7
Requires PHP:      7.4
Stable tag:        0.1.0
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

A WordPress plugin that extends the Post Template block to create a configurable post slider/carousel inside Query Loop blocks. Built on Splide (MIT).

== Description ==

Post Slider turns the core Post Template block (inside a Query Loop) into a responsive, configurable slider using the Splide library — no jQuery, no custom markup. You continue to design each slide with familiar inner blocks (Post Title, Featured Image, Date, Excerpt, etc.), while the plugin handles the carousel behavior and controls.

Key features:

* Works with the core Query Loop + Post Template blocks
* Responsive slides-per-view for desktop/tablet/mobile with custom breakpoints
* Autoplay, interval, speed, rewind, pause on hover/focus
* Navigation controls: arrows and pagination with positions: Inside, Outside, or Hidden

How it works:

1) Add a Query Loop block and choose your query
2) Select the nested Post Slider block
4) Configure options in the sidebar panels: Animation, Autoplay, Navigation, Layout, Breakpoints
5) Arrange inner blocks within Post Slider to control slide contents

== Installation ==

From the WordPress admin:

1. Upload the plugin folder to `/wp-content/plugins/post-slider` or install via Plugins → Add New if packaged
2. Activate via Plugins → Installed Plugins

Usage:

1. Insert a Query Loop block
2. Select the inner Post Template block
3. In the Styles panel, choose “Post Slider”
4. Configure settings in the block sidebar

== Frequently Asked Questions ==

= Why do I only see one slide in the editor? =
The editor intentionally shows a single slide to keep editing simple. On the frontend, the slider displays as many slides as configured.

= How do I move controls outside the slider? =
In Navigation settings, set Arrows and/or Pagination to “Outside.” The plugin adds outside positioning with appropriate spacing.

= My arrows or pagination aren’t visible. What should I check? =
Ensure the Navigation position is not set to “Hidden.” Also check theme CSS for overrides that might hide or recolor controls.

= Does this work without a Query Loop? =
No. This plugin is a style variation of the core Post Template block, which lives inside Query Loop.

== Screenshots ==

1. Post Slider style applied to the Post Template block inside a Query Loop
2. Inspector controls showing Animation, Autoplay, Navigation, Layout, Breakpoints

== Advanced ==

CSS classes are added to the slider root for control positioning:

* `post-slider--arrows-inside` / `post-slider--arrows-outside` / `post-slider--arrows-hidden`
* `post-slider--pagination-inside` / `post-slider--pagination-outside` / `post-slider--pagination-hidden`

The plugin bundles Splide’s core CSS and applies minimal defaults so pagination is visible on light/dark backgrounds.

== Development ==

Build assets locally with @wordpress/scripts:

1. From the plugin directory:

```
npm install
npm run build
```

== Changelog ==

= 0.1.0 =
Initial release: Post Template slider style, responsive settings, autoplay, navigation positions (inside/outside/hidden), and editor preview simplification.

