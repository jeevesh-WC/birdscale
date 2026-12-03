import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('editor', 'admin');
  CREATE TYPE "public"."enum_provenance" AS ENUM('real', 'real-consent', 'real-screen', 'schematic', 'placeholder');
  CREATE TYPE "public"."enum_sh_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_mod_status" AS ENUM('live', 'dev', 'tbc');
  CREATE TYPE "public"."enum_fgr_size" AS ENUM('large', 'wide', 'small');
  CREATE TYPE "public"."enum_av_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_stc_dot" AS ENUM('neutral', 'good', 'watch', 'alert');
  CREATE TYPE "public"."enum_bnt_size" AS ENUM('large', 'small');
  CREATE TYPE "public"."enum_est_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_width" AS ENUM('prose', 'full');
  CREATE TYPE "public"."enum_pages_blocks_hero_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_tp_left_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_tp_right_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_sel_options_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_ovl_tone" AS ENUM('alert', 'ok');
  CREATE TYPE "public"."enum_cb_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_tpa_paths_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_tpa_status" AS ENUM('live', 'dev', 'not-ready', 'tbc');
  CREATE TYPE "public"."enum_tpa_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_stb_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_stb_tone" AS ENUM('mint', 'graphite');
  CREATE TYPE "public"."enum_ba_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_cta_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__sh_v_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__av_v_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__est_v_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_width" AS ENUM('prose', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__tp_v_left_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__tp_v_right_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__sel_v_options_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__cb_v_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__tpa_v_paths_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__tpa_v_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__stb_v_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__ba_v_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__cta_v_ctas_style" AS ENUM('primary', 'secondary', 'sky', 'ink', 'signal');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_faqs_topic" AS ENUM('build', 'earth', 'landlord', 'carbon', 'services', 'pricing', 'general');
  CREATE TYPE "public"."enum_navigation_actions_style" AS ENUM('quiet', 'outlined', 'filled');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "enum_users_role" DEFAULT 'editor',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"provenance" "enum_provenance" DEFAULT 'placeholder' NOT NULL,
  	"credit" varchar,
  	"captured_on" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumb_url" varchar,
  	"sizes_thumb_width" numeric,
  	"sizes_thumb_height" numeric,
  	"sizes_thumb_mime_type" varchar,
  	"sizes_thumb_filesize" numeric,
  	"sizes_thumb_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_wide_url" varchar,
  	"sizes_wide_width" numeric,
  	"sizes_wide_height" numeric,
  	"sizes_wide_mime_type" varchar,
  	"sizes_wide_filesize" numeric,
  	"sizes_wide_filename" varchar
  );
  
  CREATE TABLE "sh_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_sh_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "sh_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "sh" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"media_image_id" integer,
  	"media_caption" varchar,
  	"media_overlay" varchar,
  	"media_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"block_name" varchar
  );
  
  CREATE TABLE "pa_articles_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"point" varchar
  );
  
  CREATE TABLE "pa_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" varchar,
  	"primary_image_id" integer,
  	"primary_caption" varchar,
  	"primary_overlay" varchar,
  	"primary_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"secondary_image_id" integer,
  	"secondary_caption" varchar,
  	"secondary_overlay" varchar,
  	"secondary_provenance" "enum_provenance" DEFAULT 'placeholder'
  );
  
  CREATE TABLE "pa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cmp_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"left_title" varchar,
  	"left" varchar,
  	"right_title" varchar,
  	"right" varchar
  );
  
  CREATE TABLE "cmp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"left_title" varchar DEFAULT 'How it is done now',
  	"right_title" varchar DEFAULT 'How it is done here',
  	"footnote" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "mod_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"body" varchar,
  	"href" varchar,
  	"status" "enum_mod_status" DEFAULT 'live'
  );
  
  CREATE TABLE "mod" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "fgr_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"body" varchar,
  	"caption" varchar,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"size" "enum_fgr_size" DEFAULT 'small'
  );
  
  CREATE TABLE "fgr" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "srw_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"approved" boolean DEFAULT false
  );
  
  CREATE TABLE "srw" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "xs_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product" varchar,
  	"chip_left" varchar,
  	"chip_right" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "xs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "av_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_av_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "av_pins" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"x" numeric,
  	"y" numeric,
  	"note" varchar
  );
  
  CREATE TABLE "av_legend" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "av" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"view_label" varchar,
  	"view_caption" varchar,
  	"image_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"block_name" varchar
  );
  
  CREATE TABLE "stp_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"image_id" integer,
  	"overlay" varchar,
  	"caption" varchar
  );
  
  CREATE TABLE "stp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cyc_beats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "cyc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "stc_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"overlay" varchar,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"state" varchar,
  	"body" varchar,
  	"dot" "enum_stc_dot" DEFAULT 'neutral'
  );
  
  CREATE TABLE "stc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "bnt_outputs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"formats" varchar,
  	"size" "enum_bnt_size" DEFAULT 'small'
  );
  
  CREATE TABLE "bnt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tcl_left_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "tcl_right_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "tcl" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"left_title" varchar DEFAULT 'Settings that are yours',
  	"right_title" varchar DEFAULT 'Where this sits',
  	"block_name" varchar
  );
  
  CREATE TABLE "prc_plans_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "prc_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"basis" varchar,
  	"price" varchar,
  	"price_approved" boolean DEFAULT false,
  	"link_label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "prc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "est_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_est_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "est" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"show_figures" boolean DEFAULT false,
  	"rates_platform_per_site_per_month" numeric,
  	"rates_capture_per_visit" numeric,
  	"rates_taper_percent_per_extra_site" numeric DEFAULT 2,
  	"not_a_quote_title" varchar DEFAULT 'Not a quote',
  	"not_a_quote_body" varchar DEFAULT 'The estimator exists so a buyer can size the decision. The real figure comes back within one working day.',
  	"block_name" varchar
  );
  
  CREATE TABLE "cxf_topics" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "cxf_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "cxf_rail_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "cxf_rail" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "cxf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Fill up the form',
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pls" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"show_filters" boolean DEFAULT true,
  	"feature_first" boolean DEFAULT true,
  	"limit" numeric DEFAULT 9,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_pages_blocks_rich_text_width" DEFAULT 'prose',
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_pages_blocks_hero_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_accent" varchar,
  	"body" varchar,
  	"background_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pst_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "pst_trusted_by_customers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "pst" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"trusted_by_show" boolean DEFAULT true,
  	"trusted_by_label" varchar DEFAULT 'Trusted by',
  	"trusted_by_count" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tp_left_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "tp_left_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_tp_left_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "tp_right_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "tp_right_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_tp_right_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "tp" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"left_title" varchar,
  	"left_title_accent" varchar,
  	"right_title" varchar,
  	"right_title_accent" varchar,
  	"footnote_title" varchar,
  	"footnote_body" varchar,
  	"footnote_link_label" varchar,
  	"footnote_link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "alt_tiers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"weight" numeric DEFAULT 2,
  	"image_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder'
  );
  
  CREATE TABLE "alt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sel_options_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"term" varchar,
  	"detail" varchar
  );
  
  CREATE TABLE "sel_options_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_sel_options_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "sel_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"product" varchar,
  	"slug" varchar,
  	"question" varchar,
  	"title" varchar,
  	"summary" varchar,
  	"media_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder'
  );
  
  CREATE TABLE "sel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ovl" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"tone" "enum_ovl_tone" DEFAULT 'alert',
  	"top" numeric,
  	"left" numeric,
  	"width" numeric,
  	"height" numeric
  );
  
  CREATE TABLE "ptb_tabs_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "ptb_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"image_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"caption" varchar,
  	"meta" varchar
  );
  
  CREATE TABLE "ptb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"breadcrumb" varchar,
  	"disclaimer" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cb_views" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "cb_method" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" varchar
  );
  
  CREATE TABLE "cb_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "cb_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_cb_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "cb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"before_image_id" integer,
  	"before_caption" varchar,
  	"before_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"after_image_id" integer,
  	"after_caption" varchar,
  	"after_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tpa_paths_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_tpa_paths_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "tpa_paths" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"caption" varchar,
  	"meta" varchar,
  	"registry_status" "enum_tpa_status" DEFAULT 'tbc'
  );
  
  CREATE TABLE "tpa_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_tpa_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "tpa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"alignment_note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "rrw_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"value" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "rrw" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "stb_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_stb_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "stb_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"icon_id" integer
  );
  
  CREATE TABLE "stb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"tone" "enum_stb_tone" DEFAULT 'mint',
  	"block_name" varchar
  );
  
  CREATE TABLE "rsc_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "rsc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ba_pairs_pins" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"x" numeric,
  	"y" numeric,
  	"title" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "ba_pairs_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "ba_pairs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"sublabel" varchar,
  	"before_image_id" integer,
  	"after_image_id" integer,
  	"before_tag" varchar DEFAULT 'Before',
  	"after_tag" varchar DEFAULT 'After',
  	"before_date" varchar,
  	"after_date" varchar,
  	"caption" varchar
  );
  
  CREATE TABLE "ba_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_ba_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "ba" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"permission_note" varchar DEFAULT 'Captures published with the site owner''s written permission.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cta_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum_cta_ctas_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"og_image_id" integer,
  	"no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"faqs_id" integer
  );
  
  CREATE TABLE "_sh_v_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__sh_v_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_v_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"media_image_id" integer,
  	"media_caption" varchar,
  	"media_overlay" varchar,
  	"media_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pa_v_articles_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"point" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pa_v_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" varchar,
  	"primary_image_id" integer,
  	"primary_caption" varchar,
  	"primary_overlay" varchar,
  	"primary_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"secondary_image_id" integer,
  	"secondary_caption" varchar,
  	"secondary_overlay" varchar,
  	"secondary_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pa_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cmp_v_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"left_title" varchar,
  	"left" varchar,
  	"right_title" varchar,
  	"right" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cmp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"left_title" varchar DEFAULT 'How it is done now',
  	"right_title" varchar DEFAULT 'How it is done here',
  	"footnote" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_mod_v_modules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"body" varchar,
  	"href" varchar,
  	"status" "enum_mod_status" DEFAULT 'live',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_mod_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_fgr_v_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"body" varchar,
  	"caption" varchar,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"size" "enum_fgr_size" DEFAULT 'small',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fgr_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_srw_v_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"approved" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_srw_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_xs_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"product" varchar,
  	"chip_left" varchar,
  	"chip_right" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_xs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_av_v_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__av_v_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_av_v_pins" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"x" numeric,
  	"y" numeric,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_av_v_legend" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_av_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"view_label" varchar,
  	"view_caption" varchar,
  	"image_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_stp_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"image_id" integer,
  	"overlay" varchar,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"lead" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cyc_v_beats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cyc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_stc_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"overlay" varchar,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"state" varchar,
  	"body" varchar,
  	"dot" "enum_stc_dot" DEFAULT 'neutral',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_bnt_v_outputs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"formats" varchar,
  	"size" "enum_bnt_size" DEFAULT 'small',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_bnt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tcl_v_left_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tcl_v_right_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tcl_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"left_title" varchar DEFAULT 'Settings that are yours',
  	"right_title" varchar DEFAULT 'Where this sits',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_prc_v_plans_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_prc_v_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"basis" varchar,
  	"price" varchar,
  	"price_approved" boolean DEFAULT false,
  	"link_label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_prc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_est_v_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__est_v_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_est_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"show_figures" boolean DEFAULT false,
  	"rates_platform_per_site_per_month" numeric,
  	"rates_capture_per_visit" numeric,
  	"rates_taper_percent_per_extra_site" numeric DEFAULT 2,
  	"not_a_quote_title" varchar DEFAULT 'Not a quote',
  	"not_a_quote_body" varchar DEFAULT 'The estimator exists so a buyer can size the decision. The real figure comes back within one working day.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cxf_v_topics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cxf_v_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cxf_v_rail_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cxf_v_rail" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cxf_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Fill up the form',
  	"lead" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pls_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"show_filters" boolean DEFAULT true,
  	"feature_first" boolean DEFAULT true,
  	"limit" numeric DEFAULT 9,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__pages_v_blocks_rich_text_width" DEFAULT 'prose',
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_hero_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_accent" varchar,
  	"body" varchar,
  	"background_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pst_v_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pst_v_trusted_by_customers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pst_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"trusted_by_show" boolean DEFAULT true,
  	"trusted_by_label" varchar DEFAULT 'Trusted by',
  	"trusted_by_count" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tp_v_left_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tp_v_left_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__tp_v_left_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tp_v_right_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tp_v_right_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__tp_v_right_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"left_title" varchar,
  	"left_title_accent" varchar,
  	"right_title" varchar,
  	"right_title_accent" varchar,
  	"footnote_title" varchar,
  	"footnote_body" varchar,
  	"footnote_link_label" varchar,
  	"footnote_link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_alt_v_tiers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"weight" numeric DEFAULT 2,
  	"image_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_alt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sel_v_options_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"term" varchar,
  	"detail" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sel_v_options_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__sel_v_options_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sel_v_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"product" varchar,
  	"slug" varchar,
  	"question" varchar,
  	"title" varchar,
  	"summary" varchar,
  	"media_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sel_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ovl_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"tone" "enum_ovl_tone" DEFAULT 'alert',
  	"top" numeric,
  	"left" numeric,
  	"width" numeric,
  	"height" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ptb_v_tabs_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ptb_v_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"image_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"caption" varchar,
  	"meta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ptb_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"breadcrumb" varchar,
  	"disclaimer" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cb_v_views" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cb_v_method" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"step" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cb_v_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cb_v_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__cb_v_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cb_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"before_image_id" integer,
  	"before_caption" varchar,
  	"before_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"after_image_id" integer,
  	"after_caption" varchar,
  	"after_provenance" "enum_provenance" DEFAULT 'placeholder',
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tpa_v_paths_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__tpa_v_paths_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tpa_v_paths" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"provenance" "enum_provenance" DEFAULT 'placeholder',
  	"caption" varchar,
  	"meta" varchar,
  	"registry_status" "enum_tpa_status" DEFAULT 'tbc',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tpa_v_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__tpa_v_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tpa_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"alignment_note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_rrw_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"value" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rrw_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_stb_v_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__stb_v_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stb_v_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stb_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"tone" "enum_stb_tone" DEFAULT 'mint',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_rsc_v_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"body" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rsc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ba_v_pairs_pins" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"x" numeric,
  	"y" numeric,
  	"title" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ba_v_pairs_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ba_v_pairs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"sublabel" varchar,
  	"before_image_id" integer,
  	"after_image_id" integer,
  	"before_tag" varchar DEFAULT 'Before',
  	"after_tag" varchar DEFAULT 'After',
  	"before_date" varchar,
  	"after_date" varchar,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ba_v_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__ba_v_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ba_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"permission_note" varchar DEFAULT 'Captures published with the site owner''s written permission.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cta_v_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"style" "enum__cta_v_ctas_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cta_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_og_image_id" integer,
  	"version_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"faqs_id" integer
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"excerpt" varchar,
  	"cover_image_id" integer,
  	"topic_id" integer,
  	"author_id" integer,
  	"published_on" timestamp(3) with time zone,
  	"reading_minutes" numeric,
  	"body" jsonb,
  	"disclaimer" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_excerpt" varchar,
  	"version_cover_image_id" integer,
  	"version_topic_id" integer,
  	"version_author_id" integer,
  	"version_published_on" timestamp(3) with time zone,
  	"version_reading_minutes" numeric,
  	"version_body" jsonb,
  	"version_disclaimer" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "authors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar,
  	"bio" varchar,
  	"photo_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "topics" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar,
  	"topic" "enum_faqs_topic" NOT NULL,
  	"answered" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "enquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"topic" varchar,
  	"sector" varchar,
  	"state" varchar,
  	"message" varchar,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"organisation" varchar,
  	"role" varchar,
  	"source" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"pages_id" integer,
  	"posts_id" integer,
  	"authors_id" integer,
  	"topics_id" integer,
  	"faqs_id" integer,
  	"enquiries_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"announcement_show" boolean DEFAULT true,
  	"announcement_text" varchar,
  	"announcement_link_label" varchar DEFAULT 'See it',
  	"announcement_href" varchar,
  	"site_name" varchar DEFAULT 'Birdscale',
  	"default_meta_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "navigation_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"description" varchar,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "navigation_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_navigation_actions_style" DEFAULT 'quiet'
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer_offices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"city" varchar NOT NULL,
  	"address" varchar
  );
  
  CREATE TABLE "footer_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "footer_policy_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"blurb" varchar,
  	"legal_line" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_ctas" ADD CONSTRAINT "sh_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sh"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_stats" ADD CONSTRAINT "sh_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sh"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh" ADD CONSTRAINT "sh_media_image_id_media_id_fk" FOREIGN KEY ("media_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sh" ADD CONSTRAINT "sh_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pa_articles_points" ADD CONSTRAINT "pa_articles_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pa_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pa_articles" ADD CONSTRAINT "pa_articles_primary_image_id_media_id_fk" FOREIGN KEY ("primary_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pa_articles" ADD CONSTRAINT "pa_articles_secondary_image_id_media_id_fk" FOREIGN KEY ("secondary_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pa_articles" ADD CONSTRAINT "pa_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pa"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pa" ADD CONSTRAINT "pa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cmp_rows" ADD CONSTRAINT "cmp_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cmp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cmp" ADD CONSTRAINT "cmp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mod_modules" ADD CONSTRAINT "mod_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."mod"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mod" ADD CONSTRAINT "mod_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fgr_figures" ADD CONSTRAINT "fgr_figures_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fgr_figures" ADD CONSTRAINT "fgr_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fgr"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fgr" ADD CONSTRAINT "fgr_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "srw_stats" ADD CONSTRAINT "srw_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."srw"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "srw" ADD CONSTRAINT "srw_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "xs_cards" ADD CONSTRAINT "xs_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."xs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "xs" ADD CONSTRAINT "xs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "av_ctas" ADD CONSTRAINT "av_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."av"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "av_pins" ADD CONSTRAINT "av_pins_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."av"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "av_legend" ADD CONSTRAINT "av_legend_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."av"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "av" ADD CONSTRAINT "av_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "av" ADD CONSTRAINT "av_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stp_steps" ADD CONSTRAINT "stp_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stp_steps" ADD CONSTRAINT "stp_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stp" ADD CONSTRAINT "stp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cyc_beats" ADD CONSTRAINT "cyc_beats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cyc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cyc" ADD CONSTRAINT "cyc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stc_cards" ADD CONSTRAINT "stc_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stc_cards" ADD CONSTRAINT "stc_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stc" ADD CONSTRAINT "stc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bnt_outputs" ADD CONSTRAINT "bnt_outputs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bnt"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bnt" ADD CONSTRAINT "bnt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tcl_left_items" ADD CONSTRAINT "tcl_left_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tcl"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tcl_right_items" ADD CONSTRAINT "tcl_right_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tcl"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tcl" ADD CONSTRAINT "tcl_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "prc_plans_includes" ADD CONSTRAINT "prc_plans_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."prc_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "prc_plans" ADD CONSTRAINT "prc_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."prc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "prc" ADD CONSTRAINT "prc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "est_ctas" ADD CONSTRAINT "est_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."est"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "est" ADD CONSTRAINT "est_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cxf_topics" ADD CONSTRAINT "cxf_topics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cxf"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cxf_sectors" ADD CONSTRAINT "cxf_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cxf"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cxf_rail_rows" ADD CONSTRAINT "cxf_rail_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cxf_rail"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cxf_rail" ADD CONSTRAINT "cxf_rail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cxf"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cxf" ADD CONSTRAINT "cxf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pls" ADD CONSTRAINT "pls_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_ctas" ADD CONSTRAINT "pages_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pst_steps" ADD CONSTRAINT "pst_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pst"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pst_trusted_by_customers" ADD CONSTRAINT "pst_trusted_by_customers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pst"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pst" ADD CONSTRAINT "pst_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tp_left_items" ADD CONSTRAINT "tp_left_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tp_left_ctas" ADD CONSTRAINT "tp_left_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tp_right_items" ADD CONSTRAINT "tp_right_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tp_right_ctas" ADD CONSTRAINT "tp_right_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tp" ADD CONSTRAINT "tp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "alt_tiers" ADD CONSTRAINT "alt_tiers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "alt_tiers" ADD CONSTRAINT "alt_tiers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."alt"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "alt" ADD CONSTRAINT "alt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sel_options_rows" ADD CONSTRAINT "sel_options_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sel_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sel_options_ctas" ADD CONSTRAINT "sel_options_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sel_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sel_options" ADD CONSTRAINT "sel_options_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sel_options" ADD CONSTRAINT "sel_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sel" ADD CONSTRAINT "sel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ovl" ADD CONSTRAINT "ovl_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ptb_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ptb_tabs_stats" ADD CONSTRAINT "ptb_tabs_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ptb_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ptb_tabs" ADD CONSTRAINT "ptb_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ptb_tabs" ADD CONSTRAINT "ptb_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ptb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ptb" ADD CONSTRAINT "ptb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cb_views" ADD CONSTRAINT "cb_views_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cb_method" ADD CONSTRAINT "cb_method_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cb_stats" ADD CONSTRAINT "cb_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cb_ctas" ADD CONSTRAINT "cb_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cb" ADD CONSTRAINT "cb_before_image_id_media_id_fk" FOREIGN KEY ("before_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cb" ADD CONSTRAINT "cb_after_image_id_media_id_fk" FOREIGN KEY ("after_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cb" ADD CONSTRAINT "cb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tpa_paths_ctas" ADD CONSTRAINT "tpa_paths_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tpa_paths"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tpa_paths" ADD CONSTRAINT "tpa_paths_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tpa_paths" ADD CONSTRAINT "tpa_paths_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tpa"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tpa_ctas" ADD CONSTRAINT "tpa_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tpa"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tpa" ADD CONSTRAINT "tpa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rrw_items" ADD CONSTRAINT "rrw_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rrw"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rrw" ADD CONSTRAINT "rrw_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stb_ctas" ADD CONSTRAINT "stb_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stb_points" ADD CONSTRAINT "stb_points_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stb_points" ADD CONSTRAINT "stb_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stb" ADD CONSTRAINT "stb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rsc_cards" ADD CONSTRAINT "rsc_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rsc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rsc" ADD CONSTRAINT "rsc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ba_pairs_pins" ADD CONSTRAINT "ba_pairs_pins_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ba_pairs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ba_pairs_specs" ADD CONSTRAINT "ba_pairs_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ba_pairs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ba_pairs" ADD CONSTRAINT "ba_pairs_before_image_id_media_id_fk" FOREIGN KEY ("before_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ba_pairs" ADD CONSTRAINT "ba_pairs_after_image_id_media_id_fk" FOREIGN KEY ("after_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ba_pairs" ADD CONSTRAINT "ba_pairs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ba"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ba_ctas" ADD CONSTRAINT "ba_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ba"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ba" ADD CONSTRAINT "ba_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cta_ctas" ADD CONSTRAINT "cta_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cta" ADD CONSTRAINT "cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_v_ctas" ADD CONSTRAINT "_sh_v_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sh_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_v_stats" ADD CONSTRAINT "_sh_v_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sh_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_v" ADD CONSTRAINT "_sh_v_media_image_id_media_id_fk" FOREIGN KEY ("media_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sh_v" ADD CONSTRAINT "_sh_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pa_v_articles_points" ADD CONSTRAINT "_pa_v_articles_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pa_v_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pa_v_articles" ADD CONSTRAINT "_pa_v_articles_primary_image_id_media_id_fk" FOREIGN KEY ("primary_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pa_v_articles" ADD CONSTRAINT "_pa_v_articles_secondary_image_id_media_id_fk" FOREIGN KEY ("secondary_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pa_v_articles" ADD CONSTRAINT "_pa_v_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pa_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pa_v" ADD CONSTRAINT "_pa_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cmp_v_rows" ADD CONSTRAINT "_cmp_v_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cmp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cmp_v" ADD CONSTRAINT "_cmp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mod_v_modules" ADD CONSTRAINT "_mod_v_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_mod_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mod_v" ADD CONSTRAINT "_mod_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fgr_v_figures" ADD CONSTRAINT "_fgr_v_figures_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_fgr_v_figures" ADD CONSTRAINT "_fgr_v_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fgr_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fgr_v" ADD CONSTRAINT "_fgr_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_srw_v_stats" ADD CONSTRAINT "_srw_v_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_srw_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_srw_v" ADD CONSTRAINT "_srw_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_xs_v_cards" ADD CONSTRAINT "_xs_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_xs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_xs_v" ADD CONSTRAINT "_xs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_av_v_ctas" ADD CONSTRAINT "_av_v_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_av_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_av_v_pins" ADD CONSTRAINT "_av_v_pins_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_av_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_av_v_legend" ADD CONSTRAINT "_av_v_legend_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_av_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_av_v" ADD CONSTRAINT "_av_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_av_v" ADD CONSTRAINT "_av_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stp_v_steps" ADD CONSTRAINT "_stp_v_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stp_v_steps" ADD CONSTRAINT "_stp_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stp_v" ADD CONSTRAINT "_stp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cyc_v_beats" ADD CONSTRAINT "_cyc_v_beats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cyc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cyc_v" ADD CONSTRAINT "_cyc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stc_v_cards" ADD CONSTRAINT "_stc_v_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stc_v_cards" ADD CONSTRAINT "_stc_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stc_v" ADD CONSTRAINT "_stc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bnt_v_outputs" ADD CONSTRAINT "_bnt_v_outputs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_bnt_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bnt_v" ADD CONSTRAINT "_bnt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tcl_v_left_items" ADD CONSTRAINT "_tcl_v_left_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tcl_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tcl_v_right_items" ADD CONSTRAINT "_tcl_v_right_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tcl_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tcl_v" ADD CONSTRAINT "_tcl_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_prc_v_plans_includes" ADD CONSTRAINT "_prc_v_plans_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_prc_v_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_prc_v_plans" ADD CONSTRAINT "_prc_v_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_prc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_prc_v" ADD CONSTRAINT "_prc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_est_v_ctas" ADD CONSTRAINT "_est_v_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_est_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_est_v" ADD CONSTRAINT "_est_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cxf_v_topics" ADD CONSTRAINT "_cxf_v_topics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cxf_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cxf_v_sectors" ADD CONSTRAINT "_cxf_v_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cxf_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cxf_v_rail_rows" ADD CONSTRAINT "_cxf_v_rail_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cxf_v_rail"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cxf_v_rail" ADD CONSTRAINT "_cxf_v_rail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cxf_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cxf_v" ADD CONSTRAINT "_cxf_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pls_v" ADD CONSTRAINT "_pls_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pst_v_steps" ADD CONSTRAINT "_pst_v_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pst_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pst_v_trusted_by_customers" ADD CONSTRAINT "_pst_v_trusted_by_customers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pst_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pst_v" ADD CONSTRAINT "_pst_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tp_v_left_items" ADD CONSTRAINT "_tp_v_left_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tp_v_left_ctas" ADD CONSTRAINT "_tp_v_left_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tp_v_right_items" ADD CONSTRAINT "_tp_v_right_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tp_v_right_ctas" ADD CONSTRAINT "_tp_v_right_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tp_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tp_v" ADD CONSTRAINT "_tp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_alt_v_tiers" ADD CONSTRAINT "_alt_v_tiers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_alt_v_tiers" ADD CONSTRAINT "_alt_v_tiers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_alt_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_alt_v" ADD CONSTRAINT "_alt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sel_v_options_rows" ADD CONSTRAINT "_sel_v_options_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sel_v_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sel_v_options_ctas" ADD CONSTRAINT "_sel_v_options_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sel_v_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sel_v_options" ADD CONSTRAINT "_sel_v_options_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sel_v_options" ADD CONSTRAINT "_sel_v_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sel_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sel_v" ADD CONSTRAINT "_sel_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ovl_v" ADD CONSTRAINT "_ovl_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ptb_v_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ptb_v_tabs_stats" ADD CONSTRAINT "_ptb_v_tabs_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ptb_v_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ptb_v_tabs" ADD CONSTRAINT "_ptb_v_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ptb_v_tabs" ADD CONSTRAINT "_ptb_v_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ptb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ptb_v" ADD CONSTRAINT "_ptb_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cb_v_views" ADD CONSTRAINT "_cb_v_views_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cb_v_method" ADD CONSTRAINT "_cb_v_method_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cb_v_stats" ADD CONSTRAINT "_cb_v_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cb_v_ctas" ADD CONSTRAINT "_cb_v_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cb_v" ADD CONSTRAINT "_cb_v_before_image_id_media_id_fk" FOREIGN KEY ("before_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cb_v" ADD CONSTRAINT "_cb_v_after_image_id_media_id_fk" FOREIGN KEY ("after_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cb_v" ADD CONSTRAINT "_cb_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tpa_v_paths_ctas" ADD CONSTRAINT "_tpa_v_paths_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tpa_v_paths"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tpa_v_paths" ADD CONSTRAINT "_tpa_v_paths_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tpa_v_paths" ADD CONSTRAINT "_tpa_v_paths_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tpa_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tpa_v_ctas" ADD CONSTRAINT "_tpa_v_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tpa_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tpa_v" ADD CONSTRAINT "_tpa_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rrw_v_items" ADD CONSTRAINT "_rrw_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rrw_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rrw_v" ADD CONSTRAINT "_rrw_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stb_v_ctas" ADD CONSTRAINT "_stb_v_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stb_v_points" ADD CONSTRAINT "_stb_v_points_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stb_v_points" ADD CONSTRAINT "_stb_v_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stb_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stb_v" ADD CONSTRAINT "_stb_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rsc_v_cards" ADD CONSTRAINT "_rsc_v_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rsc_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rsc_v" ADD CONSTRAINT "_rsc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ba_v_pairs_pins" ADD CONSTRAINT "_ba_v_pairs_pins_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ba_v_pairs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ba_v_pairs_specs" ADD CONSTRAINT "_ba_v_pairs_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ba_v_pairs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ba_v_pairs" ADD CONSTRAINT "_ba_v_pairs_before_image_id_media_id_fk" FOREIGN KEY ("before_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ba_v_pairs" ADD CONSTRAINT "_ba_v_pairs_after_image_id_media_id_fk" FOREIGN KEY ("after_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ba_v_pairs" ADD CONSTRAINT "_ba_v_pairs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ba_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ba_v_ctas" ADD CONSTRAINT "_ba_v_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ba_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ba_v" ADD CONSTRAINT "_ba_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cta_v_ctas" ADD CONSTRAINT "_cta_v_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cta_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cta_v" ADD CONSTRAINT "_cta_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_og_image_id_media_id_fk" FOREIGN KEY ("version_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_author_id_authors_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_author_id_authors_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "authors" ADD CONSTRAINT "authors_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_topics_fk" FOREIGN KEY ("topics_id") REFERENCES "public"."topics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_enquiries_fk" FOREIGN KEY ("enquiries_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_children" ADD CONSTRAINT "navigation_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_actions" ADD CONSTRAINT "navigation_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_offices" ADD CONSTRAINT "footer_offices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_contacts" ADD CONSTRAINT "footer_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_policy_links" ADD CONSTRAINT "footer_policy_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumb_sizes_thumb_filename_idx" ON "media" USING btree ("sizes_thumb_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_wide_sizes_wide_filename_idx" ON "media" USING btree ("sizes_wide_filename");
  CREATE INDEX "sh_ctas_order_idx" ON "sh_ctas" USING btree ("_order");
  CREATE INDEX "sh_ctas_parent_id_idx" ON "sh_ctas" USING btree ("_parent_id");
  CREATE INDEX "sh_stats_order_idx" ON "sh_stats" USING btree ("_order");
  CREATE INDEX "sh_stats_parent_id_idx" ON "sh_stats" USING btree ("_parent_id");
  CREATE INDEX "sh_order_idx" ON "sh" USING btree ("_order");
  CREATE INDEX "sh_parent_id_idx" ON "sh" USING btree ("_parent_id");
  CREATE INDEX "sh_path_idx" ON "sh" USING btree ("_path");
  CREATE INDEX "sh_media_media_image_idx" ON "sh" USING btree ("media_image_id");
  CREATE INDEX "pa_articles_points_order_idx" ON "pa_articles_points" USING btree ("_order");
  CREATE INDEX "pa_articles_points_parent_id_idx" ON "pa_articles_points" USING btree ("_parent_id");
  CREATE INDEX "pa_articles_order_idx" ON "pa_articles" USING btree ("_order");
  CREATE INDEX "pa_articles_parent_id_idx" ON "pa_articles" USING btree ("_parent_id");
  CREATE INDEX "pa_articles_primary_primary_image_idx" ON "pa_articles" USING btree ("primary_image_id");
  CREATE INDEX "pa_articles_secondary_secondary_image_idx" ON "pa_articles" USING btree ("secondary_image_id");
  CREATE INDEX "pa_order_idx" ON "pa" USING btree ("_order");
  CREATE INDEX "pa_parent_id_idx" ON "pa" USING btree ("_parent_id");
  CREATE INDEX "pa_path_idx" ON "pa" USING btree ("_path");
  CREATE INDEX "cmp_rows_order_idx" ON "cmp_rows" USING btree ("_order");
  CREATE INDEX "cmp_rows_parent_id_idx" ON "cmp_rows" USING btree ("_parent_id");
  CREATE INDEX "cmp_order_idx" ON "cmp" USING btree ("_order");
  CREATE INDEX "cmp_parent_id_idx" ON "cmp" USING btree ("_parent_id");
  CREATE INDEX "cmp_path_idx" ON "cmp" USING btree ("_path");
  CREATE INDEX "mod_modules_order_idx" ON "mod_modules" USING btree ("_order");
  CREATE INDEX "mod_modules_parent_id_idx" ON "mod_modules" USING btree ("_parent_id");
  CREATE INDEX "mod_order_idx" ON "mod" USING btree ("_order");
  CREATE INDEX "mod_parent_id_idx" ON "mod" USING btree ("_parent_id");
  CREATE INDEX "mod_path_idx" ON "mod" USING btree ("_path");
  CREATE INDEX "fgr_figures_order_idx" ON "fgr_figures" USING btree ("_order");
  CREATE INDEX "fgr_figures_parent_id_idx" ON "fgr_figures" USING btree ("_parent_id");
  CREATE INDEX "fgr_figures_image_idx" ON "fgr_figures" USING btree ("image_id");
  CREATE INDEX "fgr_order_idx" ON "fgr" USING btree ("_order");
  CREATE INDEX "fgr_parent_id_idx" ON "fgr" USING btree ("_parent_id");
  CREATE INDEX "fgr_path_idx" ON "fgr" USING btree ("_path");
  CREATE INDEX "srw_stats_order_idx" ON "srw_stats" USING btree ("_order");
  CREATE INDEX "srw_stats_parent_id_idx" ON "srw_stats" USING btree ("_parent_id");
  CREATE INDEX "srw_order_idx" ON "srw" USING btree ("_order");
  CREATE INDEX "srw_parent_id_idx" ON "srw" USING btree ("_parent_id");
  CREATE INDEX "srw_path_idx" ON "srw" USING btree ("_path");
  CREATE INDEX "xs_cards_order_idx" ON "xs_cards" USING btree ("_order");
  CREATE INDEX "xs_cards_parent_id_idx" ON "xs_cards" USING btree ("_parent_id");
  CREATE INDEX "xs_order_idx" ON "xs" USING btree ("_order");
  CREATE INDEX "xs_parent_id_idx" ON "xs" USING btree ("_parent_id");
  CREATE INDEX "xs_path_idx" ON "xs" USING btree ("_path");
  CREATE INDEX "av_ctas_order_idx" ON "av_ctas" USING btree ("_order");
  CREATE INDEX "av_ctas_parent_id_idx" ON "av_ctas" USING btree ("_parent_id");
  CREATE INDEX "av_pins_order_idx" ON "av_pins" USING btree ("_order");
  CREATE INDEX "av_pins_parent_id_idx" ON "av_pins" USING btree ("_parent_id");
  CREATE INDEX "av_legend_order_idx" ON "av_legend" USING btree ("_order");
  CREATE INDEX "av_legend_parent_id_idx" ON "av_legend" USING btree ("_parent_id");
  CREATE INDEX "av_order_idx" ON "av" USING btree ("_order");
  CREATE INDEX "av_parent_id_idx" ON "av" USING btree ("_parent_id");
  CREATE INDEX "av_path_idx" ON "av" USING btree ("_path");
  CREATE INDEX "av_image_idx" ON "av" USING btree ("image_id");
  CREATE INDEX "stp_steps_order_idx" ON "stp_steps" USING btree ("_order");
  CREATE INDEX "stp_steps_parent_id_idx" ON "stp_steps" USING btree ("_parent_id");
  CREATE INDEX "stp_steps_image_idx" ON "stp_steps" USING btree ("image_id");
  CREATE INDEX "stp_order_idx" ON "stp" USING btree ("_order");
  CREATE INDEX "stp_parent_id_idx" ON "stp" USING btree ("_parent_id");
  CREATE INDEX "stp_path_idx" ON "stp" USING btree ("_path");
  CREATE INDEX "cyc_beats_order_idx" ON "cyc_beats" USING btree ("_order");
  CREATE INDEX "cyc_beats_parent_id_idx" ON "cyc_beats" USING btree ("_parent_id");
  CREATE INDEX "cyc_order_idx" ON "cyc" USING btree ("_order");
  CREATE INDEX "cyc_parent_id_idx" ON "cyc" USING btree ("_parent_id");
  CREATE INDEX "cyc_path_idx" ON "cyc" USING btree ("_path");
  CREATE INDEX "stc_cards_order_idx" ON "stc_cards" USING btree ("_order");
  CREATE INDEX "stc_cards_parent_id_idx" ON "stc_cards" USING btree ("_parent_id");
  CREATE INDEX "stc_cards_image_idx" ON "stc_cards" USING btree ("image_id");
  CREATE INDEX "stc_order_idx" ON "stc" USING btree ("_order");
  CREATE INDEX "stc_parent_id_idx" ON "stc" USING btree ("_parent_id");
  CREATE INDEX "stc_path_idx" ON "stc" USING btree ("_path");
  CREATE INDEX "bnt_outputs_order_idx" ON "bnt_outputs" USING btree ("_order");
  CREATE INDEX "bnt_outputs_parent_id_idx" ON "bnt_outputs" USING btree ("_parent_id");
  CREATE INDEX "bnt_order_idx" ON "bnt" USING btree ("_order");
  CREATE INDEX "bnt_parent_id_idx" ON "bnt" USING btree ("_parent_id");
  CREATE INDEX "bnt_path_idx" ON "bnt" USING btree ("_path");
  CREATE INDEX "tcl_left_items_order_idx" ON "tcl_left_items" USING btree ("_order");
  CREATE INDEX "tcl_left_items_parent_id_idx" ON "tcl_left_items" USING btree ("_parent_id");
  CREATE INDEX "tcl_right_items_order_idx" ON "tcl_right_items" USING btree ("_order");
  CREATE INDEX "tcl_right_items_parent_id_idx" ON "tcl_right_items" USING btree ("_parent_id");
  CREATE INDEX "tcl_order_idx" ON "tcl" USING btree ("_order");
  CREATE INDEX "tcl_parent_id_idx" ON "tcl" USING btree ("_parent_id");
  CREATE INDEX "tcl_path_idx" ON "tcl" USING btree ("_path");
  CREATE INDEX "prc_plans_includes_order_idx" ON "prc_plans_includes" USING btree ("_order");
  CREATE INDEX "prc_plans_includes_parent_id_idx" ON "prc_plans_includes" USING btree ("_parent_id");
  CREATE INDEX "prc_plans_order_idx" ON "prc_plans" USING btree ("_order");
  CREATE INDEX "prc_plans_parent_id_idx" ON "prc_plans" USING btree ("_parent_id");
  CREATE INDEX "prc_order_idx" ON "prc" USING btree ("_order");
  CREATE INDEX "prc_parent_id_idx" ON "prc" USING btree ("_parent_id");
  CREATE INDEX "prc_path_idx" ON "prc" USING btree ("_path");
  CREATE INDEX "est_ctas_order_idx" ON "est_ctas" USING btree ("_order");
  CREATE INDEX "est_ctas_parent_id_idx" ON "est_ctas" USING btree ("_parent_id");
  CREATE INDEX "est_order_idx" ON "est" USING btree ("_order");
  CREATE INDEX "est_parent_id_idx" ON "est" USING btree ("_parent_id");
  CREATE INDEX "est_path_idx" ON "est" USING btree ("_path");
  CREATE INDEX "cxf_topics_order_idx" ON "cxf_topics" USING btree ("_order");
  CREATE INDEX "cxf_topics_parent_id_idx" ON "cxf_topics" USING btree ("_parent_id");
  CREATE INDEX "cxf_sectors_order_idx" ON "cxf_sectors" USING btree ("_order");
  CREATE INDEX "cxf_sectors_parent_id_idx" ON "cxf_sectors" USING btree ("_parent_id");
  CREATE INDEX "cxf_rail_rows_order_idx" ON "cxf_rail_rows" USING btree ("_order");
  CREATE INDEX "cxf_rail_rows_parent_id_idx" ON "cxf_rail_rows" USING btree ("_parent_id");
  CREATE INDEX "cxf_rail_order_idx" ON "cxf_rail" USING btree ("_order");
  CREATE INDEX "cxf_rail_parent_id_idx" ON "cxf_rail" USING btree ("_parent_id");
  CREATE INDEX "cxf_order_idx" ON "cxf" USING btree ("_order");
  CREATE INDEX "cxf_parent_id_idx" ON "cxf" USING btree ("_parent_id");
  CREATE INDEX "cxf_path_idx" ON "cxf" USING btree ("_path");
  CREATE INDEX "pls_order_idx" ON "pls" USING btree ("_order");
  CREATE INDEX "pls_parent_id_idx" ON "pls" USING btree ("_parent_id");
  CREATE INDEX "pls_path_idx" ON "pls" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_ctas_order_idx" ON "pages_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_ctas_parent_id_idx" ON "pages_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_background_image_idx" ON "pages_blocks_hero" USING btree ("background_image_id");
  CREATE INDEX "pst_steps_order_idx" ON "pst_steps" USING btree ("_order");
  CREATE INDEX "pst_steps_parent_id_idx" ON "pst_steps" USING btree ("_parent_id");
  CREATE INDEX "pst_trusted_by_customers_order_idx" ON "pst_trusted_by_customers" USING btree ("_order");
  CREATE INDEX "pst_trusted_by_customers_parent_id_idx" ON "pst_trusted_by_customers" USING btree ("_parent_id");
  CREATE INDEX "pst_order_idx" ON "pst" USING btree ("_order");
  CREATE INDEX "pst_parent_id_idx" ON "pst" USING btree ("_parent_id");
  CREATE INDEX "pst_path_idx" ON "pst" USING btree ("_path");
  CREATE INDEX "tp_left_items_order_idx" ON "tp_left_items" USING btree ("_order");
  CREATE INDEX "tp_left_items_parent_id_idx" ON "tp_left_items" USING btree ("_parent_id");
  CREATE INDEX "tp_left_ctas_order_idx" ON "tp_left_ctas" USING btree ("_order");
  CREATE INDEX "tp_left_ctas_parent_id_idx" ON "tp_left_ctas" USING btree ("_parent_id");
  CREATE INDEX "tp_right_items_order_idx" ON "tp_right_items" USING btree ("_order");
  CREATE INDEX "tp_right_items_parent_id_idx" ON "tp_right_items" USING btree ("_parent_id");
  CREATE INDEX "tp_right_ctas_order_idx" ON "tp_right_ctas" USING btree ("_order");
  CREATE INDEX "tp_right_ctas_parent_id_idx" ON "tp_right_ctas" USING btree ("_parent_id");
  CREATE INDEX "tp_order_idx" ON "tp" USING btree ("_order");
  CREATE INDEX "tp_parent_id_idx" ON "tp" USING btree ("_parent_id");
  CREATE INDEX "tp_path_idx" ON "tp" USING btree ("_path");
  CREATE INDEX "alt_tiers_order_idx" ON "alt_tiers" USING btree ("_order");
  CREATE INDEX "alt_tiers_parent_id_idx" ON "alt_tiers" USING btree ("_parent_id");
  CREATE INDEX "alt_tiers_image_idx" ON "alt_tiers" USING btree ("image_id");
  CREATE INDEX "alt_order_idx" ON "alt" USING btree ("_order");
  CREATE INDEX "alt_parent_id_idx" ON "alt" USING btree ("_parent_id");
  CREATE INDEX "alt_path_idx" ON "alt" USING btree ("_path");
  CREATE INDEX "sel_options_rows_order_idx" ON "sel_options_rows" USING btree ("_order");
  CREATE INDEX "sel_options_rows_parent_id_idx" ON "sel_options_rows" USING btree ("_parent_id");
  CREATE INDEX "sel_options_ctas_order_idx" ON "sel_options_ctas" USING btree ("_order");
  CREATE INDEX "sel_options_ctas_parent_id_idx" ON "sel_options_ctas" USING btree ("_parent_id");
  CREATE INDEX "sel_options_order_idx" ON "sel_options" USING btree ("_order");
  CREATE INDEX "sel_options_parent_id_idx" ON "sel_options" USING btree ("_parent_id");
  CREATE INDEX "sel_options_media_idx" ON "sel_options" USING btree ("media_id");
  CREATE INDEX "sel_order_idx" ON "sel" USING btree ("_order");
  CREATE INDEX "sel_parent_id_idx" ON "sel" USING btree ("_parent_id");
  CREATE INDEX "sel_path_idx" ON "sel" USING btree ("_path");
  CREATE INDEX "ovl_order_idx" ON "ovl" USING btree ("_order");
  CREATE INDEX "ovl_parent_id_idx" ON "ovl" USING btree ("_parent_id");
  CREATE INDEX "ptb_tabs_stats_order_idx" ON "ptb_tabs_stats" USING btree ("_order");
  CREATE INDEX "ptb_tabs_stats_parent_id_idx" ON "ptb_tabs_stats" USING btree ("_parent_id");
  CREATE INDEX "ptb_tabs_order_idx" ON "ptb_tabs" USING btree ("_order");
  CREATE INDEX "ptb_tabs_parent_id_idx" ON "ptb_tabs" USING btree ("_parent_id");
  CREATE INDEX "ptb_tabs_image_idx" ON "ptb_tabs" USING btree ("image_id");
  CREATE INDEX "ptb_order_idx" ON "ptb" USING btree ("_order");
  CREATE INDEX "ptb_parent_id_idx" ON "ptb" USING btree ("_parent_id");
  CREATE INDEX "ptb_path_idx" ON "ptb" USING btree ("_path");
  CREATE INDEX "cb_views_order_idx" ON "cb_views" USING btree ("_order");
  CREATE INDEX "cb_views_parent_id_idx" ON "cb_views" USING btree ("_parent_id");
  CREATE INDEX "cb_method_order_idx" ON "cb_method" USING btree ("_order");
  CREATE INDEX "cb_method_parent_id_idx" ON "cb_method" USING btree ("_parent_id");
  CREATE INDEX "cb_stats_order_idx" ON "cb_stats" USING btree ("_order");
  CREATE INDEX "cb_stats_parent_id_idx" ON "cb_stats" USING btree ("_parent_id");
  CREATE INDEX "cb_ctas_order_idx" ON "cb_ctas" USING btree ("_order");
  CREATE INDEX "cb_ctas_parent_id_idx" ON "cb_ctas" USING btree ("_parent_id");
  CREATE INDEX "cb_order_idx" ON "cb" USING btree ("_order");
  CREATE INDEX "cb_parent_id_idx" ON "cb" USING btree ("_parent_id");
  CREATE INDEX "cb_path_idx" ON "cb" USING btree ("_path");
  CREATE INDEX "cb_before_before_image_idx" ON "cb" USING btree ("before_image_id");
  CREATE INDEX "cb_after_after_image_idx" ON "cb" USING btree ("after_image_id");
  CREATE INDEX "tpa_paths_ctas_order_idx" ON "tpa_paths_ctas" USING btree ("_order");
  CREATE INDEX "tpa_paths_ctas_parent_id_idx" ON "tpa_paths_ctas" USING btree ("_parent_id");
  CREATE INDEX "tpa_paths_order_idx" ON "tpa_paths" USING btree ("_order");
  CREATE INDEX "tpa_paths_parent_id_idx" ON "tpa_paths" USING btree ("_parent_id");
  CREATE INDEX "tpa_paths_image_idx" ON "tpa_paths" USING btree ("image_id");
  CREATE INDEX "tpa_ctas_order_idx" ON "tpa_ctas" USING btree ("_order");
  CREATE INDEX "tpa_ctas_parent_id_idx" ON "tpa_ctas" USING btree ("_parent_id");
  CREATE INDEX "tpa_order_idx" ON "tpa" USING btree ("_order");
  CREATE INDEX "tpa_parent_id_idx" ON "tpa" USING btree ("_parent_id");
  CREATE INDEX "tpa_path_idx" ON "tpa" USING btree ("_path");
  CREATE INDEX "rrw_items_order_idx" ON "rrw_items" USING btree ("_order");
  CREATE INDEX "rrw_items_parent_id_idx" ON "rrw_items" USING btree ("_parent_id");
  CREATE INDEX "rrw_order_idx" ON "rrw" USING btree ("_order");
  CREATE INDEX "rrw_parent_id_idx" ON "rrw" USING btree ("_parent_id");
  CREATE INDEX "rrw_path_idx" ON "rrw" USING btree ("_path");
  CREATE INDEX "stb_ctas_order_idx" ON "stb_ctas" USING btree ("_order");
  CREATE INDEX "stb_ctas_parent_id_idx" ON "stb_ctas" USING btree ("_parent_id");
  CREATE INDEX "stb_points_order_idx" ON "stb_points" USING btree ("_order");
  CREATE INDEX "stb_points_parent_id_idx" ON "stb_points" USING btree ("_parent_id");
  CREATE INDEX "stb_points_icon_idx" ON "stb_points" USING btree ("icon_id");
  CREATE INDEX "stb_order_idx" ON "stb" USING btree ("_order");
  CREATE INDEX "stb_parent_id_idx" ON "stb" USING btree ("_parent_id");
  CREATE INDEX "stb_path_idx" ON "stb" USING btree ("_path");
  CREATE INDEX "rsc_cards_order_idx" ON "rsc_cards" USING btree ("_order");
  CREATE INDEX "rsc_cards_parent_id_idx" ON "rsc_cards" USING btree ("_parent_id");
  CREATE INDEX "rsc_order_idx" ON "rsc" USING btree ("_order");
  CREATE INDEX "rsc_parent_id_idx" ON "rsc" USING btree ("_parent_id");
  CREATE INDEX "rsc_path_idx" ON "rsc" USING btree ("_path");
  CREATE INDEX "ba_pairs_pins_order_idx" ON "ba_pairs_pins" USING btree ("_order");
  CREATE INDEX "ba_pairs_pins_parent_id_idx" ON "ba_pairs_pins" USING btree ("_parent_id");
  CREATE INDEX "ba_pairs_specs_order_idx" ON "ba_pairs_specs" USING btree ("_order");
  CREATE INDEX "ba_pairs_specs_parent_id_idx" ON "ba_pairs_specs" USING btree ("_parent_id");
  CREATE INDEX "ba_pairs_order_idx" ON "ba_pairs" USING btree ("_order");
  CREATE INDEX "ba_pairs_parent_id_idx" ON "ba_pairs" USING btree ("_parent_id");
  CREATE INDEX "ba_pairs_before_image_idx" ON "ba_pairs" USING btree ("before_image_id");
  CREATE INDEX "ba_pairs_after_image_idx" ON "ba_pairs" USING btree ("after_image_id");
  CREATE INDEX "ba_ctas_order_idx" ON "ba_ctas" USING btree ("_order");
  CREATE INDEX "ba_ctas_parent_id_idx" ON "ba_ctas" USING btree ("_parent_id");
  CREATE INDEX "ba_order_idx" ON "ba" USING btree ("_order");
  CREATE INDEX "ba_parent_id_idx" ON "ba" USING btree ("_parent_id");
  CREATE INDEX "ba_path_idx" ON "ba" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "cta_ctas_order_idx" ON "cta_ctas" USING btree ("_order");
  CREATE INDEX "cta_ctas_parent_id_idx" ON "cta_ctas" USING btree ("_parent_id");
  CREATE INDEX "cta_order_idx" ON "cta" USING btree ("_order");
  CREATE INDEX "cta_parent_id_idx" ON "cta" USING btree ("_parent_id");
  CREATE INDEX "cta_path_idx" ON "cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_og_image_idx" ON "pages" USING btree ("og_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_faqs_id_idx" ON "pages_rels" USING btree ("faqs_id");
  CREATE INDEX "_sh_v_ctas_order_idx" ON "_sh_v_ctas" USING btree ("_order");
  CREATE INDEX "_sh_v_ctas_parent_id_idx" ON "_sh_v_ctas" USING btree ("_parent_id");
  CREATE INDEX "_sh_v_stats_order_idx" ON "_sh_v_stats" USING btree ("_order");
  CREATE INDEX "_sh_v_stats_parent_id_idx" ON "_sh_v_stats" USING btree ("_parent_id");
  CREATE INDEX "_sh_v_order_idx" ON "_sh_v" USING btree ("_order");
  CREATE INDEX "_sh_v_parent_id_idx" ON "_sh_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_v_path_idx" ON "_sh_v" USING btree ("_path");
  CREATE INDEX "_sh_v_media_media_image_idx" ON "_sh_v" USING btree ("media_image_id");
  CREATE INDEX "_pa_v_articles_points_order_idx" ON "_pa_v_articles_points" USING btree ("_order");
  CREATE INDEX "_pa_v_articles_points_parent_id_idx" ON "_pa_v_articles_points" USING btree ("_parent_id");
  CREATE INDEX "_pa_v_articles_order_idx" ON "_pa_v_articles" USING btree ("_order");
  CREATE INDEX "_pa_v_articles_parent_id_idx" ON "_pa_v_articles" USING btree ("_parent_id");
  CREATE INDEX "_pa_v_articles_primary_primary_image_idx" ON "_pa_v_articles" USING btree ("primary_image_id");
  CREATE INDEX "_pa_v_articles_secondary_secondary_image_idx" ON "_pa_v_articles" USING btree ("secondary_image_id");
  CREATE INDEX "_pa_v_order_idx" ON "_pa_v" USING btree ("_order");
  CREATE INDEX "_pa_v_parent_id_idx" ON "_pa_v" USING btree ("_parent_id");
  CREATE INDEX "_pa_v_path_idx" ON "_pa_v" USING btree ("_path");
  CREATE INDEX "_cmp_v_rows_order_idx" ON "_cmp_v_rows" USING btree ("_order");
  CREATE INDEX "_cmp_v_rows_parent_id_idx" ON "_cmp_v_rows" USING btree ("_parent_id");
  CREATE INDEX "_cmp_v_order_idx" ON "_cmp_v" USING btree ("_order");
  CREATE INDEX "_cmp_v_parent_id_idx" ON "_cmp_v" USING btree ("_parent_id");
  CREATE INDEX "_cmp_v_path_idx" ON "_cmp_v" USING btree ("_path");
  CREATE INDEX "_mod_v_modules_order_idx" ON "_mod_v_modules" USING btree ("_order");
  CREATE INDEX "_mod_v_modules_parent_id_idx" ON "_mod_v_modules" USING btree ("_parent_id");
  CREATE INDEX "_mod_v_order_idx" ON "_mod_v" USING btree ("_order");
  CREATE INDEX "_mod_v_parent_id_idx" ON "_mod_v" USING btree ("_parent_id");
  CREATE INDEX "_mod_v_path_idx" ON "_mod_v" USING btree ("_path");
  CREATE INDEX "_fgr_v_figures_order_idx" ON "_fgr_v_figures" USING btree ("_order");
  CREATE INDEX "_fgr_v_figures_parent_id_idx" ON "_fgr_v_figures" USING btree ("_parent_id");
  CREATE INDEX "_fgr_v_figures_image_idx" ON "_fgr_v_figures" USING btree ("image_id");
  CREATE INDEX "_fgr_v_order_idx" ON "_fgr_v" USING btree ("_order");
  CREATE INDEX "_fgr_v_parent_id_idx" ON "_fgr_v" USING btree ("_parent_id");
  CREATE INDEX "_fgr_v_path_idx" ON "_fgr_v" USING btree ("_path");
  CREATE INDEX "_srw_v_stats_order_idx" ON "_srw_v_stats" USING btree ("_order");
  CREATE INDEX "_srw_v_stats_parent_id_idx" ON "_srw_v_stats" USING btree ("_parent_id");
  CREATE INDEX "_srw_v_order_idx" ON "_srw_v" USING btree ("_order");
  CREATE INDEX "_srw_v_parent_id_idx" ON "_srw_v" USING btree ("_parent_id");
  CREATE INDEX "_srw_v_path_idx" ON "_srw_v" USING btree ("_path");
  CREATE INDEX "_xs_v_cards_order_idx" ON "_xs_v_cards" USING btree ("_order");
  CREATE INDEX "_xs_v_cards_parent_id_idx" ON "_xs_v_cards" USING btree ("_parent_id");
  CREATE INDEX "_xs_v_order_idx" ON "_xs_v" USING btree ("_order");
  CREATE INDEX "_xs_v_parent_id_idx" ON "_xs_v" USING btree ("_parent_id");
  CREATE INDEX "_xs_v_path_idx" ON "_xs_v" USING btree ("_path");
  CREATE INDEX "_av_v_ctas_order_idx" ON "_av_v_ctas" USING btree ("_order");
  CREATE INDEX "_av_v_ctas_parent_id_idx" ON "_av_v_ctas" USING btree ("_parent_id");
  CREATE INDEX "_av_v_pins_order_idx" ON "_av_v_pins" USING btree ("_order");
  CREATE INDEX "_av_v_pins_parent_id_idx" ON "_av_v_pins" USING btree ("_parent_id");
  CREATE INDEX "_av_v_legend_order_idx" ON "_av_v_legend" USING btree ("_order");
  CREATE INDEX "_av_v_legend_parent_id_idx" ON "_av_v_legend" USING btree ("_parent_id");
  CREATE INDEX "_av_v_order_idx" ON "_av_v" USING btree ("_order");
  CREATE INDEX "_av_v_parent_id_idx" ON "_av_v" USING btree ("_parent_id");
  CREATE INDEX "_av_v_path_idx" ON "_av_v" USING btree ("_path");
  CREATE INDEX "_av_v_image_idx" ON "_av_v" USING btree ("image_id");
  CREATE INDEX "_stp_v_steps_order_idx" ON "_stp_v_steps" USING btree ("_order");
  CREATE INDEX "_stp_v_steps_parent_id_idx" ON "_stp_v_steps" USING btree ("_parent_id");
  CREATE INDEX "_stp_v_steps_image_idx" ON "_stp_v_steps" USING btree ("image_id");
  CREATE INDEX "_stp_v_order_idx" ON "_stp_v" USING btree ("_order");
  CREATE INDEX "_stp_v_parent_id_idx" ON "_stp_v" USING btree ("_parent_id");
  CREATE INDEX "_stp_v_path_idx" ON "_stp_v" USING btree ("_path");
  CREATE INDEX "_cyc_v_beats_order_idx" ON "_cyc_v_beats" USING btree ("_order");
  CREATE INDEX "_cyc_v_beats_parent_id_idx" ON "_cyc_v_beats" USING btree ("_parent_id");
  CREATE INDEX "_cyc_v_order_idx" ON "_cyc_v" USING btree ("_order");
  CREATE INDEX "_cyc_v_parent_id_idx" ON "_cyc_v" USING btree ("_parent_id");
  CREATE INDEX "_cyc_v_path_idx" ON "_cyc_v" USING btree ("_path");
  CREATE INDEX "_stc_v_cards_order_idx" ON "_stc_v_cards" USING btree ("_order");
  CREATE INDEX "_stc_v_cards_parent_id_idx" ON "_stc_v_cards" USING btree ("_parent_id");
  CREATE INDEX "_stc_v_cards_image_idx" ON "_stc_v_cards" USING btree ("image_id");
  CREATE INDEX "_stc_v_order_idx" ON "_stc_v" USING btree ("_order");
  CREATE INDEX "_stc_v_parent_id_idx" ON "_stc_v" USING btree ("_parent_id");
  CREATE INDEX "_stc_v_path_idx" ON "_stc_v" USING btree ("_path");
  CREATE INDEX "_bnt_v_outputs_order_idx" ON "_bnt_v_outputs" USING btree ("_order");
  CREATE INDEX "_bnt_v_outputs_parent_id_idx" ON "_bnt_v_outputs" USING btree ("_parent_id");
  CREATE INDEX "_bnt_v_order_idx" ON "_bnt_v" USING btree ("_order");
  CREATE INDEX "_bnt_v_parent_id_idx" ON "_bnt_v" USING btree ("_parent_id");
  CREATE INDEX "_bnt_v_path_idx" ON "_bnt_v" USING btree ("_path");
  CREATE INDEX "_tcl_v_left_items_order_idx" ON "_tcl_v_left_items" USING btree ("_order");
  CREATE INDEX "_tcl_v_left_items_parent_id_idx" ON "_tcl_v_left_items" USING btree ("_parent_id");
  CREATE INDEX "_tcl_v_right_items_order_idx" ON "_tcl_v_right_items" USING btree ("_order");
  CREATE INDEX "_tcl_v_right_items_parent_id_idx" ON "_tcl_v_right_items" USING btree ("_parent_id");
  CREATE INDEX "_tcl_v_order_idx" ON "_tcl_v" USING btree ("_order");
  CREATE INDEX "_tcl_v_parent_id_idx" ON "_tcl_v" USING btree ("_parent_id");
  CREATE INDEX "_tcl_v_path_idx" ON "_tcl_v" USING btree ("_path");
  CREATE INDEX "_prc_v_plans_includes_order_idx" ON "_prc_v_plans_includes" USING btree ("_order");
  CREATE INDEX "_prc_v_plans_includes_parent_id_idx" ON "_prc_v_plans_includes" USING btree ("_parent_id");
  CREATE INDEX "_prc_v_plans_order_idx" ON "_prc_v_plans" USING btree ("_order");
  CREATE INDEX "_prc_v_plans_parent_id_idx" ON "_prc_v_plans" USING btree ("_parent_id");
  CREATE INDEX "_prc_v_order_idx" ON "_prc_v" USING btree ("_order");
  CREATE INDEX "_prc_v_parent_id_idx" ON "_prc_v" USING btree ("_parent_id");
  CREATE INDEX "_prc_v_path_idx" ON "_prc_v" USING btree ("_path");
  CREATE INDEX "_est_v_ctas_order_idx" ON "_est_v_ctas" USING btree ("_order");
  CREATE INDEX "_est_v_ctas_parent_id_idx" ON "_est_v_ctas" USING btree ("_parent_id");
  CREATE INDEX "_est_v_order_idx" ON "_est_v" USING btree ("_order");
  CREATE INDEX "_est_v_parent_id_idx" ON "_est_v" USING btree ("_parent_id");
  CREATE INDEX "_est_v_path_idx" ON "_est_v" USING btree ("_path");
  CREATE INDEX "_cxf_v_topics_order_idx" ON "_cxf_v_topics" USING btree ("_order");
  CREATE INDEX "_cxf_v_topics_parent_id_idx" ON "_cxf_v_topics" USING btree ("_parent_id");
  CREATE INDEX "_cxf_v_sectors_order_idx" ON "_cxf_v_sectors" USING btree ("_order");
  CREATE INDEX "_cxf_v_sectors_parent_id_idx" ON "_cxf_v_sectors" USING btree ("_parent_id");
  CREATE INDEX "_cxf_v_rail_rows_order_idx" ON "_cxf_v_rail_rows" USING btree ("_order");
  CREATE INDEX "_cxf_v_rail_rows_parent_id_idx" ON "_cxf_v_rail_rows" USING btree ("_parent_id");
  CREATE INDEX "_cxf_v_rail_order_idx" ON "_cxf_v_rail" USING btree ("_order");
  CREATE INDEX "_cxf_v_rail_parent_id_idx" ON "_cxf_v_rail" USING btree ("_parent_id");
  CREATE INDEX "_cxf_v_order_idx" ON "_cxf_v" USING btree ("_order");
  CREATE INDEX "_cxf_v_parent_id_idx" ON "_cxf_v" USING btree ("_parent_id");
  CREATE INDEX "_cxf_v_path_idx" ON "_cxf_v" USING btree ("_path");
  CREATE INDEX "_pls_v_order_idx" ON "_pls_v" USING btree ("_order");
  CREATE INDEX "_pls_v_parent_id_idx" ON "_pls_v" USING btree ("_parent_id");
  CREATE INDEX "_pls_v_path_idx" ON "_pls_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_ctas_order_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_ctas_parent_id_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_background_image_idx" ON "_pages_v_blocks_hero" USING btree ("background_image_id");
  CREATE INDEX "_pst_v_steps_order_idx" ON "_pst_v_steps" USING btree ("_order");
  CREATE INDEX "_pst_v_steps_parent_id_idx" ON "_pst_v_steps" USING btree ("_parent_id");
  CREATE INDEX "_pst_v_trusted_by_customers_order_idx" ON "_pst_v_trusted_by_customers" USING btree ("_order");
  CREATE INDEX "_pst_v_trusted_by_customers_parent_id_idx" ON "_pst_v_trusted_by_customers" USING btree ("_parent_id");
  CREATE INDEX "_pst_v_order_idx" ON "_pst_v" USING btree ("_order");
  CREATE INDEX "_pst_v_parent_id_idx" ON "_pst_v" USING btree ("_parent_id");
  CREATE INDEX "_pst_v_path_idx" ON "_pst_v" USING btree ("_path");
  CREATE INDEX "_tp_v_left_items_order_idx" ON "_tp_v_left_items" USING btree ("_order");
  CREATE INDEX "_tp_v_left_items_parent_id_idx" ON "_tp_v_left_items" USING btree ("_parent_id");
  CREATE INDEX "_tp_v_left_ctas_order_idx" ON "_tp_v_left_ctas" USING btree ("_order");
  CREATE INDEX "_tp_v_left_ctas_parent_id_idx" ON "_tp_v_left_ctas" USING btree ("_parent_id");
  CREATE INDEX "_tp_v_right_items_order_idx" ON "_tp_v_right_items" USING btree ("_order");
  CREATE INDEX "_tp_v_right_items_parent_id_idx" ON "_tp_v_right_items" USING btree ("_parent_id");
  CREATE INDEX "_tp_v_right_ctas_order_idx" ON "_tp_v_right_ctas" USING btree ("_order");
  CREATE INDEX "_tp_v_right_ctas_parent_id_idx" ON "_tp_v_right_ctas" USING btree ("_parent_id");
  CREATE INDEX "_tp_v_order_idx" ON "_tp_v" USING btree ("_order");
  CREATE INDEX "_tp_v_parent_id_idx" ON "_tp_v" USING btree ("_parent_id");
  CREATE INDEX "_tp_v_path_idx" ON "_tp_v" USING btree ("_path");
  CREATE INDEX "_alt_v_tiers_order_idx" ON "_alt_v_tiers" USING btree ("_order");
  CREATE INDEX "_alt_v_tiers_parent_id_idx" ON "_alt_v_tiers" USING btree ("_parent_id");
  CREATE INDEX "_alt_v_tiers_image_idx" ON "_alt_v_tiers" USING btree ("image_id");
  CREATE INDEX "_alt_v_order_idx" ON "_alt_v" USING btree ("_order");
  CREATE INDEX "_alt_v_parent_id_idx" ON "_alt_v" USING btree ("_parent_id");
  CREATE INDEX "_alt_v_path_idx" ON "_alt_v" USING btree ("_path");
  CREATE INDEX "_sel_v_options_rows_order_idx" ON "_sel_v_options_rows" USING btree ("_order");
  CREATE INDEX "_sel_v_options_rows_parent_id_idx" ON "_sel_v_options_rows" USING btree ("_parent_id");
  CREATE INDEX "_sel_v_options_ctas_order_idx" ON "_sel_v_options_ctas" USING btree ("_order");
  CREATE INDEX "_sel_v_options_ctas_parent_id_idx" ON "_sel_v_options_ctas" USING btree ("_parent_id");
  CREATE INDEX "_sel_v_options_order_idx" ON "_sel_v_options" USING btree ("_order");
  CREATE INDEX "_sel_v_options_parent_id_idx" ON "_sel_v_options" USING btree ("_parent_id");
  CREATE INDEX "_sel_v_options_media_idx" ON "_sel_v_options" USING btree ("media_id");
  CREATE INDEX "_sel_v_order_idx" ON "_sel_v" USING btree ("_order");
  CREATE INDEX "_sel_v_parent_id_idx" ON "_sel_v" USING btree ("_parent_id");
  CREATE INDEX "_sel_v_path_idx" ON "_sel_v" USING btree ("_path");
  CREATE INDEX "_ovl_v_order_idx" ON "_ovl_v" USING btree ("_order");
  CREATE INDEX "_ovl_v_parent_id_idx" ON "_ovl_v" USING btree ("_parent_id");
  CREATE INDEX "_ptb_v_tabs_stats_order_idx" ON "_ptb_v_tabs_stats" USING btree ("_order");
  CREATE INDEX "_ptb_v_tabs_stats_parent_id_idx" ON "_ptb_v_tabs_stats" USING btree ("_parent_id");
  CREATE INDEX "_ptb_v_tabs_order_idx" ON "_ptb_v_tabs" USING btree ("_order");
  CREATE INDEX "_ptb_v_tabs_parent_id_idx" ON "_ptb_v_tabs" USING btree ("_parent_id");
  CREATE INDEX "_ptb_v_tabs_image_idx" ON "_ptb_v_tabs" USING btree ("image_id");
  CREATE INDEX "_ptb_v_order_idx" ON "_ptb_v" USING btree ("_order");
  CREATE INDEX "_ptb_v_parent_id_idx" ON "_ptb_v" USING btree ("_parent_id");
  CREATE INDEX "_ptb_v_path_idx" ON "_ptb_v" USING btree ("_path");
  CREATE INDEX "_cb_v_views_order_idx" ON "_cb_v_views" USING btree ("_order");
  CREATE INDEX "_cb_v_views_parent_id_idx" ON "_cb_v_views" USING btree ("_parent_id");
  CREATE INDEX "_cb_v_method_order_idx" ON "_cb_v_method" USING btree ("_order");
  CREATE INDEX "_cb_v_method_parent_id_idx" ON "_cb_v_method" USING btree ("_parent_id");
  CREATE INDEX "_cb_v_stats_order_idx" ON "_cb_v_stats" USING btree ("_order");
  CREATE INDEX "_cb_v_stats_parent_id_idx" ON "_cb_v_stats" USING btree ("_parent_id");
  CREATE INDEX "_cb_v_ctas_order_idx" ON "_cb_v_ctas" USING btree ("_order");
  CREATE INDEX "_cb_v_ctas_parent_id_idx" ON "_cb_v_ctas" USING btree ("_parent_id");
  CREATE INDEX "_cb_v_order_idx" ON "_cb_v" USING btree ("_order");
  CREATE INDEX "_cb_v_parent_id_idx" ON "_cb_v" USING btree ("_parent_id");
  CREATE INDEX "_cb_v_path_idx" ON "_cb_v" USING btree ("_path");
  CREATE INDEX "_cb_v_before_before_image_idx" ON "_cb_v" USING btree ("before_image_id");
  CREATE INDEX "_cb_v_after_after_image_idx" ON "_cb_v" USING btree ("after_image_id");
  CREATE INDEX "_tpa_v_paths_ctas_order_idx" ON "_tpa_v_paths_ctas" USING btree ("_order");
  CREATE INDEX "_tpa_v_paths_ctas_parent_id_idx" ON "_tpa_v_paths_ctas" USING btree ("_parent_id");
  CREATE INDEX "_tpa_v_paths_order_idx" ON "_tpa_v_paths" USING btree ("_order");
  CREATE INDEX "_tpa_v_paths_parent_id_idx" ON "_tpa_v_paths" USING btree ("_parent_id");
  CREATE INDEX "_tpa_v_paths_image_idx" ON "_tpa_v_paths" USING btree ("image_id");
  CREATE INDEX "_tpa_v_ctas_order_idx" ON "_tpa_v_ctas" USING btree ("_order");
  CREATE INDEX "_tpa_v_ctas_parent_id_idx" ON "_tpa_v_ctas" USING btree ("_parent_id");
  CREATE INDEX "_tpa_v_order_idx" ON "_tpa_v" USING btree ("_order");
  CREATE INDEX "_tpa_v_parent_id_idx" ON "_tpa_v" USING btree ("_parent_id");
  CREATE INDEX "_tpa_v_path_idx" ON "_tpa_v" USING btree ("_path");
  CREATE INDEX "_rrw_v_items_order_idx" ON "_rrw_v_items" USING btree ("_order");
  CREATE INDEX "_rrw_v_items_parent_id_idx" ON "_rrw_v_items" USING btree ("_parent_id");
  CREATE INDEX "_rrw_v_order_idx" ON "_rrw_v" USING btree ("_order");
  CREATE INDEX "_rrw_v_parent_id_idx" ON "_rrw_v" USING btree ("_parent_id");
  CREATE INDEX "_rrw_v_path_idx" ON "_rrw_v" USING btree ("_path");
  CREATE INDEX "_stb_v_ctas_order_idx" ON "_stb_v_ctas" USING btree ("_order");
  CREATE INDEX "_stb_v_ctas_parent_id_idx" ON "_stb_v_ctas" USING btree ("_parent_id");
  CREATE INDEX "_stb_v_points_order_idx" ON "_stb_v_points" USING btree ("_order");
  CREATE INDEX "_stb_v_points_parent_id_idx" ON "_stb_v_points" USING btree ("_parent_id");
  CREATE INDEX "_stb_v_points_icon_idx" ON "_stb_v_points" USING btree ("icon_id");
  CREATE INDEX "_stb_v_order_idx" ON "_stb_v" USING btree ("_order");
  CREATE INDEX "_stb_v_parent_id_idx" ON "_stb_v" USING btree ("_parent_id");
  CREATE INDEX "_stb_v_path_idx" ON "_stb_v" USING btree ("_path");
  CREATE INDEX "_rsc_v_cards_order_idx" ON "_rsc_v_cards" USING btree ("_order");
  CREATE INDEX "_rsc_v_cards_parent_id_idx" ON "_rsc_v_cards" USING btree ("_parent_id");
  CREATE INDEX "_rsc_v_order_idx" ON "_rsc_v" USING btree ("_order");
  CREATE INDEX "_rsc_v_parent_id_idx" ON "_rsc_v" USING btree ("_parent_id");
  CREATE INDEX "_rsc_v_path_idx" ON "_rsc_v" USING btree ("_path");
  CREATE INDEX "_ba_v_pairs_pins_order_idx" ON "_ba_v_pairs_pins" USING btree ("_order");
  CREATE INDEX "_ba_v_pairs_pins_parent_id_idx" ON "_ba_v_pairs_pins" USING btree ("_parent_id");
  CREATE INDEX "_ba_v_pairs_specs_order_idx" ON "_ba_v_pairs_specs" USING btree ("_order");
  CREATE INDEX "_ba_v_pairs_specs_parent_id_idx" ON "_ba_v_pairs_specs" USING btree ("_parent_id");
  CREATE INDEX "_ba_v_pairs_order_idx" ON "_ba_v_pairs" USING btree ("_order");
  CREATE INDEX "_ba_v_pairs_parent_id_idx" ON "_ba_v_pairs" USING btree ("_parent_id");
  CREATE INDEX "_ba_v_pairs_before_image_idx" ON "_ba_v_pairs" USING btree ("before_image_id");
  CREATE INDEX "_ba_v_pairs_after_image_idx" ON "_ba_v_pairs" USING btree ("after_image_id");
  CREATE INDEX "_ba_v_ctas_order_idx" ON "_ba_v_ctas" USING btree ("_order");
  CREATE INDEX "_ba_v_ctas_parent_id_idx" ON "_ba_v_ctas" USING btree ("_parent_id");
  CREATE INDEX "_ba_v_order_idx" ON "_ba_v" USING btree ("_order");
  CREATE INDEX "_ba_v_parent_id_idx" ON "_ba_v" USING btree ("_parent_id");
  CREATE INDEX "_ba_v_path_idx" ON "_ba_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_cta_v_ctas_order_idx" ON "_cta_v_ctas" USING btree ("_order");
  CREATE INDEX "_cta_v_ctas_parent_id_idx" ON "_cta_v_ctas" USING btree ("_parent_id");
  CREATE INDEX "_cta_v_order_idx" ON "_cta_v" USING btree ("_order");
  CREATE INDEX "_cta_v_parent_id_idx" ON "_cta_v" USING btree ("_parent_id");
  CREATE INDEX "_cta_v_path_idx" ON "_cta_v" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_og_image_idx" ON "_pages_v" USING btree ("version_og_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_faqs_id_idx" ON "_pages_v_rels" USING btree ("faqs_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_cover_image_idx" ON "posts" USING btree ("cover_image_id");
  CREATE INDEX "posts_topic_idx" ON "posts" USING btree ("topic_id");
  CREATE INDEX "posts_author_idx" ON "posts" USING btree ("author_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_cover_image_idx" ON "_posts_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_posts_v_version_version_topic_idx" ON "_posts_v" USING btree ("version_topic_id");
  CREATE INDEX "_posts_v_version_version_author_idx" ON "_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "authors_photo_idx" ON "authors" USING btree ("photo_id");
  CREATE INDEX "authors_updated_at_idx" ON "authors" USING btree ("updated_at");
  CREATE INDEX "authors_created_at_idx" ON "authors" USING btree ("created_at");
  CREATE UNIQUE INDEX "topics_slug_idx" ON "topics" USING btree ("slug");
  CREATE INDEX "topics_updated_at_idx" ON "topics" USING btree ("updated_at");
  CREATE INDEX "topics_created_at_idx" ON "topics" USING btree ("created_at");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "enquiries_updated_at_idx" ON "enquiries" USING btree ("updated_at");
  CREATE INDEX "enquiries_created_at_idx" ON "enquiries" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_authors_id_idx" ON "payload_locked_documents_rels" USING btree ("authors_id");
  CREATE INDEX "payload_locked_documents_rels_topics_id_idx" ON "payload_locked_documents_rels" USING btree ("topics_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_enquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("enquiries_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "navigation_items_children_order_idx" ON "navigation_items_children" USING btree ("_order");
  CREATE INDEX "navigation_items_children_parent_id_idx" ON "navigation_items_children" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_actions_order_idx" ON "navigation_actions" USING btree ("_order");
  CREATE INDEX "navigation_actions_parent_id_idx" ON "navigation_actions" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE INDEX "footer_offices_order_idx" ON "footer_offices" USING btree ("_order");
  CREATE INDEX "footer_offices_parent_id_idx" ON "footer_offices" USING btree ("_parent_id");
  CREATE INDEX "footer_contacts_order_idx" ON "footer_contacts" USING btree ("_order");
  CREATE INDEX "footer_contacts_parent_id_idx" ON "footer_contacts" USING btree ("_parent_id");
  CREATE INDEX "footer_policy_links_order_idx" ON "footer_policy_links" USING btree ("_order");
  CREATE INDEX "footer_policy_links_parent_id_idx" ON "footer_policy_links" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "sh_ctas" CASCADE;
  DROP TABLE "sh_stats" CASCADE;
  DROP TABLE "sh" CASCADE;
  DROP TABLE "pa_articles_points" CASCADE;
  DROP TABLE "pa_articles" CASCADE;
  DROP TABLE "pa" CASCADE;
  DROP TABLE "cmp_rows" CASCADE;
  DROP TABLE "cmp" CASCADE;
  DROP TABLE "mod_modules" CASCADE;
  DROP TABLE "mod" CASCADE;
  DROP TABLE "fgr_figures" CASCADE;
  DROP TABLE "fgr" CASCADE;
  DROP TABLE "srw_stats" CASCADE;
  DROP TABLE "srw" CASCADE;
  DROP TABLE "xs_cards" CASCADE;
  DROP TABLE "xs" CASCADE;
  DROP TABLE "av_ctas" CASCADE;
  DROP TABLE "av_pins" CASCADE;
  DROP TABLE "av_legend" CASCADE;
  DROP TABLE "av" CASCADE;
  DROP TABLE "stp_steps" CASCADE;
  DROP TABLE "stp" CASCADE;
  DROP TABLE "cyc_beats" CASCADE;
  DROP TABLE "cyc" CASCADE;
  DROP TABLE "stc_cards" CASCADE;
  DROP TABLE "stc" CASCADE;
  DROP TABLE "bnt_outputs" CASCADE;
  DROP TABLE "bnt" CASCADE;
  DROP TABLE "tcl_left_items" CASCADE;
  DROP TABLE "tcl_right_items" CASCADE;
  DROP TABLE "tcl" CASCADE;
  DROP TABLE "prc_plans_includes" CASCADE;
  DROP TABLE "prc_plans" CASCADE;
  DROP TABLE "prc" CASCADE;
  DROP TABLE "est_ctas" CASCADE;
  DROP TABLE "est" CASCADE;
  DROP TABLE "cxf_topics" CASCADE;
  DROP TABLE "cxf_sectors" CASCADE;
  DROP TABLE "cxf_rail_rows" CASCADE;
  DROP TABLE "cxf_rail" CASCADE;
  DROP TABLE "cxf" CASCADE;
  DROP TABLE "pls" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_hero_ctas" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pst_steps" CASCADE;
  DROP TABLE "pst_trusted_by_customers" CASCADE;
  DROP TABLE "pst" CASCADE;
  DROP TABLE "tp_left_items" CASCADE;
  DROP TABLE "tp_left_ctas" CASCADE;
  DROP TABLE "tp_right_items" CASCADE;
  DROP TABLE "tp_right_ctas" CASCADE;
  DROP TABLE "tp" CASCADE;
  DROP TABLE "alt_tiers" CASCADE;
  DROP TABLE "alt" CASCADE;
  DROP TABLE "sel_options_rows" CASCADE;
  DROP TABLE "sel_options_ctas" CASCADE;
  DROP TABLE "sel_options" CASCADE;
  DROP TABLE "sel" CASCADE;
  DROP TABLE "ovl" CASCADE;
  DROP TABLE "ptb_tabs_stats" CASCADE;
  DROP TABLE "ptb_tabs" CASCADE;
  DROP TABLE "ptb" CASCADE;
  DROP TABLE "cb_views" CASCADE;
  DROP TABLE "cb_method" CASCADE;
  DROP TABLE "cb_stats" CASCADE;
  DROP TABLE "cb_ctas" CASCADE;
  DROP TABLE "cb" CASCADE;
  DROP TABLE "tpa_paths_ctas" CASCADE;
  DROP TABLE "tpa_paths" CASCADE;
  DROP TABLE "tpa_ctas" CASCADE;
  DROP TABLE "tpa" CASCADE;
  DROP TABLE "rrw_items" CASCADE;
  DROP TABLE "rrw" CASCADE;
  DROP TABLE "stb_ctas" CASCADE;
  DROP TABLE "stb_points" CASCADE;
  DROP TABLE "stb" CASCADE;
  DROP TABLE "rsc_cards" CASCADE;
  DROP TABLE "rsc" CASCADE;
  DROP TABLE "ba_pairs_pins" CASCADE;
  DROP TABLE "ba_pairs_specs" CASCADE;
  DROP TABLE "ba_pairs" CASCADE;
  DROP TABLE "ba_ctas" CASCADE;
  DROP TABLE "ba" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "cta_ctas" CASCADE;
  DROP TABLE "cta" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_sh_v_ctas" CASCADE;
  DROP TABLE "_sh_v_stats" CASCADE;
  DROP TABLE "_sh_v" CASCADE;
  DROP TABLE "_pa_v_articles_points" CASCADE;
  DROP TABLE "_pa_v_articles" CASCADE;
  DROP TABLE "_pa_v" CASCADE;
  DROP TABLE "_cmp_v_rows" CASCADE;
  DROP TABLE "_cmp_v" CASCADE;
  DROP TABLE "_mod_v_modules" CASCADE;
  DROP TABLE "_mod_v" CASCADE;
  DROP TABLE "_fgr_v_figures" CASCADE;
  DROP TABLE "_fgr_v" CASCADE;
  DROP TABLE "_srw_v_stats" CASCADE;
  DROP TABLE "_srw_v" CASCADE;
  DROP TABLE "_xs_v_cards" CASCADE;
  DROP TABLE "_xs_v" CASCADE;
  DROP TABLE "_av_v_ctas" CASCADE;
  DROP TABLE "_av_v_pins" CASCADE;
  DROP TABLE "_av_v_legend" CASCADE;
  DROP TABLE "_av_v" CASCADE;
  DROP TABLE "_stp_v_steps" CASCADE;
  DROP TABLE "_stp_v" CASCADE;
  DROP TABLE "_cyc_v_beats" CASCADE;
  DROP TABLE "_cyc_v" CASCADE;
  DROP TABLE "_stc_v_cards" CASCADE;
  DROP TABLE "_stc_v" CASCADE;
  DROP TABLE "_bnt_v_outputs" CASCADE;
  DROP TABLE "_bnt_v" CASCADE;
  DROP TABLE "_tcl_v_left_items" CASCADE;
  DROP TABLE "_tcl_v_right_items" CASCADE;
  DROP TABLE "_tcl_v" CASCADE;
  DROP TABLE "_prc_v_plans_includes" CASCADE;
  DROP TABLE "_prc_v_plans" CASCADE;
  DROP TABLE "_prc_v" CASCADE;
  DROP TABLE "_est_v_ctas" CASCADE;
  DROP TABLE "_est_v" CASCADE;
  DROP TABLE "_cxf_v_topics" CASCADE;
  DROP TABLE "_cxf_v_sectors" CASCADE;
  DROP TABLE "_cxf_v_rail_rows" CASCADE;
  DROP TABLE "_cxf_v_rail" CASCADE;
  DROP TABLE "_cxf_v" CASCADE;
  DROP TABLE "_pls_v" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_ctas" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pst_v_steps" CASCADE;
  DROP TABLE "_pst_v_trusted_by_customers" CASCADE;
  DROP TABLE "_pst_v" CASCADE;
  DROP TABLE "_tp_v_left_items" CASCADE;
  DROP TABLE "_tp_v_left_ctas" CASCADE;
  DROP TABLE "_tp_v_right_items" CASCADE;
  DROP TABLE "_tp_v_right_ctas" CASCADE;
  DROP TABLE "_tp_v" CASCADE;
  DROP TABLE "_alt_v_tiers" CASCADE;
  DROP TABLE "_alt_v" CASCADE;
  DROP TABLE "_sel_v_options_rows" CASCADE;
  DROP TABLE "_sel_v_options_ctas" CASCADE;
  DROP TABLE "_sel_v_options" CASCADE;
  DROP TABLE "_sel_v" CASCADE;
  DROP TABLE "_ovl_v" CASCADE;
  DROP TABLE "_ptb_v_tabs_stats" CASCADE;
  DROP TABLE "_ptb_v_tabs" CASCADE;
  DROP TABLE "_ptb_v" CASCADE;
  DROP TABLE "_cb_v_views" CASCADE;
  DROP TABLE "_cb_v_method" CASCADE;
  DROP TABLE "_cb_v_stats" CASCADE;
  DROP TABLE "_cb_v_ctas" CASCADE;
  DROP TABLE "_cb_v" CASCADE;
  DROP TABLE "_tpa_v_paths_ctas" CASCADE;
  DROP TABLE "_tpa_v_paths" CASCADE;
  DROP TABLE "_tpa_v_ctas" CASCADE;
  DROP TABLE "_tpa_v" CASCADE;
  DROP TABLE "_rrw_v_items" CASCADE;
  DROP TABLE "_rrw_v" CASCADE;
  DROP TABLE "_stb_v_ctas" CASCADE;
  DROP TABLE "_stb_v_points" CASCADE;
  DROP TABLE "_stb_v" CASCADE;
  DROP TABLE "_rsc_v_cards" CASCADE;
  DROP TABLE "_rsc_v" CASCADE;
  DROP TABLE "_ba_v_pairs_pins" CASCADE;
  DROP TABLE "_ba_v_pairs_specs" CASCADE;
  DROP TABLE "_ba_v_pairs" CASCADE;
  DROP TABLE "_ba_v_ctas" CASCADE;
  DROP TABLE "_ba_v" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_cta_v_ctas" CASCADE;
  DROP TABLE "_cta_v" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "authors" CASCADE;
  DROP TABLE "topics" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "enquiries" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "navigation_items_children" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation_actions" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_offices" CASCADE;
  DROP TABLE "footer_contacts" CASCADE;
  DROP TABLE "footer_policy_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_provenance";
  DROP TYPE "public"."enum_sh_ctas_style";
  DROP TYPE "public"."enum_mod_status";
  DROP TYPE "public"."enum_fgr_size";
  DROP TYPE "public"."enum_av_ctas_style";
  DROP TYPE "public"."enum_stc_dot";
  DROP TYPE "public"."enum_bnt_size";
  DROP TYPE "public"."enum_est_ctas_style";
  DROP TYPE "public"."enum_pages_blocks_rich_text_width";
  DROP TYPE "public"."enum_pages_blocks_hero_ctas_style";
  DROP TYPE "public"."enum_tp_left_ctas_style";
  DROP TYPE "public"."enum_tp_right_ctas_style";
  DROP TYPE "public"."enum_sel_options_ctas_style";
  DROP TYPE "public"."enum_ovl_tone";
  DROP TYPE "public"."enum_cb_ctas_style";
  DROP TYPE "public"."enum_tpa_paths_ctas_style";
  DROP TYPE "public"."enum_tpa_status";
  DROP TYPE "public"."enum_tpa_ctas_style";
  DROP TYPE "public"."enum_stb_ctas_style";
  DROP TYPE "public"."enum_stb_tone";
  DROP TYPE "public"."enum_ba_ctas_style";
  DROP TYPE "public"."enum_cta_ctas_style";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__sh_v_ctas_style";
  DROP TYPE "public"."enum__av_v_ctas_style";
  DROP TYPE "public"."enum__est_v_ctas_style";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__pages_v_blocks_hero_ctas_style";
  DROP TYPE "public"."enum__tp_v_left_ctas_style";
  DROP TYPE "public"."enum__tp_v_right_ctas_style";
  DROP TYPE "public"."enum__sel_v_options_ctas_style";
  DROP TYPE "public"."enum__cb_v_ctas_style";
  DROP TYPE "public"."enum__tpa_v_paths_ctas_style";
  DROP TYPE "public"."enum__tpa_v_ctas_style";
  DROP TYPE "public"."enum__stb_v_ctas_style";
  DROP TYPE "public"."enum__ba_v_ctas_style";
  DROP TYPE "public"."enum__cta_v_ctas_style";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_faqs_topic";
  DROP TYPE "public"."enum_navigation_actions_style";`)
}
