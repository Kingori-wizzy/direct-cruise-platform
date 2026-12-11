import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

const MODULE_PERMS = [
  'cms',
  'crm',
  'sales',
  'travel',
  'student',
  'workforce',
  'suppliers',
  'finance',
  'marketing',
  'support',
  'documents',
  'reports',
];

const PERMISSIONS: { key: string; description: string }[] = [
  { key: 'system.superadmin', description: 'Full platform bypass (logged)' },
  { key: 'overview.view', description: 'View executive overview' },
  { key: 'users.view', description: 'View staff users' },
  { key: 'users.create', description: 'Create staff users' },
  { key: 'users.edit', description: 'Edit staff users' },
  { key: 'rbac.view', description: 'View roles and permissions' },
  { key: 'rbac.manage', description: 'Manage roles and permissions' },
  { key: 'audit.view', description: 'View audit logs' },
  { key: 'settings.view', description: 'View system settings' },
  { key: 'settings.edit', description: 'Edit system settings' },
  { key: 'cms.publish', description: 'Publish/unpublish CMS content' },
  ...MODULE_PERMS.flatMap((m) => [
    { key: `${m}.view`, description: `View ${m}` },
    { key: `${m}.edit`, description: `Create/edit ${m}` },
    { key: `${m}.create`, description: `Create ${m}` },
  ]),
];

const ROLES: {
  key: string;
  name: string;
  description: string;
  permissions: string[] | '*';
}[] = [
  {
    key: 'super_admin',
    name: 'Super Administrator',
    description: 'Full technical access',
    permissions: '*',
  },
  {
    key: 'managing_director',
    name: 'Managing Director',
    description: 'Executive visibility',
    permissions: [
      'overview.view',
      'users.view',
      'rbac.view',
      'audit.view',
      'settings.view',
      ...MODULE_PERMS.map((m) => `${m}.view`),
      'reports.view',
    ],
  },
  {
    key: 'operations_manager',
    name: 'Operations Manager',
    description: 'Operations oversight',
    permissions: [
      'overview.view',
      'travel.view',
      'travel.edit',
      'sales.view',
      'sales.edit',
      'crm.view',
      'crm.edit',
      'suppliers.view',
      'audit.view',
    ],
  },
  {
    key: 'sales_manager',
    name: 'Sales Manager',
    description: 'Sales pipeline',
    permissions: [
      'overview.view',
      'crm.view',
      'crm.edit',
      'sales.view',
      'sales.edit',
      'reports.view',
    ],
  },
  {
    key: 'travel_consultant',
    name: 'Travel Consultant',
    description: 'Travel sales and ops',
    permissions: [
      'overview.view',
      'crm.view',
      'crm.edit',
      'sales.view',
      'sales.edit',
      'travel.view',
      'travel.edit',
    ],
  },
  {
    key: 'content_editor',
    name: 'Content Editor',
    description: 'CMS drafting',
    permissions: ['overview.view', 'cms.view', 'cms.edit', 'cms.create'],
  },
  {
    key: 'finance_officer',
    name: 'Finance Officer',
    description: 'Finance records',
    permissions: [
      'overview.view',
      'finance.view',
      'finance.edit',
      'sales.view',
      'reports.view',
    ],
  },
  {
    key: 'recruiter',
    name: 'Recruiter',
    description: 'Workforce recruitment',
    permissions: [
      'overview.view',
      'workforce.view',
      'workforce.edit',
      'crm.view',
    ],
  },
  {
    key: 'student_services',
    name: 'Student Services Officer',
    description: 'Student logistics',
    permissions: [
      'overview.view',
      'student.view',
      'student.edit',
      'crm.view',
      'travel.view',
    ],
  },
  {
    key: 'customer_support',
    name: 'Customer Support Officer',
    description: 'Support tickets',
    permissions: [
      'overview.view',
      'support.view',
      'support.edit',
      'crm.view',
    ],
  },
  {
    key: 'marketing_manager',
    name: 'Marketing Manager',
    description: 'Campaigns',
    permissions: [
      'overview.view',
      'marketing.view',
      'marketing.edit',
      'cms.view',
      'reports.view',
    ],
  },
  {
    key: 'supplier_manager',
    name: 'Supplier Manager',
    description: 'Suppliers',
    permissions: [
      'overview.view',
      'suppliers.view',
      'suppliers.edit',
    ],
  },
  {
    key: 'read_only_auditor',
    name: 'Read-only Auditor',
    description: 'Audit and read access',
    permissions: [
      'overview.view',
      'users.view',
      'rbac.view',
      'audit.view',
      ...MODULE_PERMS.map((m) => `${m}.view`),
    ],
  },
];

async function main() {
  for (const p of PERMISSIONS) {
    await prisma.dxpPermission.upsert({
      where: { key: p.key },
      create: p,
      update: { description: p.description },
    });
  }

  const allPerms = await prisma.dxpPermission.findMany();
  const permByKey = Object.fromEntries(allPerms.map((p) => [p.key, p]));

  for (const role of ROLES) {
    const created = await prisma.dxpRole.upsert({
      where: { key: role.key },
      create: {
        key: role.key,
        name: role.name,
        description: role.description,
        isSystem: true,
      },
      update: {
        name: role.name,
        description: role.description,
        isSystem: true,
      },
    });

    await prisma.dxpRolePermission.deleteMany({ where: { roleId: created.id } });
    const keys =
      role.permissions === '*'
        ? allPerms.map((p) => p.key)
        : role.permissions;
    await prisma.dxpRolePermission.createMany({
      data: keys
        .filter((k) => permByKey[k])
        .map((k) => ({
          roleId: created.id,
          permissionId: permByKey[k].id,
        })),
      skipDuplicates: true,
    });
  }

  const email = (
    process.env.SEED_ADMIN_EMAIL ?? 'admin@neptunequest.local'
  ).toLowerCase();
  const password =
    process.env.SEED_ADMIN_PASSWORD ?? 'ChangeMe_LocalOnly_1!';
  const fullName = process.env.SEED_ADMIN_NAME ?? 'Neptune Super Admin';

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
  const superRole = await prisma.dxpRole.findUniqueOrThrow({
    where: { key: 'super_admin' },
  });

  const admin = await prisma.dxpUser.upsert({
    where: { email },
    create: {
      email,
      fullName,
      passwordHash,
      isActive: true,
      roles: { create: [{ roleId: superRole.id }] },
    },
    update: {
      fullName,
      passwordHash,
      isActive: true,
    },
  });

  await prisma.dxpUserRole.upsert({
    where: {
      userId_roleId: { userId: admin.id, roleId: superRole.id },
    },
    create: { userId: admin.id, roleId: superRole.id },
    update: {},
  });

  await prisma.dxpSystemSetting.upsert({
    where: { key: 'security.mfa.enforce_privileged' },
    create: {
      key: 'security.mfa.enforce_privileged',
      valueJson: { enabled: false },
      status: 'default',
      description:
        'When approved and enabled, privileged roles require MFA. Default off until business policy set.',
    },
    update: {},
  });

  // Sample menus for CMS
  await prisma.cmsMenu.upsert({
    where: { key: 'main' },
    create: { key: 'main', name: 'Main navigation' },
    update: { name: 'Main navigation' },
  });

  console.log(`Seeded Super Admin: ${email}`);
  console.log(`Roles: ${ROLES.length}, Permissions: ${PERMISSIONS.length}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
