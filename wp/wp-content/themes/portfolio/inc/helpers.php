<?php

class Helpers
{
  public static function register_valid_terms($taxonomy, $terms)
  {
    foreach ($terms as $term) {
      if (!term_exists($term, $taxonomy)) {
        wp_insert_term($term, $taxonomy);
      }
    }
  }

  public static function delete_all_terms($taxonomy)
  {
    $terms = get_terms([
      'taxonomy'   => $taxonomy,
      'hide_empty' => false, // 投稿に紐づいていないタームも取得
    ]);
    foreach ($terms as $term) {
      wp_delete_term($term->term_id, $taxonomy);
    }
  }

  public static function remove_tagadd_interface($taxonomy)
  {
    $current_screen = get_current_screen();

    if ($current_screen->taxonomy === $taxonomy) {
      echo '<style>
      #col-left { display: none !important;}
      #col-right { width: 100% !important; }
    </style>';
    }
  }

  public static function restrict_terms_on_save($post_id, $taxonomy, $allowed_terms, $post_type = null)
  {
    if ($post_type) {
      $post = get_post($post_id);
      if (!$post || $post->post_type !== $post_type) {
        return;
      }
    }

    $terms = wp_get_object_terms($post_id, $taxonomy, ['fields' => 'names']);

    foreach ($terms as $term) {
      if (!in_array($term, $allowed_terms, true)) {
        wp_remove_object_terms($post_id, $term, $taxonomy);
      }
    }
  }
}
