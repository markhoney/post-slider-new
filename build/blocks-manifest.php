<?php
// This file is generated. Do not modify it manually.
return array(
	'post-slider' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/post-slider',
		'version' => '0.1.0',
		'title' => 'Post Slider',
		'category' => 'widgets',
		'icon' => 'slides',
		'description' => 'A WordPress plugin that extends the Post Template block to create a configurable post slider/carousel within Query Loop blocks.',
		'example' => array(
			
		),
		'supports' => array(
			'align' => true,
			'alignWide' => true,
			'anchor' => true,
			'ariaLabel' => true,
			'background' => array(
				'backgroundImage' => true,
				'backgroundSize' => true
			),
			'color' => array(
				'gradients' => true,
				'link' => true,
				'background' => true,
				'text' => true
			),
			'dimensions' => array(
				'aspectRatio' => true,
				'minHeight' => true
			),
			'html' => false,
			'inserter' => false,
			'interactivity' => array(
				'clientNavigation' => true
			),
			'layout' => array(
				'allowSwitching' => false,
				'allowSizingOnChildren' => false,
				'allowInheriting' => false,
				'default' => array(
					'type' => 'constrained'
				)
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true,
				'blockGap' => true
			),
			'typography' => array(
				'fontSize' => true,
				'lineHeight' => true,
				'fontFamily' => true,
				'fontWeight' => true,
				'fontStyle' => true,
				'textTransform' => true,
				'textDecoration' => true,
				'letterSpacing' => true
			),
			'reusable' => false,
			'shadow' => true,
			'__experimentalBorder' => array(
				'color' => true,
				'radius' => true,
				'style' => true,
				'width' => true
			)
		),
		'textdomain' => 'post-slider',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
