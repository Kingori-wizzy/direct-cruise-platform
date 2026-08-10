import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ErrorBoundary from './components/ui/ErrorBoundary';
import { Spinner } from './components/ui/StateBlocks';

const Home = lazy(() => import('./pages/Home'));
const Flights = lazy(() => import('./pages/Flights'));
const FlightDetails = lazy(() => import('./pages/FlightDetails'));
const Cruises = lazy(() => import('./pages/Cruises'));
const CruiseDetails = lazy(() => import('./pages/CruiseDetails'));
const PackageDetails = lazy(() => import('./pages/PackageDetails'));
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetails = lazy(() => import('./pages/DestinationDetails'));
const Offers = lazy(() => import('./pages/Offers'));
const About = lazy(() => import('./pages/About'));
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
const TourismHub = lazy(() => import('./pages/tourism/TourismHub'));
const HotelsPage = lazy(() => import('./pages/tourism/HotelsPage'));
const TourismPackagesPage = lazy(() => import('./pages/tourism/TourismPackagesPage'));
const CountryHub = lazy(() => import('./pages/tourism/CountryHub'));
const DestinationList = lazy(() => import('./pages/tourism/DestinationList'));
const DestinationDetail = lazy(() => import('./pages/tourism/DestinationDetail'));
const StayList = lazy(() => import('./pages/tourism/StayList'));
const StayDetail = lazy(() => import('./pages/tourism/StayDetail'));
const SafariList = lazy(() => import('./pages/tourism/SafariList'));
const SafariDetail = lazy(() => import('./pages/tourism/SafariDetail'));
const CategoryPage = lazy(() => import('./pages/tourism/CategoryPage'));
const GuideList = lazy(() => import('./pages/tourism/GuideList'));
const GuideDetail = lazy(() => import('./pages/tourism/GuideDetail'));
const WorkforceHub = lazy(() => import('./pages/workforce/WorkforceHub'));
const WorkforceService = lazy(() => import('./pages/workforce/WorkforceService'));
const WorkforceIndustry = lazy(() => import('./pages/workforce/WorkforceIndustry'));
const WorkforcePartnerships = lazy(() => import('./pages/workforce/WorkforcePartnerships'));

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
      <ErrorBoundary>
        <MainLayout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/flights/:id" element={<FlightDetails />} />
            <Route path="/cruises" element={<Cruises />} />
            <Route path="/cruises/:id" element={<CruiseDetails />} />
            <Route path="/packages" element={<Navigate to="/tourism/packages" replace />} />
            <Route path="/packages/:id" element={<PackageDetails />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetails />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Navigate to="/about#contact" replace />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/request-quote" element={<RequestQuote />} />
            <Route path="/booking-confirmation" element={<BookingConfirmation />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />

            <Route path="/tourism" element={<TourismHub />} />
            <Route path="/tourism/hotels" element={<HotelsPage />} />
            <Route path="/tourism/packages" element={<TourismPackagesPage />} />
            <Route path="/tourism/:countrySlug" element={<CountryHub />} />
            <Route path="/tourism/:countrySlug/destinations" element={<DestinationList />} />
            <Route path="/tourism/:countrySlug/destinations/:slug" element={<DestinationDetail />} />
            <Route path="/tourism/:countrySlug/stays" element={<StayList />} />
            <Route path="/tourism/:countrySlug/stays/:slug" element={<StayDetail />} />
            <Route path="/tourism/:countrySlug/safaris" element={<SafariList />} />
            <Route path="/tourism/:countrySlug/safaris/:slug" element={<SafariDetail />} />
            <Route path="/tourism/:countrySlug/categories/:categorySlug" element={<CategoryPage />} />
            <Route path="/tourism/:countrySlug/guides" element={<GuideList />} />
            <Route path="/tourism/:countrySlug/guides/:slug" element={<GuideDetail />} />

            <Route path="/student" element={<StudentHub />} />
            <Route path="/student/flights" element={<StudentFlights />} />
            <Route path="/student/insurance" element={<StudentInsurance />} />
            <Route path="/student/transfers" element={<StudentTransfers />} />
            <Route path="/arrival" element={<ArrivalLogistics />} />
            <Route path="/business" element={<BusinessDirectory />} />
            <Route path="/business/:id" element={<BusinessProfile />} />
            <Route path="/workforce" element={<WorkforceHub />} />
            <Route path="/workforce/partnerships" element={<WorkforcePartnerships />} />
            <Route path="/workforce/industries/:slug" element={<WorkforceIndustry />} />
            <Route path="/workforce/:slug" element={<WorkforceService />} />
            <Route path="/workers" element={<Navigate to="/workforce" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        </MainLayout>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
