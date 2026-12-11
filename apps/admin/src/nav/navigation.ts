export type NavItem = {
  to: string;
  label: string;
  perm: string;
  resource?: string;
};

export type NavSection = {
  section: string;
  items: NavItem[];
};

/** Full DXP navigation — every item maps to a real route/resource */
export const navigation: NavSection[] = [
  {
    section: 'Overview',
    items: [
      { to: '/', label: 'Executive Dashboard', perm: 'overview.view' },
      { to: '/tasks', label: 'Tasks and Follow-ups', perm: 'crm.view', resource: 'tasks' },
      { to: '/audit', label: 'Operational Alerts / Audit', perm: 'audit.view' },
    ],
  },
  {
    section: 'CMS',
    items: [
      { to: '/cms', label: 'CMS Dashboard', perm: 'cms.view' },
      { to: '/cms/pages', label: 'Website Pages', perm: 'cms.view', resource: 'pages' },
      { to: '/cms/page-builder', label: 'Page Builder', perm: 'cms.edit' },
      { to: '/cms/destinations', label: 'Destinations', perm: 'cms.view', resource: 'destinations' },
      { to: '/cms/packages', label: 'Packages', perm: 'cms.view', resource: 'packages' },
      { to: '/cms/articles', label: 'Blog and Journal', perm: 'cms.view', resource: 'articles' },
      { to: '/cms/media', label: 'Media Library', perm: 'cms.view', resource: 'media' },
      { to: '/cms/faqs', label: 'FAQs', perm: 'cms.view', resource: 'faqs' },
      { to: '/cms/testimonials', label: 'Testimonials', perm: 'cms.view', resource: 'testimonials' },
      { to: '/cms/menus', label: 'Navigation Menus', perm: 'cms.view', resource: 'menus' },
      { to: '/cms/redirects', label: 'Redirects', perm: 'cms.view', resource: 'redirects' },
    ],
  },
  {
    section: 'CRM',
    items: [
      { to: '/crm', label: 'CRM Dashboard', perm: 'crm.view' },
      { to: '/crm/contacts', label: 'Contacts', perm: 'crm.view', resource: 'contacts' },
      { to: '/crm/organizations', label: 'Organizations', perm: 'crm.view', resource: 'organizations' },
      { to: '/crm/leads', label: 'Leads', perm: 'crm.view', resource: 'leads' },
      { to: '/crm/enquiries', label: 'Enquiries', perm: 'crm.view', resource: 'enquiries' },
      { to: '/crm/opportunities', label: 'Opportunities', perm: 'crm.view', resource: 'opportunities' },
      { to: '/crm/activities', label: 'Communication History', perm: 'crm.view', resource: 'activities' },
      { to: '/crm/360', label: 'Customer 360', perm: 'crm.view' },
    ],
  },
  {
    section: 'Sales',
    items: [
      { to: '/sales', label: 'Sales Dashboard', perm: 'sales.view' },
      { to: '/sales/quotations', label: 'Quotations', perm: 'sales.view', resource: 'quotations' },
      { to: '/sales/quotation-builder', label: 'Quotation Builder', perm: 'sales.edit' },
      { to: '/sales/bookings', label: 'Bookings', perm: 'sales.view', resource: 'bookings' },
      { to: '/sales/reservations', label: 'Reservations', perm: 'sales.view', resource: 'reservations' },
    ],
  },
  {
    section: 'Travel Operations',
    items: [
      { to: '/travel', label: 'Operations Dashboard', perm: 'travel.view' },
      { to: '/travel/requests', label: 'Travel Requests', perm: 'travel.view', resource: 'travel-requests' },
      { to: '/travel/itineraries', label: 'Itineraries', perm: 'travel.view', resource: 'itineraries' },
      { to: '/travel/transfers', label: 'Airport Transfers', perm: 'travel.view', resource: 'transfers' },
    ],
  },
  {
    section: 'Student Services',
    items: [
      { to: '/students', label: 'Student Dashboard', perm: 'student.view' },
      { to: '/students/profiles', label: 'Student Profiles', perm: 'student.view', resource: 'student-profiles' },
      { to: '/students/cases', label: 'Student Cases', perm: 'student.view', resource: 'student-cases' },
    ],
  },
  {
    section: 'Global Workforce',
    items: [
      { to: '/workforce', label: 'Workforce Dashboard', perm: 'workforce.view' },
      { to: '/workforce/employers', label: 'Employers', perm: 'workforce.view', resource: 'employers' },
      { to: '/workforce/job-orders', label: 'Job Orders', perm: 'workforce.view', resource: 'job-orders' },
      { to: '/workforce/candidates', label: 'Candidates', perm: 'workforce.view', resource: 'candidates' },
      { to: '/workforce/applications', label: 'Applications', perm: 'workforce.view', resource: 'applications' },
      { to: '/workforce/placements', label: 'Placements', perm: 'workforce.view', resource: 'placements' },
    ],
  },
  {
    section: 'Suppliers',
    items: [
      { to: '/suppliers', label: 'Supplier Dashboard', perm: 'suppliers.view' },
      { to: '/suppliers/list', label: 'All Suppliers', perm: 'suppliers.view', resource: 'suppliers' },
      { to: '/suppliers/rates', label: 'Supplier Rates', perm: 'suppliers.view', resource: 'supplier-rates' },
      { to: '/suppliers/contracts', label: 'Contracts', perm: 'suppliers.view', resource: 'supplier-contracts' },
    ],
  },
  {
    section: 'Finance',
    items: [
      { to: '/finance', label: 'Finance Dashboard', perm: 'finance.view' },
      { to: '/finance/invoices', label: 'Customer Invoices', perm: 'finance.view', resource: 'invoices' },
      { to: '/finance/payments', label: 'Customer Payments', perm: 'finance.view', resource: 'payments' },
      { to: '/finance/expenses', label: 'Expenses', perm: 'finance.view', resource: 'expenses' },
      { to: '/finance/supplier-bills', label: 'Supplier Bills', perm: 'finance.view', resource: 'supplier-bills' },
    ],
  },
  {
    section: 'Marketing',
    items: [
      { to: '/marketing', label: 'Marketing Dashboard', perm: 'marketing.view' },
      { to: '/marketing/campaigns', label: 'Campaigns', perm: 'marketing.view', resource: 'campaigns' },
      { to: '/marketing/content', label: 'Content Calendar', perm: 'marketing.view', resource: 'content-items' },
    ],
  },
  {
    section: 'Customer Support',
    items: [
      { to: '/support', label: 'Support Dashboard', perm: 'support.view' },
      { to: '/support/tickets', label: 'Tickets', perm: 'support.view', resource: 'tickets' },
    ],
  },
  {
    section: 'Reports',
    items: [
      { to: '/reports', label: 'Reports Centre', perm: 'reports.view' },
      { to: '/documents', label: 'Documents', perm: 'documents.view', resource: 'documents' },
    ],
  },
  {
    section: 'Administration',
    items: [
      { to: '/users', label: 'Users', perm: 'users.view' },
      { to: '/roles', label: 'Roles', perm: 'rbac.view' },
      { to: '/audit', label: 'Audit Logs', perm: 'audit.view' },
    ],
  },
];

