import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { Shell } from './components/Shell';
import { LoginPage } from './pages/LoginPage';
import { OverviewPage } from './pages/OverviewPage';
import { UsersPage } from './pages/UsersPage';
import { RolesPage } from './pages/RolesPage';
import { AuditPage } from './pages/AuditPage';
import { ResourceListPage } from './pages/ResourceListPage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { ModuleDashboard } from './pages/ModuleDashboard';
import { PageBuilderPage } from './pages/PageBuilderPage';
import { QuotationBuilderPage } from './pages/QuotationBuilderPage';
import { Customer360Page } from './pages/Customer360Page';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="state">Loading session…</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Shell />
            </PrivateRoute>
          }
        >
          <Route index element={<OverviewPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="roles" element={<RolesPage />} />
          <Route path="audit" element={<AuditPage />} />

          <Route
            path="cms"
            element={
              <ModuleDashboard
                title="CMS Dashboard"
                description="Website content management — drafts never appear on public published endpoints."
                links={[
                  { to: '/cms/pages', label: 'Pages', resource: 'pages' },
                  { to: '/cms/page-builder', label: 'Page Builder' },
                  { to: '/cms/destinations', label: 'Destinations', resource: 'destinations' },
                  { to: '/cms/packages', label: 'Packages', resource: 'packages' },
                  { to: '/cms/media', label: 'Media', resource: 'media' },
                  { to: '/cms/articles', label: 'Articles', resource: 'articles' },
                ]}
              />
            }
          />
          <Route path="cms/pages" element={<ResourceListPage resource="pages" title="Website Pages" />} />
          <Route path="cms/page-builder" element={<PageBuilderPage />} />
          <Route path="cms/destinations" element={<ResourceListPage resource="destinations" title="Destinations" />} />
          <Route path="cms/packages" element={<ResourceListPage resource="packages" title="Packages" />} />
          <Route path="cms/articles" element={<ResourceListPage resource="articles" title="Blog / Journal" />} />
          <Route path="cms/media" element={<ResourceListPage resource="media" title="Media Library" />} />
          <Route path="cms/faqs" element={<ResourceListPage resource="faqs" title="FAQs" />} />
          <Route path="cms/testimonials" element={<ResourceListPage resource="testimonials" title="Testimonials" />} />
          <Route path="cms/menus" element={<ResourceListPage resource="menus" title="Menus" />} />
          <Route path="cms/redirects" element={<ResourceListPage resource="redirects" title="Redirects" />} />

          <Route
            path="crm"
            element={
              <ModuleDashboard
                title="CRM Dashboard"
                description="Contacts, leads, opportunities and customer history."
                links={[
                  { to: '/crm/contacts', label: 'Contacts', resource: 'contacts' },
                  { to: '/crm/leads', label: 'Leads', resource: 'leads' },
                  { to: '/crm/opportunities', label: 'Opportunities', resource: 'opportunities' },
                  { to: '/crm/360', label: 'Customer 360' },
                ]}
              />
            }
          />
          <Route path="crm/contacts" element={<ResourceListPage resource="contacts" title="Contacts" />} />
          <Route path="crm/organizations" element={<ResourceListPage resource="organizations" title="Organizations" />} />
          <Route path="crm/leads" element={<ResourceListPage resource="leads" title="Leads" />} />
          <Route path="crm/enquiries" element={<ResourceListPage resource="enquiries" title="Enquiries" />} />
          <Route path="crm/opportunities" element={<ResourceListPage resource="opportunities" title="Opportunities" />} />
          <Route path="crm/activities" element={<ResourceListPage resource="activities" title="Activities" />} />
          <Route path="crm/360" element={<Customer360Page />} />
          <Route path="tasks" element={<ResourceListPage resource="tasks" title="Tasks" />} />

          <Route
            path="sales"
            element={
              <ModuleDashboard
                title="Sales Dashboard"
                description="Quotations, bookings and reservations."
                links={[
                  { to: '/sales/quotations', label: 'Quotations', resource: 'quotations' },
                  { to: '/sales/quotation-builder', label: 'Quotation Builder' },
                  { to: '/sales/bookings', label: 'Bookings', resource: 'bookings' },
                  { to: '/sales/reservations', label: 'Reservations', resource: 'reservations' },
                ]}
              />
            }
          />
          <Route path="sales/quotations" element={<ResourceListPage resource="quotations" title="Quotations" />} />
          <Route path="sales/quotation-builder" element={<QuotationBuilderPage />} />
          <Route path="sales/bookings" element={<ResourceListPage resource="bookings" title="Bookings" />} />
          <Route path="sales/reservations" element={<ResourceListPage resource="reservations" title="Reservations" />} />

          <Route
            path="travel"
            element={
              <ModuleDashboard
                title="Travel Operations"
                description="Requests, itineraries and transfers. Catalogues are not live inventory."
                links={[
                  { to: '/travel/requests', label: 'Travel Requests', resource: 'travel-requests' },
                  { to: '/travel/itineraries', label: 'Itineraries', resource: 'itineraries' },
                  { to: '/travel/transfers', label: 'Transfers', resource: 'transfers' },
                ]}
              />
            }
          />
          <Route path="travel/requests" element={<ResourceListPage resource="travel-requests" title="Travel Requests" />} />
          <Route path="travel/itineraries" element={<ResourceListPage resource="itineraries" title="Itineraries" />} />
          <Route path="travel/transfers" element={<ResourceListPage resource="transfers" title="Transfers" />} />

          <Route
            path="students"
            element={
              <ModuleDashboard
                title="Student Services"
                description="Accepted students only — not an admissions platform."
                links={[
                  { to: '/students/profiles', label: 'Profiles', resource: 'student-profiles' },
                  { to: '/students/cases', label: 'Cases', resource: 'student-cases' },
                ]}
              />
            }
          />
          <Route path="students/profiles" element={<ResourceListPage resource="student-profiles" title="Student Profiles" />} />
          <Route path="students/cases" element={<ResourceListPage resource="student-cases" title="Student Cases" />} />

          <Route
            path="workforce"
            element={
              <ModuleDashboard
                title="Workforce"
                description="Employers, job orders and candidates. No employment or visa guarantees."
                links={[
                  { to: '/workforce/employers', label: 'Employers', resource: 'employers' },
                  { to: '/workforce/job-orders', label: 'Job Orders', resource: 'job-orders' },
                  { to: '/workforce/candidates', label: 'Candidates', resource: 'candidates' },
                  { to: '/workforce/applications', label: 'Applications', resource: 'applications' },
                  { to: '/workforce/placements', label: 'Placements', resource: 'placements' },
                ]}
              />
            }
          />
          <Route path="workforce/employers" element={<ResourceListPage resource="employers" title="Employers" />} />
          <Route path="workforce/job-orders" element={<ResourceListPage resource="job-orders" title="Job Orders" />} />
          <Route path="workforce/candidates" element={<ResourceListPage resource="candidates" title="Candidates" />} />
          <Route path="workforce/applications" element={<ResourceListPage resource="applications" title="Applications" />} />
          <Route path="workforce/placements" element={<ResourceListPage resource="placements" title="Placements" />} />

          <Route
            path="suppliers"
            element={
              <ModuleDashboard
                title="Suppliers"
                description="Verification required before treating suppliers as approved."
                links={[
                  { to: '/suppliers/list', label: 'Suppliers', resource: 'suppliers' },
                  { to: '/suppliers/rates', label: 'Rates', resource: 'supplier-rates' },
                  { to: '/suppliers/contracts', label: 'Contracts', resource: 'supplier-contracts' },
                ]}
              />
            }
          />
          <Route path="suppliers/list" element={<ResourceListPage resource="suppliers" title="Suppliers" />} />
          <Route path="suppliers/rates" element={<ResourceListPage resource="supplier-rates" title="Supplier Rates" />} />
          <Route path="suppliers/contracts" element={<ResourceListPage resource="supplier-contracts" title="Supplier Contracts" />} />

          <Route
            path="finance"
            element={
              <ModuleDashboard
                title="Finance"
                description="Recorded invoices and payments only — no payment gateway."
                links={[
                  { to: '/finance/invoices', label: 'Invoices', resource: 'invoices' },
                  { to: '/finance/payments', label: 'Payments', resource: 'payments' },
                  { to: '/finance/expenses', label: 'Expenses', resource: 'expenses' },
                  { to: '/finance/supplier-bills', label: 'Supplier Bills', resource: 'supplier-bills' },
                ]}
              />
            }
          />
          <Route path="finance/invoices" element={<ResourceListPage resource="invoices" title="Invoices" />} />
          <Route path="finance/payments" element={<ResourceListPage resource="payments" title="Payments" />} />
          <Route path="finance/expenses" element={<ResourceListPage resource="expenses" title="Expenses" />} />
          <Route path="finance/supplier-bills" element={<ResourceListPage resource="supplier-bills" title="Supplier Bills" />} />

          <Route
            path="marketing"
            element={
              <ModuleDashboard
                title="Marketing"
                description="Campaign planning records — paid ads not activated."
                links={[
                  { to: '/marketing/campaigns', label: 'Campaigns', resource: 'campaigns' },
                  { to: '/marketing/content', label: 'Content', resource: 'content-items' },
                ]}
              />
            }
          />
          <Route path="marketing/campaigns" element={<ResourceListPage resource="campaigns" title="Campaigns" />} />
          <Route path="marketing/content" element={<ResourceListPage resource="content-items" title="Content Calendar" />} />

          <Route
            path="support"
            element={
              <ModuleDashboard
                title="Customer Support"
                description="Tickets and internal follow-up."
                links={[{ to: '/support/tickets', label: 'Tickets', resource: 'tickets' }]}
              />
            }
          />
          <Route path="support/tickets" element={<ResourceListPage resource="tickets" title="Support Tickets" />} />

          <Route
            path="reports"
            element={
              <ModuleDashboard
                title="Reports Centre"
                description="Use module lists and executive dashboard for actual counts. Custom exports expand later."
                links={[
                  { to: '/', label: 'Executive metrics' },
                  { to: '/sales/quotations', label: 'Quotations' },
                  { to: '/finance/invoices', label: 'Invoices' },
                  { to: '/crm/leads', label: 'Leads' },
                ]}
              />
            }
          />
          <Route path="documents" element={<ResourceListPage resource="documents" title="Documents" />} />

          <Route path="records/:resource" element={<ResourceListPage />} />
          <Route path="records/:resource/:id" element={<ResourceDetailPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
