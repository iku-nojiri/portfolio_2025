<?php

/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
$env = parse_ini_file(__DIR__ . '/.env');

define('DB_NAME', $env['DB_NAME']);

/** Database username */
define('DB_USER', $env['DB_USER']);

/** Database password */
define('DB_PASSWORD', $env['DB_PASSWORD']);

/** Database hostname */
define('DB_HOST', $env['DB_HOST']);

/** Database charset to use in creating database tables. */
define('DB_CHARSET', 'utf8mb4');

/** The database collate type. Don't change this if in doubt. */
define('DB_COLLATE', '');

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define('AUTH_KEY',         'v6V9/)duvQ%d&q<@[:wbVQR!V y-/CnfHn_{I #d$@5e_HVW%+Ht,ai:vG>EVv`O');
define('SECURE_AUTH_KEY',  'Y)>s(h;b8eaiFV{@|&ga+1y!{3cDFtw4j,DSas::$8lJmf8u:)_Tr&2w]i>!{tj{');
define('LOGGED_IN_KEY',    '-`IX8H4;I~2)Q]8 F?h9I}IP#~T7!c;+[|FNOmZCU_)@xVqSCgX-%D78=~h+ZlZR');
define('NONCE_KEY',        'jXQU)8ai&m}oQ!A[_&sIP 0_:<v?R4e;f}BBrO:V]l]_bMLQkw*Gc9r-3>S{|J@c');
define('AUTH_SALT',        '(E*]+Ld!NCh+uFO?cM=|zTXK(ck~JU74s$$SyxC[N+pI5lR@etIHLY}:_jC,[Paf');
define('SECURE_AUTH_SALT', '7o?8|*H!`5[?N`>K5G[.(UI.5PJzp#PkC9Q?2|CPx6ushqJ) lp#$~Y?;_b_x:tI');
define('LOGGED_IN_SALT',   '+B5Nst+o)mvB~9-keBbE}vNt` Y^BcE]8H=4MpOw15#lZ(Dyu_fDTVlFB5!^i?yi');
define('NONCE_SALT',       'rAD=w{<O, GZ.RV;QI~hxwakq8[<W%w!5&G Ro@*YVCtwliDHqQafg`Z}[:d@35>');

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define('WP_DEBUG', false);

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if (! defined('ABSPATH')) {
  define('ABSPATH', __DIR__ . '/');
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
