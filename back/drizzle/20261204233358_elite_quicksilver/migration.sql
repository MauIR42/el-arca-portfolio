CREATE TABLE "category" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "category_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"created_at" timestamp(3) with time zone,
	"updated_at" timestamp(3) with time zone
);
--> statement-breakpoint
CREATE TABLE "material" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "material_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"active" boolean
);
--> statement-breakpoint
CREATE TABLE "media" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "media_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"bucket" varchar(255) NOT NULL,
	"object_key" varchar(255) NOT NULL,
	"content_type" varchar(255) NOT NULL,
	"size_bytes" bigint,
	"original_filename" varchar(255) NOT NULL,
	"width" integer,
	"height" integer,
	"created_at" timestamp(3) with time zone,
	"updated_at" timestamp(3) with time zone,
	CONSTRAINT "bucket_object" UNIQUE("bucket","object_key")
);
--> statement-breakpoint
CREATE TABLE "product_image" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "product_image_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"sort_order" integer,
	"alt_text" varchar(255),
	"product_id" integer NOT NULL,
	"media_id" integer NOT NULL,
	"created_at" timestamp(3) with time zone,
	"updated_at" timestamp(3) with time zone,
	CONSTRAINT "product_order" UNIQUE("product_id","sort_order")
);
--> statement-breakpoint
CREATE TABLE "product_material" (
	"product_id" integer,
	"material_id" integer,
	CONSTRAINT "product_material_comp_pk" PRIMARY KEY("product_id","material_id")
);
--> statement-breakpoint
CREATE TABLE "product" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"dimensions" jsonb NOT NULL,
	"minimum_quantity" integer,
	"description" text NOT NULL,
	"base_price" integer,
	"active" boolean,
	"category_id" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_tag" (
	"product_id" integer,
	"tag_id" integer,
	CONSTRAINT "product_tag_pk" PRIMARY KEY("product_id","tag_id")
);
--> statement-breakpoint
CREATE TABLE "tag" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "tag_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"active" boolean,
	"created_at" timestamp(3) with time zone,
	"updated_at" timestamp(3) with time zone
);
--> statement-breakpoint
ALTER TABLE "product_image" ADD CONSTRAINT "product_image_product_id_category_id_fkey" FOREIGN KEY ("product_id") REFERENCES "category"("id");--> statement-breakpoint
ALTER TABLE "product_image" ADD CONSTRAINT "product_image_media_id_category_id_fkey" FOREIGN KEY ("media_id") REFERENCES "category"("id");--> statement-breakpoint
ALTER TABLE "product_material" ADD CONSTRAINT "product_material_product_id_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "product"("id");--> statement-breakpoint
ALTER TABLE "product_material" ADD CONSTRAINT "product_material_material_id_material_id_fkey" FOREIGN KEY ("material_id") REFERENCES "material"("id");--> statement-breakpoint
ALTER TABLE "product" ADD CONSTRAINT "product_category_id_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "category"("id");--> statement-breakpoint
ALTER TABLE "product_tag" ADD CONSTRAINT "product_tag_product_id_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "product"("id");--> statement-breakpoint
ALTER TABLE "product_tag" ADD CONSTRAINT "product_tag_tag_id_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "tag"("id");