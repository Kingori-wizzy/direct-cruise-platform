import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import { Spinner } from './components/ui/StateBlocks';

const Home = lazy(() => import('./pages/Home'));
const Flights = lazy(() => import('./pages/Flights'));
const FlightDetails = lazy(() => import('./pages/FlightDetails'));
const Cruises = lazy(() => import('./pages/Cruises'));
const CruiseDetails = lazy(() => import('./pages/CruiseDetails'));
const Packages = lazy(() => import('./pages/Packages'));
const PackageDetails = lazy(() => import('./pages/PackageDetails'));
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetails = lazy(() => import('./pages/DestinationDetails'));
const Offers = lazy(() => import('./pages/Offers'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const SearchResults = lazy(() => import('./pages/SearchResults'));
const RequestQuote = lazy(() => import('./pages/RequestQuote'));
const BookingConfirmation = lazy(() => import('./pages/BookingConfirmation'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));
const StudentHub = lazy(() => import('./pages/student/StudentHub'));
const StudentFlights = lazy(() => import('./pages/student/StudentFlights'));
const StudentInsurance = lazy(() => import('./pages/student/StudentInsurance'));
const StudentTransfers = lazy(() => import('./pages/student/StudentTransfers'));
const ArrivalLogistics = lazy(() => import('./pages/ArrivalLogistics'));
const BusinessDirectory = lazy(() => import('./pages/business/BusinessDirectory'));
const BusinessProfile = lazy(() => import('./pages/business/BusinessProfile'));

function PageFallback() {
  return (
    <div className="section">
      <Spinner label="Loading page…" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/flights/:id" element={<FlightDetails />} />
            <Route path="/cruises" element={<Cruises />} />
            <Route path="/cruises/:id" element={<CruiseDetails />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/packages/:id" element={<PackageDetails />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetails />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/request-quote" element={<RequestQuote />} />
            <Route path="/booking-confirmation" element={<BookingConfirmation />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/tourism" element={<Navigate to="/cruises" replace />} />
            <Route path="/student" element={<StudentHub />} />
            <Route path="/student/flights" element={<StudentFlights />} />
            <Route path="/student/insurance" element={<StudentInsurance />} />
            <Route path="/student/transfers" element={<StudentTransfers />} />
            <Route path="/arrival" element={<ArrivalLogistics />} />
            <Route path="/business" element={<BusinessDirectory />} />
            <Route path="/business/:id" element={<BusinessProfile />} />
            <Route path="/workers" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
