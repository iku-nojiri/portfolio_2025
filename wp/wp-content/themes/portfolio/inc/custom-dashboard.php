<?php

/**
 * ダッシュボードから不要なメニューを非表示にする
 */
function remove_default_menus()
{
  $menus = [
    "edit.php",                // 投稿
    "edit.php?post_type=page", // 固定ページ
    "edit-comments.php"        // コメント
  ];

  foreach ($menus as $menu) {
    remove_menu_page($menu);
  };
}
add_action('admin_menu', 'remove_default_menus');