export const resourceFields: Record<
  string,
  Array<{ key: string; label: string; type?: string; required?: boolean }>
> = {
  contacts: [
    { key: 'firstName', label: 'First name', required: true },
    { key: 'lastName', label: 'Last name', required: true },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'phone', label: 'Phone' },
    { key: 'whatsapp', label: 'WhatsApp' },
    { key: 'country', label: 'Country' },
    { key: 'customerType', label: 'Customer type' },
    { key: 'source', label: 'Source' },
    { key: 'status', label: 'Status' },
    { key: 'notes', label: 'Notes', type: 'textarea' },
  ],
  organizations: [
    { key: 'legalName', label: 'Legal name', required: true },
    { key: 'tradingName', label: 'Trading name' },
    { key: 'orgType', label: 'Type', required: true },
    { key: 'country', label: 'Country' },
    { key: 'website', label: 'Website' },
    { key: 'status', label: 'Status' },
    { key: 'notes', label: 'Notes', type: 'textarea' },
  ],
  leads: [
    { key: 'fullName', label: 'Full name', required: true },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'phone', label: 'Phone' },
    { key: 'serviceInterest', label: 'Service interest' },
    { key: 'source', label: 'Source' },
    { key: 'country', label: 'Country' },
    { key: 'priority', label: 'Priority' },
    { key: 'status', label: 'Status' },
    { key: 'requirements', label: 'Requirements', type: 'textarea' },
  ],
  enquiries: [
    { key: 'serviceLine', label: 'Service line', required: true },
    { key: 'subject', label: 'Subject', required: true },
    { key: 'details', label: 'Details', type: 'textarea' },
    { key: 'status', label: 'Status' },
    { key: 'channel', label: 'Channel' },
  ],
  opportunities: [
    { key: 'title', label: 'Title', required: true },
    { key: 'serviceLine', label: 'Service line', required: true },
    { key: 'stage', label: 'Stage' },
    { key: 'currency', label: 'Currency' },
    { key: 'amountNature', label: 'Amount nature' },
  ],
  tasks: [
    { key: 'title', label: 'Title', required: true },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'status', label: 'Status' },
    { key: 'priority', label: 'Priority' },
  ],
  activities: [
    { key: 'activityType', label: 'Type', required: true },
    { key: 'subject', label: 'Subject', required: true },
    { key: 'body', label: 'Body', type: 'textarea' },
    { key: 'channel', label: 'Channel' },
  ],
  pages: [
    { key: 'title', label: 'Title', required: true },
    { key: 'slug', label: 'Slug' },
    { key: 'status', label: 'Status' },
    { key: 'pageType', label: 'Page type' },
    { key: 'seoTitle', label: 'SEO title' },
    { key: 'seoDescription', label: 'SEO description', type: 'textarea' },
  ],
  destinations: [
    { key: 'name', label: 'Name', required: true },
    { key: 'slug', label: 'Slug' },
    { key: 'country', label: 'Country' },
    { key: 'region', label: 'Region' },
    { key: 'summary', label: 'Summary', type: 'textarea' },
    { key: 'status', label: 'Status' },
  ],
  packages: [
    { key: 'name', label: 'Name', required: true },
    { key: 'slug', label: 'Slug' },
    { key: 'packageType', label: 'Package type', required: true },
    { key: 'summary', label: 'Summary', type: 'textarea' },
    { key: 'status', label: 'Status' },
    { key: 'currency', label: 'Currency' },
    { key: 'priceNature', label: 'Price nature' },
  ],
  articles: [
    { key: 'title', label: 'Title', required: true },
    { key: 'slug', label: 'Slug' },
    { key: 'excerpt', label: 'Excerpt', type: 'textarea' },
    { key: 'body', label: 'Body', type: 'textarea' },
    { key: 'status', label: 'Status' },
    { key: 'category', label: 'Category' },
  ],
  media: [
    { key: 'title', label: 'Title', required: true },
    { key: 'fileName', label: 'File name', required: true },
    { key: 'mimeType', label: 'MIME type', required: true },
    { key: 'storageKey', label: 'Storage key', required: true },
    { key: 'altText', label: 'Alt text' },
    { key: 'folder', label: 'Folder' },
  ],
  faqs: [
    { key: 'question', label: 'Question', required: true },
    { key: 'answer', label: 'Answer', type: 'textarea', required: true },
    { key: 'category', label: 'Category' },
    { key: 'status', label: 'Status' },
  ],
  testimonials: [
    { key: 'authorName', label: 'Author', required: true },
    { key: 'quote', label: 'Quote', type: 'textarea', required: true },
    { key: 'serviceLine', label: 'Service line' },
    { key: 'status', label: 'Status' },
  ],
  menus: [
    { key: 'key', label: 'Key', required: true },
    { key: 'name', label: 'Name', required: true },
  ],
  redirects: [
    { key: 'fromPath', label: 'From path', required: true },
    { key: 'toPath', label: 'To path', required: true },
    { key: 'statusCode', label: 'Status code', type: 'number' },
  ],
  quotations: [
    { key: 'serviceLine', label: 'Service line', required: true },
    { key: 'status', label: 'Status' },
    { key: 'currency', label: 'Currency' },
    { key: 'termsText', label: 'Terms', type: 'textarea' },
    { key: 'customerNotes', label: 'Customer notes', type: 'textarea' },
  ],
  bookings: [
    { key: 'serviceLine', label: 'Service line', required: true },
    { key: 'status', label: 'Status' },
    { key: 'paymentStatus', label: 'Payment status' },
    { key: 'notes', label: 'Notes', type: 'textarea' },
  ],
  reservations: [
    { key: 'bookingId', label: 'Booking ID', required: true },
    { key: 'reservationType', label: 'Type', required: true },
    { key: 'supplierRef', label: 'Supplier ref' },
    { key: 'status', label: 'Status' },
  ],
  'travel-requests': [
    { key: 'serviceType', label: 'Service type', required: true },
    { key: 'origin', label: 'Origin' },
    { key: 'destination', label: 'Destination' },
    { key: 'status', label: 'Status' },
    { key: 'preferences', label: 'Preferences', type: 'textarea' },
  ],
  itineraries: [
    { key: 'title', label: 'Title', required: true },
    { key: 'status', label: 'Status' },
  ],
  transfers: [
    { key: 'pickup', label: 'Pickup', required: true },
    { key: 'dropoff', label: 'Drop-off', required: true },
    { key: 'passengers', label: 'Passengers', type: 'number' },
    { key: 'status', label: 'Status' },
    { key: 'driverName', label: 'Driver name' },
  ],
  'student-profiles': [
    { key: 'contactId', label: 'Contact ID', required: true },
    { key: 'institutionName', label: 'Institution' },
    { key: 'destinationCountry', label: 'Destination country' },
    { key: 'status', label: 'Status' },
  ],
  'student-cases': [
    { key: 'studentProfileId', label: 'Student profile ID', required: true },
    { key: 'title', label: 'Title', required: true },
    { key: 'status', label: 'Status' },
    { key: 'notes', label: 'Notes', type: 'textarea' },
  ],
  employers: [
    { key: 'organizationId', label: 'Organization ID', required: true },
    { key: 'industry', label: 'Industry' },
    { key: 'country', label: 'Country' },
    { key: 'status', label: 'Status' },
  ],
  'job-orders': [
    { key: 'employerProfileId', label: 'Employer profile ID', required: true },
    { key: 'title', label: 'Title', required: true },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'location', label: 'Location' },
    { key: 'status', label: 'Status' },
  ],
  candidates: [
    { key: 'contactId', label: 'Contact ID', required: true },
    { key: 'nationality', label: 'Nationality' },
    { key: 'status', label: 'Status' },
    { key: 'notes', label: 'Notes', type: 'textarea' },
  ],
  applications: [
    { key: 'jobOrderId', label: 'Job order ID', required: true },
    { key: 'candidateId', label: 'Candidate ID', required: true },
    { key: 'status', label: 'Status' },
  ],
  placements: [
    { key: 'applicationId', label: 'Application ID', required: true },
    { key: 'candidateId', label: 'Candidate ID', required: true },
    { key: 'status', label: 'Status' },
  ],
  suppliers: [
    { key: 'name', label: 'Name', required: true },
    { key: 'supplierType', label: 'Type', required: true },
    { key: 'status', label: 'Status' },
    { key: 'country', label: 'Country' },
    { key: 'notes', label: 'Notes', type: 'textarea' },
  ],
  'supplier-rates': [
    { key: 'supplierId', label: 'Supplier ID', required: true },
    { key: 'serviceName', label: 'Service', required: true },
    { key: 'amount', label: 'Amount', type: 'number', required: true },
    { key: 'currency', label: 'Currency' },
    { key: 'effectiveFrom', label: 'Effective from', type: 'date', required: true },
    { key: 'source', label: 'Source' },
  ],
  'supplier-contracts': [
    { key: 'supplierId', label: 'Supplier ID', required: true },
    { key: 'title', label: 'Title', required: true },
    { key: 'status', label: 'Status' },
  ],
  invoices: [
    { key: 'currency', label: 'Currency' },
    { key: 'status', label: 'Status' },
    { key: 'notes', label: 'Notes', type: 'textarea' },
  ],
  payments: [
    { key: 'amount', label: 'Amount', type: 'number', required: true },
    { key: 'currency', label: 'Currency' },
    { key: 'method', label: 'Method' },
    { key: 'receivedAt', label: 'Received at', type: 'datetime-local', required: true },
    { key: 'externalRef', label: 'External ref' },
  ],
  expenses: [
    { key: 'category', label: 'Category', required: true },
    { key: 'description', label: 'Description', required: true },
    { key: 'amount', label: 'Amount', type: 'number', required: true },
    { key: 'currency', label: 'Currency' },
    { key: 'incurredAt', label: 'Incurred at', type: 'date', required: true },
  ],
  'supplier-bills': [
    { key: 'number', label: 'Number', required: true },
    { key: 'total', label: 'Total', type: 'number', required: true },
    { key: 'currency', label: 'Currency' },
    { key: 'status', label: 'Status' },
  ],
  campaigns: [
    { key: 'name', label: 'Name', required: true },
    { key: 'objective', label: 'Objective' },
    { key: 'platform', label: 'Platform' },
    { key: 'status', label: 'Status' },
    { key: 'utmCampaign', label: 'UTM campaign' },
  ],
  'content-items': [
    { key: 'title', label: 'Title', required: true },
    { key: 'channel', label: 'Channel' },
    { key: 'status', label: 'Status' },
    { key: 'body', label: 'Body', type: 'textarea' },
  ],
  tickets: [
    { key: 'subject', label: 'Subject', required: true },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'status', label: 'Status' },
    { key: 'priority', label: 'Priority' },
    { key: 'channel', label: 'Channel' },
  ],
  documents: [
    { key: 'title', label: 'Title', required: true },
    { key: 'category', label: 'Category', required: true },
    { key: 'entityType', label: 'Entity type', required: true },
    { key: 'entityId', label: 'Entity ID', required: true },
    { key: 'storageKey', label: 'Storage key', required: true },
    { key: 'sensitivity', label: 'Sensitivity' },
  ],
};
