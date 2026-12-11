-- CreateTable
CREATE TABLE "crm_contacts" (
    "id" UUID NOT NULL,
    "first_name" VARCHAR(120) NOT NULL,
    "last_name" VARCHAR(120) NOT NULL,
    "email" VARCHAR(255),
    "phone" VARCHAR(64),
    "whatsapp" VARCHAR(64),
    "country" VARCHAR(100),
    "preferred_channel" VARCHAR(40),
    "customer_type" VARCHAR(60),
    "status" VARCHAR(40) NOT NULL DEFAULT 'active',
    "source" VARCHAR(100),
    "notes" TEXT,
    "consent_marketing" BOOLEAN NOT NULL DEFAULT false,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "crm_contacts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crm_organizations" (
    "id" UUID NOT NULL,
    "legal_name" VARCHAR(255) NOT NULL,
    "trading_name" VARCHAR(255),
    "org_type" VARCHAR(60) NOT NULL,
    "country" VARCHAR(100),
    "website" VARCHAR(255),
    "address" TEXT,
    "status" VARCHAR(40) NOT NULL DEFAULT 'active',
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "crm_organizations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crm_contact_orgs" (
    "id" UUID NOT NULL,
    "contact_id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "role" VARCHAR(80) NOT NULL,

    CONSTRAINT "crm_contact_orgs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crm_leads" (
    "id" UUID NOT NULL,
    "contact_id" UUID,
    "organization_id" UUID,
    "full_name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255),
    "phone" VARCHAR(64),
    "service_interest" VARCHAR(100),
    "source" VARCHAR(100),
    "campaign" VARCHAR(150),
    "country" VARCHAR(100),
    "requirements" TEXT,
    "budget_range" VARCHAR(100),
    "priority" VARCHAR(40) NOT NULL DEFAULT 'normal',
    "status" VARCHAR(40) NOT NULL DEFAULT 'new',
    "owner_id" UUID,
    "next_follow_up_at" TIMESTAMPTZ(3),
    "utm_json" JSONB,
    "lost_reason" VARCHAR(255),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "crm_leads_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crm_enquiries" (
    "id" UUID NOT NULL,
    "lead_id" UUID,
    "contact_id" UUID,
    "service_line" VARCHAR(80) NOT NULL,
    "subject" VARCHAR(255) NOT NULL,
    "details" TEXT,
    "status" VARCHAR(40) NOT NULL DEFAULT 'open',
    "channel" VARCHAR(60),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "crm_enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crm_opportunities" (
    "id" UUID NOT NULL,
    "lead_id" UUID,
    "contact_id" UUID,
    "title" VARCHAR(255) NOT NULL,
    "service_line" VARCHAR(80) NOT NULL,
    "stage" VARCHAR(40) NOT NULL DEFAULT 'new',
    "amount_est" DECIMAL(14,2),
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "amount_nature" VARCHAR(40) NOT NULL DEFAULT 'estimated',
    "lost_reason" VARCHAR(255),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "crm_opportunities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crm_tasks" (
    "id" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "status" VARCHAR(40) NOT NULL DEFAULT 'open',
    "priority" VARCHAR(40) NOT NULL DEFAULT 'normal',
    "due_at" TIMESTAMPTZ(3),
    "contact_id" UUID,
    "assignee_id" UUID,
    "entity_type" VARCHAR(80),
    "entity_id" VARCHAR(100),
    "completed_at" TIMESTAMPTZ(3),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "crm_tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crm_activities" (
    "id" UUID NOT NULL,
    "contact_id" UUID,
    "activity_type" VARCHAR(60) NOT NULL,
    "subject" VARCHAR(255) NOT NULL,
    "body" TEXT,
    "channel" VARCHAR(60),
    "is_internal" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "crm_activities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_pages" (
    "id" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "page_type" VARCHAR(60) NOT NULL DEFAULT 'standard',
    "seo_title" VARCHAR(255),
    "seo_description" TEXT,
    "canonical_url" VARCHAR(500),
    "published_at" TIMESTAMPTZ(3),
    "scheduled_at" TIMESTAMPTZ(3),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_pages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_page_sections" (
    "id" UUID NOT NULL,
    "page_id" UUID NOT NULL,
    "type" VARCHAR(60) NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "config" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_page_sections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_page_versions" (
    "id" UUID NOT NULL,
    "page_id" UUID NOT NULL,
    "version_no" INTEGER NOT NULL,
    "snapshot" JSONB NOT NULL,
    "note" VARCHAR(255),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cms_page_versions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_media_assets" (
    "id" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "file_name" VARCHAR(255) NOT NULL,
    "mime_type" VARCHAR(120) NOT NULL,
    "storage_key" VARCHAR(500) NOT NULL,
    "alt_text" VARCHAR(255),
    "description" TEXT,
    "credit" VARCHAR(255),
    "folder" VARCHAR(120),
    "width" INTEGER,
    "height" INTEGER,
    "bytes" INTEGER,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_media_assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_destinations" (
    "id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "country" VARCHAR(100),
    "region" VARCHAR(120),
    "summary" TEXT,
    "description" TEXT,
    "highlights" JSONB,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "main_image_id" UUID,
    "seo_title" VARCHAR(255),
    "seo_description" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_destinations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_packages" (
    "id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "package_type" VARCHAR(60) NOT NULL,
    "destination_id" UUID,
    "summary" TEXT,
    "description" TEXT,
    "inclusions" JSONB,
    "exclusions" JSONB,
    "duration_days" INTEGER,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "price_from" DECIMAL(14,2),
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "price_nature" VARCHAR(40) NOT NULL DEFAULT 'indicative',
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_packages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_articles" (
    "id" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "excerpt" TEXT,
    "body" TEXT,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "category" VARCHAR(120),
    "tags" JSONB,
    "author_name" VARCHAR(150),
    "published_at" TIMESTAMPTZ(3),
    "seo_title" VARCHAR(255),
    "seo_description" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_faqs" (
    "id" UUID NOT NULL,
    "question" VARCHAR(500) NOT NULL,
    "answer" TEXT NOT NULL,
    "category" VARCHAR(120),
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_faqs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_testimonials" (
    "id" UUID NOT NULL,
    "author_name" VARCHAR(150) NOT NULL,
    "quote" TEXT NOT NULL,
    "rating" INTEGER,
    "service_line" VARCHAR(80),
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_testimonials_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_menus" (
    "id" UUID NOT NULL,
    "key" VARCHAR(80) NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cms_menus_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_menu_items" (
    "id" UUID NOT NULL,
    "menu_id" UUID NOT NULL,
    "label" VARCHAR(150) NOT NULL,
    "href" VARCHAR(500) NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "parent_id" UUID,

    CONSTRAINT "cms_menu_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cms_redirects" (
    "id" UUID NOT NULL,
    "from_path" VARCHAR(500) NOT NULL,
    "to_path" VARCHAR(500) NOT NULL,
    "status_code" INTEGER NOT NULL DEFAULT 301,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cms_redirects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sales_quotations" (
    "id" UUID NOT NULL,
    "reference" VARCHAR(40) NOT NULL,
    "contact_id" UUID,
    "opportunity_id" UUID,
    "service_line" VARCHAR(80) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "subtotal" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "total" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "valid_until" DATE,
    "terms_text" TEXT,
    "customer_notes" TEXT,
    "internal_notes" TEXT,
    "owner_id" UUID,
    "accepted_at" TIMESTAMPTZ(3),
    "rejected_at" TIMESTAMPTZ(3),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "sales_quotations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sales_quotation_items" (
    "id" UUID NOT NULL,
    "quotation_id" UUID NOT NULL,
    "description" VARCHAR(500) NOT NULL,
    "quantity" DECIMAL(12,2) NOT NULL DEFAULT 1,
    "unit_amount" DECIMAL(14,2) NOT NULL,
    "line_total" DECIMAL(14,2) NOT NULL,
    "supplier_cost_amount" DECIMAL(14,2),
    "sort_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "sales_quotation_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sales_bookings" (
    "id" UUID NOT NULL,
    "reference" VARCHAR(40) NOT NULL,
    "contact_id" UUID,
    "quotation_id" UUID,
    "service_line" VARCHAR(80) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'pending_confirmation',
    "payment_status" VARCHAR(40) NOT NULL DEFAULT 'unpaid',
    "travel_start" DATE,
    "travel_end" DATE,
    "owner_id" UUID,
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "sales_bookings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sales_reservations" (
    "id" UUID NOT NULL,
    "booking_id" UUID NOT NULL,
    "supplier_id" UUID,
    "reservation_type" VARCHAR(60) NOT NULL,
    "supplier_ref" VARCHAR(120),
    "status" VARCHAR(40) NOT NULL DEFAULT 'requested',
    "confirmation_doc" VARCHAR(500),
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "sales_reservations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "travel_requests" (
    "id" UUID NOT NULL,
    "booking_id" UUID,
    "contact_id" UUID,
    "service_type" VARCHAR(80) NOT NULL,
    "origin" VARCHAR(150),
    "destination" VARCHAR(150),
    "travel_start" DATE,
    "travel_end" DATE,
    "passenger_count" INTEGER,
    "preferences" TEXT,
    "budget_notes" TEXT,
    "status" VARCHAR(40) NOT NULL DEFAULT 'new',
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "travel_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "travel_itineraries" (
    "id" UUID NOT NULL,
    "booking_id" UUID,
    "title" VARCHAR(255) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "customer_visible" BOOLEAN NOT NULL DEFAULT false,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "travel_itineraries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "travel_itinerary_days" (
    "id" UUID NOT NULL,
    "itinerary_id" UUID NOT NULL,
    "day_number" INTEGER NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "summary" TEXT,
    "sort_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "travel_itinerary_days_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "travel_itinerary_items" (
    "id" UUID NOT NULL,
    "day_id" UUID NOT NULL,
    "item_type" VARCHAR(60) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "start_time" VARCHAR(20),
    "end_time" VARCHAR(20),
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "internal_notes" TEXT,

    CONSTRAINT "travel_itinerary_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "transfer_requests" (
    "id" UUID NOT NULL,
    "contact_id" UUID,
    "pickup" VARCHAR(255) NOT NULL,
    "dropoff" VARCHAR(255) NOT NULL,
    "pickup_at" TIMESTAMPTZ(3),
    "passengers" INTEGER DEFAULT 1,
    "luggage_notes" TEXT,
    "vehicle_type" VARCHAR(80),
    "driver_name" VARCHAR(150),
    "driver_phone" VARCHAR(64),
    "status" VARCHAR(40) NOT NULL DEFAULT 'requested',
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "transfer_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student_profiles" (
    "id" UUID NOT NULL,
    "contact_id" UUID NOT NULL,
    "reference" VARCHAR(40) NOT NULL,
    "institution_name" VARCHAR(255),
    "program_name" VARCHAR(255),
    "destination_country" VARCHAR(100),
    "acceptance_verified" BOOLEAN NOT NULL DEFAULT false,
    "expected_arrival" DATE,
    "emergency_contact" VARCHAR(255),
    "status" VARCHAR(40) NOT NULL DEFAULT 'new',
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "student_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student_cases" (
    "id" UUID NOT NULL,
    "student_profile_id" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'open',
    "checklist_json" JSONB,
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "student_cases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wf_employer_profiles" (
    "id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "industry" VARCHAR(120),
    "country" VARCHAR(100),
    "status" VARCHAR(40) NOT NULL DEFAULT 'prospect',
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "wf_employer_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wf_job_orders" (
    "id" UUID NOT NULL,
    "employer_profile_id" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "location" VARCHAR(150),
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "published" BOOLEAN NOT NULL DEFAULT false,
    "authorization_notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "wf_job_orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wf_candidates" (
    "id" UUID NOT NULL,
    "contact_id" UUID NOT NULL,
    "reference" VARCHAR(40) NOT NULL,
    "nationality" VARCHAR(100),
    "skills_json" JSONB,
    "status" VARCHAR(40) NOT NULL DEFAULT 'new',
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "wf_candidates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wf_applications" (
    "id" UUID NOT NULL,
    "job_order_id" UUID NOT NULL,
    "candidate_id" UUID NOT NULL,
    "status" VARCHAR(60) NOT NULL DEFAULT 'application_received',
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "wf_applications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wf_placements" (
    "id" UUID NOT NULL,
    "application_id" UUID NOT NULL,
    "candidate_id" UUID NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'selected',
    "start_date" DATE,
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "wf_placements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sup_suppliers" (
    "id" UUID NOT NULL,
    "organization_id" UUID,
    "name" VARCHAR(255) NOT NULL,
    "supplier_type" VARCHAR(80) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "country" VARCHAR(100),
    "verified_at" TIMESTAMPTZ(3),
    "verified_by" VARCHAR(150),
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "sup_suppliers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sup_supplier_rates" (
    "id" UUID NOT NULL,
    "supplier_id" UUID NOT NULL,
    "service_name" VARCHAR(255) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "amount" DECIMAL(14,2) NOT NULL,
    "effective_from" DATE NOT NULL,
    "effective_to" DATE,
    "source" VARCHAR(150),
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sup_supplier_rates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sup_supplier_contracts" (
    "id" UUID NOT NULL,
    "supplier_id" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "start_date" DATE,
    "end_date" DATE,
    "notes" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "sup_supplier_contracts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fin_invoices" (
    "id" UUID NOT NULL,
    "number" VARCHAR(40) NOT NULL,
    "contact_id" UUID,
    "booking_id" UUID,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "subtotal" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "total" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "issued_at" TIMESTAMPTZ(3),
    "due_at" DATE,
    "notes" TEXT,
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "fin_invoices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fin_invoice_items" (
    "id" UUID NOT NULL,
    "invoice_id" UUID NOT NULL,
    "description" VARCHAR(500) NOT NULL,
    "quantity" DECIMAL(12,2) NOT NULL DEFAULT 1,
    "unit_amount" DECIMAL(14,2) NOT NULL,
    "line_total" DECIMAL(14,2) NOT NULL,

    CONSTRAINT "fin_invoice_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fin_payments" (
    "id" UUID NOT NULL,
    "invoice_id" UUID,
    "amount" DECIMAL(14,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "method" VARCHAR(60),
    "received_at" TIMESTAMPTZ(3) NOT NULL,
    "external_ref" VARCHAR(120),
    "notes" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fin_payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fin_receipts" (
    "id" UUID NOT NULL,
    "payment_id" UUID NOT NULL,
    "number" VARCHAR(40) NOT NULL,
    "issued_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fin_receipts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fin_supplier_bills" (
    "id" UUID NOT NULL,
    "supplier_id" UUID,
    "number" VARCHAR(80) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "total" DECIMAL(14,2) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'open',
    "due_at" DATE,
    "notes" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "fin_supplier_bills_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fin_expenses" (
    "id" UUID NOT NULL,
    "category" VARCHAR(120) NOT NULL,
    "description" VARCHAR(500) NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "incurred_at" DATE NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'recorded',
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fin_expenses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mkt_campaigns" (
    "id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "objective" VARCHAR(255),
    "platform" VARCHAR(80),
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "start_date" DATE,
    "end_date" DATE,
    "budget" DECIMAL(14,2),
    "actual_spend" DECIMAL(14,2),
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "utm_campaign" VARCHAR(150),
    "landing_page" VARCHAR(500),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "mkt_campaigns_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mkt_content_items" (
    "id" UUID NOT NULL,
    "campaign_id" UUID,
    "title" VARCHAR(255) NOT NULL,
    "channel" VARCHAR(80),
    "status" VARCHAR(40) NOT NULL DEFAULT 'idea',
    "body" TEXT,
    "scheduled_at" TIMESTAMPTZ(3),
    "published_at" TIMESTAMPTZ(3),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "mkt_content_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "support_tickets" (
    "id" UUID NOT NULL,
    "contact_id" UUID,
    "subject" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "status" VARCHAR(40) NOT NULL DEFAULT 'new',
    "priority" VARCHAR(40) NOT NULL DEFAULT 'normal',
    "channel" VARCHAR(60),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "support_tickets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "platform_documents" (
    "id" UUID NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "category" VARCHAR(80) NOT NULL,
    "entity_type" VARCHAR(80) NOT NULL,
    "entity_id" VARCHAR(100) NOT NULL,
    "storage_key" VARCHAR(500) NOT NULL,
    "mime_type" VARCHAR(120),
    "sensitivity" VARCHAR(40) NOT NULL DEFAULT 'internal',
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "platform_documents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "crm_contacts_email_idx" ON "crm_contacts"("email");

-- CreateIndex
CREATE INDEX "crm_contacts_phone_idx" ON "crm_contacts"("phone");

-- CreateIndex
CREATE INDEX "crm_contacts_status_idx" ON "crm_contacts"("status");

-- CreateIndex
CREATE INDEX "crm_organizations_org_type_idx" ON "crm_organizations"("org_type");

-- CreateIndex
CREATE UNIQUE INDEX "crm_contact_orgs_contact_id_organization_id_role_key" ON "crm_contact_orgs"("contact_id", "organization_id", "role");

-- CreateIndex
CREATE INDEX "crm_leads_status_idx" ON "crm_leads"("status");

-- CreateIndex
CREATE INDEX "crm_leads_source_idx" ON "crm_leads"("source");

-- CreateIndex
CREATE INDEX "crm_leads_created_at_idx" ON "crm_leads"("created_at");

-- CreateIndex
CREATE INDEX "crm_enquiries_service_line_status_idx" ON "crm_enquiries"("service_line", "status");

-- CreateIndex
CREATE INDEX "crm_opportunities_stage_idx" ON "crm_opportunities"("stage");

-- CreateIndex
CREATE INDEX "crm_tasks_status_due_at_idx" ON "crm_tasks"("status", "due_at");

-- CreateIndex
CREATE INDEX "crm_activities_contact_id_created_at_idx" ON "crm_activities"("contact_id", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "cms_pages_slug_key" ON "cms_pages"("slug");

-- CreateIndex
CREATE INDEX "cms_pages_status_idx" ON "cms_pages"("status");

-- CreateIndex
CREATE INDEX "cms_page_sections_page_id_sort_order_idx" ON "cms_page_sections"("page_id", "sort_order");

-- CreateIndex
CREATE UNIQUE INDEX "cms_page_versions_page_id_version_no_key" ON "cms_page_versions"("page_id", "version_no");

-- CreateIndex
CREATE INDEX "cms_media_assets_folder_idx" ON "cms_media_assets"("folder");

-- CreateIndex
CREATE UNIQUE INDEX "cms_destinations_slug_key" ON "cms_destinations"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "cms_packages_slug_key" ON "cms_packages"("slug");

-- CreateIndex
CREATE INDEX "cms_packages_package_type_status_idx" ON "cms_packages"("package_type", "status");

-- CreateIndex
CREATE UNIQUE INDEX "cms_articles_slug_key" ON "cms_articles"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "cms_menus_key_key" ON "cms_menus"("key");

-- CreateIndex
CREATE INDEX "cms_menu_items_menu_id_sort_order_idx" ON "cms_menu_items"("menu_id", "sort_order");

-- CreateIndex
CREATE UNIQUE INDEX "cms_redirects_from_path_key" ON "cms_redirects"("from_path");

-- CreateIndex
CREATE UNIQUE INDEX "sales_quotations_reference_key" ON "sales_quotations"("reference");

-- CreateIndex
CREATE INDEX "sales_quotations_status_idx" ON "sales_quotations"("status");

-- CreateIndex
CREATE UNIQUE INDEX "sales_bookings_reference_key" ON "sales_bookings"("reference");

-- CreateIndex
CREATE INDEX "sales_bookings_status_idx" ON "sales_bookings"("status");

-- CreateIndex
CREATE INDEX "sales_bookings_service_line_idx" ON "sales_bookings"("service_line");

-- CreateIndex
CREATE INDEX "sales_reservations_status_idx" ON "sales_reservations"("status");

-- CreateIndex
CREATE UNIQUE INDEX "travel_requests_booking_id_key" ON "travel_requests"("booking_id");

-- CreateIndex
CREATE UNIQUE INDEX "travel_itinerary_days_itinerary_id_day_number_key" ON "travel_itinerary_days"("itinerary_id", "day_number");

-- CreateIndex
CREATE UNIQUE INDEX "student_profiles_contact_id_key" ON "student_profiles"("contact_id");

-- CreateIndex
CREATE UNIQUE INDEX "student_profiles_reference_key" ON "student_profiles"("reference");

-- CreateIndex
CREATE UNIQUE INDEX "wf_employer_profiles_organization_id_key" ON "wf_employer_profiles"("organization_id");

-- CreateIndex
CREATE UNIQUE INDEX "wf_candidates_contact_id_key" ON "wf_candidates"("contact_id");

-- CreateIndex
CREATE UNIQUE INDEX "wf_candidates_reference_key" ON "wf_candidates"("reference");

-- CreateIndex
CREATE UNIQUE INDEX "wf_applications_job_order_id_candidate_id_key" ON "wf_applications"("job_order_id", "candidate_id");

-- CreateIndex
CREATE UNIQUE INDEX "wf_placements_application_id_key" ON "wf_placements"("application_id");

-- CreateIndex
CREATE UNIQUE INDEX "sup_suppliers_organization_id_key" ON "sup_suppliers"("organization_id");

-- CreateIndex
CREATE INDEX "sup_suppliers_supplier_type_status_idx" ON "sup_suppliers"("supplier_type", "status");

-- CreateIndex
CREATE UNIQUE INDEX "fin_invoices_number_key" ON "fin_invoices"("number");

-- CreateIndex
CREATE INDEX "fin_invoices_status_idx" ON "fin_invoices"("status");

-- CreateIndex
CREATE UNIQUE INDEX "fin_receipts_payment_id_key" ON "fin_receipts"("payment_id");

-- CreateIndex
CREATE UNIQUE INDEX "fin_receipts_number_key" ON "fin_receipts"("number");

-- CreateIndex
CREATE INDEX "support_tickets_status_idx" ON "support_tickets"("status");

-- CreateIndex
CREATE INDEX "platform_documents_entity_type_entity_id_idx" ON "platform_documents"("entity_type", "entity_id");

-- AddForeignKey
ALTER TABLE "crm_contact_orgs" ADD CONSTRAINT "crm_contact_orgs_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_contact_orgs" ADD CONSTRAINT "crm_contact_orgs_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "crm_organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_leads" ADD CONSTRAINT "crm_leads_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_leads" ADD CONSTRAINT "crm_leads_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "crm_organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_leads" ADD CONSTRAINT "crm_leads_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "dxp_users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_enquiries" ADD CONSTRAINT "crm_enquiries_lead_id_fkey" FOREIGN KEY ("lead_id") REFERENCES "crm_leads"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_enquiries" ADD CONSTRAINT "crm_enquiries_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_opportunities" ADD CONSTRAINT "crm_opportunities_lead_id_fkey" FOREIGN KEY ("lead_id") REFERENCES "crm_leads"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_opportunities" ADD CONSTRAINT "crm_opportunities_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_tasks" ADD CONSTRAINT "crm_tasks_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_tasks" ADD CONSTRAINT "crm_tasks_assignee_id_fkey" FOREIGN KEY ("assignee_id") REFERENCES "dxp_users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_activities" ADD CONSTRAINT "crm_activities_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cms_page_sections" ADD CONSTRAINT "cms_page_sections_page_id_fkey" FOREIGN KEY ("page_id") REFERENCES "cms_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cms_page_versions" ADD CONSTRAINT "cms_page_versions_page_id_fkey" FOREIGN KEY ("page_id") REFERENCES "cms_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cms_packages" ADD CONSTRAINT "cms_packages_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "cms_destinations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cms_menu_items" ADD CONSTRAINT "cms_menu_items_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "cms_menus"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_quotations" ADD CONSTRAINT "sales_quotations_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_quotations" ADD CONSTRAINT "sales_quotations_opportunity_id_fkey" FOREIGN KEY ("opportunity_id") REFERENCES "crm_opportunities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_quotations" ADD CONSTRAINT "sales_quotations_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "dxp_users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_quotation_items" ADD CONSTRAINT "sales_quotation_items_quotation_id_fkey" FOREIGN KEY ("quotation_id") REFERENCES "sales_quotations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_bookings" ADD CONSTRAINT "sales_bookings_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_bookings" ADD CONSTRAINT "sales_bookings_quotation_id_fkey" FOREIGN KEY ("quotation_id") REFERENCES "sales_quotations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_bookings" ADD CONSTRAINT "sales_bookings_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "dxp_users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_reservations" ADD CONSTRAINT "sales_reservations_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "sales_bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sales_reservations" ADD CONSTRAINT "sales_reservations_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "sup_suppliers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "travel_requests" ADD CONSTRAINT "travel_requests_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "sales_bookings"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "travel_itineraries" ADD CONSTRAINT "travel_itineraries_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "sales_bookings"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "travel_itinerary_days" ADD CONSTRAINT "travel_itinerary_days_itinerary_id_fkey" FOREIGN KEY ("itinerary_id") REFERENCES "travel_itineraries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "travel_itinerary_items" ADD CONSTRAINT "travel_itinerary_items_day_id_fkey" FOREIGN KEY ("day_id") REFERENCES "travel_itinerary_days"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student_profiles" ADD CONSTRAINT "student_profiles_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student_cases" ADD CONSTRAINT "student_cases_student_profile_id_fkey" FOREIGN KEY ("student_profile_id") REFERENCES "student_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wf_employer_profiles" ADD CONSTRAINT "wf_employer_profiles_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "crm_organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wf_job_orders" ADD CONSTRAINT "wf_job_orders_employer_profile_id_fkey" FOREIGN KEY ("employer_profile_id") REFERENCES "wf_employer_profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wf_candidates" ADD CONSTRAINT "wf_candidates_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wf_applications" ADD CONSTRAINT "wf_applications_job_order_id_fkey" FOREIGN KEY ("job_order_id") REFERENCES "wf_job_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wf_applications" ADD CONSTRAINT "wf_applications_candidate_id_fkey" FOREIGN KEY ("candidate_id") REFERENCES "wf_candidates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wf_placements" ADD CONSTRAINT "wf_placements_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "wf_applications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wf_placements" ADD CONSTRAINT "wf_placements_candidate_id_fkey" FOREIGN KEY ("candidate_id") REFERENCES "wf_candidates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sup_suppliers" ADD CONSTRAINT "sup_suppliers_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "crm_organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sup_supplier_rates" ADD CONSTRAINT "sup_supplier_rates_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "sup_suppliers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sup_supplier_contracts" ADD CONSTRAINT "sup_supplier_contracts_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "sup_suppliers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_invoices" ADD CONSTRAINT "fin_invoices_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_invoices" ADD CONSTRAINT "fin_invoices_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "sales_bookings"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_invoice_items" ADD CONSTRAINT "fin_invoice_items_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "fin_invoices"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_payments" ADD CONSTRAINT "fin_payments_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "fin_invoices"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_receipts" ADD CONSTRAINT "fin_receipts_payment_id_fkey" FOREIGN KEY ("payment_id") REFERENCES "fin_payments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fin_supplier_bills" ADD CONSTRAINT "fin_supplier_bills_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "sup_suppliers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mkt_content_items" ADD CONSTRAINT "mkt_content_items_campaign_id_fkey" FOREIGN KEY ("campaign_id") REFERENCES "mkt_campaigns"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "crm_contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;
