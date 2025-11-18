<?php

include get_template_directory() . "/inc/helpers.php";

/**
 * CORSを許可
 */
function allow_my_cors()
{
  if (strpos($_SERVER['REQUEST_URI'], '/wp-json/') !== false) {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
  }
}
add_action('rest_api_init', 'allow_my_cors', 15);

/**
 * カスタム投稿タイプを登録する
 */

// お知らせ
// -----------
function register_news_post_type()
{
  register_post_type('news', [
    'labels' => [
      'name'          => 'お知らせ',
    ],
    'public'        => true,
    'has_archive'   => true,
    'menu_icon'     => 'dashicons-bell',
    'supports'      => ['title', 'custom-fields'],
    'show_in_rest'  => true,
  ]);
};

register_taxonomy('news_category', 'news', [
  'label' => 'お知らせカテゴリー',
  'hierarchical' => true,
  'public' => true,
  'show_in_rest' => true,
  'update_count_callback' => '_update_post_term_count',
]);

// お知らせを登録する
add_action('init', 'register_news_post_type');

// お知らせで使用するカテゴリーに制限をかける
$valid_news_categories = ['News', 'Works', 'Updata', 'maintenance'];

add_action('init', function () {
  global $valid_news_categories;
  Helpers::register_valid_terms('news_category', $valid_news_categories);
});
add_action('admin_head', function () {
  Helpers::remove_tagadd_interface("news_category");
});
add_action('save_post_news', function ($post_id) {
  global $valid_news_categories;
  Helpers::restrict_terms_on_save(
    $post_id,
    'news_category',
    $valid_news_categories,
    'news'
  );
});

// 技術ブログ
// ------------
function register_techblog_post_type()
{
  register_post_type('techblog', [
    'labels' => [
      'name'          => '技術ブログ',
    ],
    'public'        => true,
    'has_archive'   => true,
    'menu_icon'     => 'dashicons-welcome-learn-more',
    'supports'      => ['title', 'custom-fields'],
    'show_in_rest'  => true,
  ]);
};

register_taxonomy('techblog_category', 'techblog', [
  'label' => '技術ブログカテゴリー',
  'hierarchical' => true,
  'public' => true,
  'show_in_rest' => true,
  'update_count_callback' => '_update_post_term_count',
]);

// 技術ブログを登録する
add_action('init', 'register_techblog_post_type');

// 技術ブログで使用するカテゴリーに制限をかける
$valid_techblog_categories = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'Pug',
  'SCSS',
  'Stylus',
  'Tailwind CSS',
  'React',
  'jQuery',
  'PHP',
  'Git',
  'Node.js',
  'Webpack',
  'Gulp.js',
  'Docker'
];

add_action('init', function () {
  global $valid_techblog_categories;
  Helpers::register_valid_terms('techblog_category', $valid_techblog_categories);
});
add_action('admin_head', function () {
  Helpers::remove_tagadd_interface("techblog_category");
});
add_action('save_post_techblog', function ($post_id) {
  global $valid_techblog_categories;
  Helpers::restrict_terms_on_save(
    $post_id,
    'techblog_category',
    $valid_techblog_categories,
    'techblog'
  );
});

// 制作実績
// ------------
function register_works_post_type()
{
  register_post_type('works', [
    'labels' => [
      'name'          => '制作実績',
    ],
    'public'        => true,
    'has_archive'   => true,
    'menu_icon'     => 'dashicons-laptop',
    'supports'      => ['title', 'custom-fields'],
    'show_in_rest'  => true,
  ]);
};

register_taxonomy('works_type_category', 'works', [
  'label' => '業務範囲カテゴリー',
  'hierarchical' => true,
  'public' => true,
  'show_in_rest' => true,
  'update_count_callback' => '_update_post_term_count',
]);

register_taxonomy('works_techstack_category', 'works', [
  'label' => '技術スタックカテゴリー',
  'hierarchical' => true,
  'public' => true,
  'show_in_rest' => true,
  'update_count_callback' => '_update_post_term_count',
]);

// 制作実績を登録する
add_action('init', 'register_works_post_type');

// 技術スタックで使用するカテゴリーに制限をかける
$valid_works_categories = [
  "type" => [
    "Maintenance",
    "Development"
  ],
  "techstack" => [
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'Pug',
    'SCSS',
    'Stylus',
    'Tailwind CSS',
    'React',
    'jQuery',
    'PHP',
    'Node.js',
    'Webpack',
    'Gulp.js',
    'Docker',
    'WordPress',
  ]
];

add_action('init', function () {
  global $valid_works_categories;

  $categories = [
    'works_type_category' => $valid_works_categories['type'],
    'works_techstack_category' => $valid_works_categories['techstack'],
  ];
  foreach ($categories as $taxonomy => $terms) {
    Helpers::register_valid_terms($taxonomy, $terms);
  }
});

add_action('admin_head', function () {
  $categories = ['works_type_category', 'works_techstack_category'];
  foreach ($categories as $taxonomy) {
    Helpers::remove_tagadd_interface($taxonomy);
  }
});

add_action('save_post_works', function ($post_id) {
  global $valid_works_categories;

  $categories = [
    'works_type_category' => $valid_works_categories['type'],
    'works_techstack_category' => $valid_works_categories['techstack'],
  ];
  foreach ($categories as $taxonomy => $terms) {
    Helpers::restrict_terms_on_save($post_id, $taxonomy, $terms, 'works');
  }
});
