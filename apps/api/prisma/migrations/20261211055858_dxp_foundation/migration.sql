-- CreateTable
CREATE TABLE "dxp_users" (
    "id" UUID NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "full_name" VARCHAR(255) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "mfa_enabled" BOOLEAN NOT NULL DEFAULT false,
    "last_login_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "dxp_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dxp_roles" (
    "id" UUID NOT NULL,
    "key" VARCHAR(100) NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "description" TEXT,
    "is_system" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "dxp_roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dxp_permissions" (
    "id" UUID NOT NULL,
    "key" VARCHAR(150) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dxp_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dxp_user_roles" (
    "user_id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "assigned_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dxp_user_roles_pkey" PRIMARY KEY ("user_id","role_id")
);

-- CreateTable
CREATE TABLE "dxp_role_permissions" (
    "role_id" UUID NOT NULL,
    "permission_id" UUID NOT NULL,

    CONSTRAINT "dxp_role_permissions_pkey" PRIMARY KEY ("role_id","permission_id")
);

-- CreateTable
CREATE TABLE "dxp_refresh_tokens" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "token_hash" VARCHAR(128) NOT NULL,
    "family_id" UUID NOT NULL,
    "expires_at" TIMESTAMPTZ(3) NOT NULL,
    "revoked_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_agent" VARCHAR(500),
    "ip_address" VARCHAR(64),

    CONSTRAINT "dxp_refresh_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dxp_mfa_secrets" (
    "user_id" UUID NOT NULL,
    "secret_enc" VARCHAR(255) NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "dxp_mfa_secrets_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "dxp_audit_logs" (
    "id" UUID NOT NULL,
    "actor_id" UUID,
    "action" VARCHAR(100) NOT NULL,
    "entity_type" VARCHAR(100) NOT NULL,
    "entity_id" VARCHAR(100),
    "metadata" JSONB,
    "ip_address" VARCHAR(64),
    "user_agent" VARCHAR(500),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dxp_audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dxp_system_settings" (
    "key" VARCHAR(150) NOT NULL,
    "value_json" JSONB NOT NULL,
    "status" VARCHAR(32) NOT NULL DEFAULT 'default',
    "description" TEXT,
    "updated_by_id" UUID,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "dxp_system_settings_pkey" PRIMARY KEY ("key")
);

-- CreateIndex
CREATE UNIQUE INDEX "dxp_users_email_key" ON "dxp_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "dxp_roles_key_key" ON "dxp_roles"("key");

-- CreateIndex
CREATE UNIQUE INDEX "dxp_permissions_key_key" ON "dxp_permissions"("key");

-- CreateIndex
CREATE INDEX "dxp_refresh_tokens_user_id_idx" ON "dxp_refresh_tokens"("user_id");

-- CreateIndex
CREATE INDEX "dxp_refresh_tokens_token_hash_idx" ON "dxp_refresh_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "dxp_refresh_tokens_family_id_idx" ON "dxp_refresh_tokens"("family_id");

-- CreateIndex
CREATE INDEX "dxp_audit_logs_entity_type_entity_id_idx" ON "dxp_audit_logs"("entity_type", "entity_id");

-- CreateIndex
CREATE INDEX "dxp_audit_logs_actor_id_created_at_idx" ON "dxp_audit_logs"("actor_id", "created_at");

-- CreateIndex
CREATE INDEX "dxp_audit_logs_created_at_idx" ON "dxp_audit_logs"("created_at");

-- AddForeignKey
ALTER TABLE "dxp_user_roles" ADD CONSTRAINT "dxp_user_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "dxp_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dxp_user_roles" ADD CONSTRAINT "dxp_user_roles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "dxp_roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dxp_role_permissions" ADD CONSTRAINT "dxp_role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "dxp_roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dxp_role_permissions" ADD CONSTRAINT "dxp_role_permissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "dxp_permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dxp_refresh_tokens" ADD CONSTRAINT "dxp_refresh_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "dxp_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dxp_mfa_secrets" ADD CONSTRAINT "dxp_mfa_secrets_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "dxp_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dxp_audit_logs" ADD CONSTRAINT "dxp_audit_logs_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "dxp_users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
