<?php
/**
 * Plugin Name:       Post Slider
 * Description:       A WordPress plugin that extends the Post Template block to create a configurable post slider/carousel within Query Loop blocks.
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            Mark Honeychurch
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       post-slider
 *
 * @package CreateBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}
/**
 * Registers the block using a `blocks-manifest.php` file, which improves the performance of block type registration.
 * Behind the scenes, it also registers all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://make.wordpress.org/core/2025/03/13/more-efficient-block-type-registration-in-6-8/
 * @see https://make.wordpress.org/core/2024/10/17/new-block-type-registration-apis-to-improve-performance-in-wordpress-6-7/
 */
function create_block_post_slider_block_init() {
	/**
	 * Registers the block(s) metadata from the `blocks-manifest.php` and registers the block type(s)
	 * based on the registered block metadata.
	 * Added in WordPress 6.8 to simplify the block metadata registration process added in WordPress 6.7.
	 *
	 * @see https://make.wordpress.org/core/2025/03/13/more-efficient-block-type-registration-in-6-8/
	 */
	if ( function_exists( 'wp_register_block_types_from_metadata_collection' ) ) {
		wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
		return;
	}

	/**
	 * Registers the block(s) metadata from the `blocks-manifest.php` file.
	 * Added to WordPress 6.7 to improve the performance of block type registration.
	 *
	 * @see https://make.wordpress.org/core/2024/10/17/new-block-type-registration-apis-to-improve-performance-in-wordpress-6-7/
	 */
	if ( function_exists( 'wp_register_block_metadata_collection' ) ) {
		wp_register_block_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
	}
	/**
	 * Registers the block type(s) in the `blocks-manifest.php` file.
	 *
	 * @see https://developer.wordpress.org/reference/functions/register_block_type/
	 */
	$manifest_data = require __DIR__ . '/build/blocks-manifest.php';
	foreach ( array_keys( $manifest_data ) as $block_type ) {
		register_block_type( __DIR__ . "/build/{$block_type}" );
	}
}
add_action( 'init', 'create_block_post_slider_block_init' );

/**
 * Add data attributes to core/post-template when slider is enabled.
 * This allows the frontend script to initialize Splide on the correct elements.
 */
function post_slider_enqueue_frontend_assets() {
	static $enqueued = false;
	if ( $enqueued ) {
		return;
	}

	$script_path = __DIR__ . '/build/post-slider/view.js';
	$style_path  = __DIR__ . '/build/post-slider/style-index.css';

	$script_url = plugins_url( 'build/post-slider/view.js', __FILE__ );
	$style_url  = plugins_url( 'build/post-slider/style-index.css', __FILE__ );

	$deps = array();
	$ver  = null;
	$asset_file = __DIR__ . '/build/post-slider/view.asset.php';
	if ( file_exists( $asset_file ) ) {
		$asset = require $asset_file;
		$deps  = isset( $asset['dependencies'] ) ? $asset['dependencies'] : array();
		$ver   = isset( $asset['version'] ) ? $asset['version'] : null;
	}
	if ( ! $ver && file_exists( $script_path ) ) {
		$ver = (string) filemtime( $script_path );
	}

	wp_enqueue_script( 'post-slider-frontend', $script_url, $deps, $ver, true );

	if ( file_exists( $style_path ) ) {
		$style_ver = (string) filemtime( $style_path );
		wp_enqueue_style( 'post-slider-frontend', $style_url, array(), $style_ver );
	}

	$enqueued = true;
}

function post_slider_render_block_post_template( $block_content, $block ) {
	if ( $block['blockName'] !== 'core/post-template' ) {
		return $block_content;
	}

	$attrs = $block['attrs'] ?? [];
	$class_name = $attrs['className'] ?? '';

	// Check if this is a slider variant by attributes or by rendered content classes
	$is_slider = false;
	if ( strpos( $class_name, 'is-post-slider' ) !== false || strpos( $class_name, 'is-style-post-slider' ) !== false ) {
		$is_slider = true;
	} elseif ( preg_match( '/\bwp-block-post-template\b[^>]*\b(is-post-slider|is-style-post-slider)\b/i', $block_content ) ) {
		$is_slider = true;
	}
	
	if ( ! $is_slider ) {
		return $block_content;
	}

	// Ensure assets are loaded on the frontend when a slider is present.
	post_slider_enqueue_frontend_assets();

	// Get slider options
	$slider_options = $attrs['postSliderOptions'] ?? [];
	$options_json = wp_json_encode( $slider_options );

	// Add data attributes to the first element (should be <ul> or wrapper)
	// Allow leading whitespace before the opening tag.
	if ( strpos( $block_content, 'data-post-slider="true"' ) === false ) {
		$block_content = preg_replace(
			'/^\s*(<[^>]+)(>)/',
			'$1 data-post-slider="true" data-splide-options=\'' . esc_attr( $options_json ) . '\'$2',
			$block_content,
			1
		);
	}

	return $block_content;
}
add_filter( 'render_block', 'post_slider_render_block_post_template', 10, 2 );
