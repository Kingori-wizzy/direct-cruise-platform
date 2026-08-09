import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { airports } from '../../data/flights';
import MagneticButton from '../ui/MagneticButton';
import './TravelSearch.css';

const TABS = [
  { id: 'all', label: 'Discover' },
  { id: 'tourism', label: 'Tourism' },
  { id: 'flights', label: 'Flights' },
  { id: 'cruises', label: 'Cruises' },
  { id: 'packages', label: 'Packages' },
  { id: 'destinations', label: 'Med Ports' },
  { id: 'student', label: 'Student' },
  { id: 'business', label: 'Business' },
  { id: 'workforce', label: 'Workforce' },
  { id: 'information', label: 'Info' },
];

const SUGGESTIONS = [
  'Maasai Mara safari',
  'Diani Beach',
  'Amboseli elephants',
  'Lamu UNESCO',
  'Mediterranean balcony cruise',
  'Nairobi to Barcelona',
  'Student flights Italy',
  'Flight + hotel Barcelona',
];

export default function TravelSearch({ initialTab = 'all' }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(initialTab);
  const [discoverQuery, setDiscoverQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [travellersOpen, setTravellersOpen] = useState(false);

  const [flightForm, setFlightForm] = useState({
    origin: 'NBO',
    destination: 'BCN',
    departureDate: '',
    returnDate: '',
    passengers: 2,
    cabinClass: 'economy',
  });

  const [cruiseForm, setCruiseForm] = useState({
    destination: 'all',
    departurePort: 'all',
    cruiseLine: 'all',
    duration: 'all',
    cabinType: 'all',
    departureMonth: 'all',
  });

  const [packageForm, setPackageForm] = useState({
    destination: 'all',
    travelDates: '',
    budget: 'all',
    travellers: 2,
    packageType: 'all',
  });

  const destinationOptions = useMemo(
    () => [
      { value: 'all', label: 'Any destination' },
      { value: 'Mediterranean', label: 'Mediterranean' },
      { value: 'Greek', label: 'Greek Islands' },
      { value: 'Adriatic', label: 'Adriatic' },
      { value: 'Barcelona', label: 'Barcelona' },
      { value: 'Athens', label: 'Athens' },
      { value: 'Venice', label: 'Venice' },
    ],
    []
  );

  const filteredSuggestions = SUGGESTIONS.filter((s) =>
    !discoverQuery || s.toLowerCase().includes(discoverQuery.toLowerCase())
  );

  const onSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({ type: tab });

    if (['all', 'destinations', 'student', 'business', 'workforce', 'information', 'tourism'].includes(tab)) {
      if (discoverQuery.trim()) params.set('q', discoverQuery.trim());
      navigate(`/search?${params.toString()}`);
      return;
    }

    if (tab === 'flights') {
      Object.entries(flightForm).forEach(([k, v]) => v && params.set(k, v));
    } else if (tab === 'cruises') {
      Object.entries(cruiseForm).forEach(([k, v]) => v && params.set(k, v));
    } else {
      Object.entries(packageForm).forEach(([k, v]) => v && params.set(k, v));
    }

    navigate(`/search?${params.toString()}`);
  };

  const isOmni = ['all', 'destinations', 'student', 'business', 'workforce', 'information', 'tourism'].includes(tab);

  return (
    <motion.div
      className="nq-search"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      <div className="nq-search__tabs" role="tablist" aria-label="Search type">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`nq-search__tab${tab === item.id ? ' is-active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <form className="nq-search__form" onSubmit={onSubmit}>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
          >
            {isOmni && (
              <div className="nq-search__omni">
                <label htmlFor="discover-q">What are you looking for?</label>
                <div className="nq-search__omni-field">
                  <input
                    id="discover-q"
                    className="form-input nq-search__input-lg"
                    placeholder="Mediterranean cruise, student flights, vetted companies…"
                    value={discoverQuery}
                    onChange={(e) => setDiscoverQuery(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
                    autoComplete="off"
                  />
                  {showSuggestions && filteredSuggestions.length > 0 ? (
                    <ul className="nq-search__suggestions" role="listbox">
                      {filteredSuggestions.map((s) => (
                        <li key={s}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setDiscoverQuery(s);
                              setShowSuggestions(false);
                            }}
                          >
                            {s}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <p className="nq-search__hint">
                  Open Entry discovery across flights, cruises, packages, destinations, student logistics, business and travel information.
                </p>
              </div>
            )}

            {tab === 'flights' && (
              <div className="nq-search__grid">
                <div>
                  <label htmlFor="origin">Origin</label>
                  <select id="origin" className="form-input" value={flightForm.origin} onChange={(e) => setFlightForm({ ...flightForm, origin: e.target.value })}>
                    {airports.map((a) => (
                      <option key={a.code} value={a.code}>{a.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="destination">Destination</label>
                  <select id="destination" className="form-input" value={flightForm.destination} onChange={(e) => setFlightForm({ ...flightForm, destination: e.target.value })}>
                    {airports.filter((a) => a.code !== 'NBO').map((a) => (
                      <option key={a.code} value={a.code}>{a.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="departureDate">Departure</label>
                  <input id="departureDate" type="date" className="form-input" value={flightForm.departureDate} onChange={(e) => setFlightForm({ ...flightForm, departureDate: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="returnDate">Return</label>
                  <input id="returnDate" type="date" className="form-input" value={flightForm.returnDate} onChange={(e) => setFlightForm({ ...flightForm, returnDate: e.target.value })} />
                </div>
                <div className="nq-search__travellers">
                  <label htmlFor="passengers">Travellers</label>
                  <button
                    type="button"
                    id="passengers"
                    className="form-input nq-search__traveller-btn"
                    onClick={() => setTravellersOpen((o) => !o)}
                    aria-expanded={travellersOpen}
                  >
                    {flightForm.passengers} traveller{Number(flightForm.passengers) === 1 ? '' : 's'}
                  </button>
                  {travellersOpen ? (
                    <div className="nq-search__traveller-panel">
                      <button type="button" onClick={() => setFlightForm((f) => ({ ...f, passengers: Math.max(1, Number(f.passengers) - 1) }))}>−</button>
                      <span>{flightForm.passengers}</span>
                      <button type="button" onClick={() => setFlightForm((f) => ({ ...f, passengers: Math.min(9, Number(f.passengers) + 1) }))}>+</button>
                    </div>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="cabinClass">Cabin class</label>
                  <select id="cabinClass" className="form-input" value={flightForm.cabinClass} onChange={(e) => setFlightForm({ ...flightForm, cabinClass: e.target.value })}>
                    <option value="economy">Economy</option>
                    <option value="premium">Premium</option>
                    <option value="business">Business</option>
                  </select>
                </div>
              </div>
            )}

            {tab === 'cruises' && (
              <div className="nq-search__grid">
                <div>
                  <label htmlFor="cruiseDest">Destination</label>
                  <select id="cruiseDest" className="form-input" value={cruiseForm.destination} onChange={(e) => setCruiseForm({ ...cruiseForm, destination: e.target.value })}>
                    {destinationOptions.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="departurePort">Departure port</label>
                  <select id="departurePort" className="form-input" value={cruiseForm.departurePort} onChange={(e) => setCruiseForm({ ...cruiseForm, departurePort: e.target.value })}>
                    <option value="all">Any port</option>
                    <option value="Genoa">Genoa</option>
                    <option value="Athens">Athens</option>
                    <option value="Venice">Venice</option>
                    <option value="Barcelona">Barcelona</option>
                    <option value="Civitavecchia">Civitavecchia</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="cruiseLine">Cruise line</label>
                  <select id="cruiseLine" className="form-input" value={cruiseForm.cruiseLine} onChange={(e) => setCruiseForm({ ...cruiseForm, cruiseLine: e.target.value })}>
                    <option value="all">Any line</option>
                    <option value="MSC">MSC Cruises</option>
                    <option value="Costa">Costa Cruises</option>
                    <option value="Royal">Royal Caribbean</option>
                    <option value="Norwegian">Norwegian</option>
                    <option value="Celebrity">Celebrity</option>
                    <option value="Princess">Princess</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="duration">Duration</label>
                  <select id="duration" className="form-input" value={cruiseForm.duration} onChange={(e) => setCruiseForm({ ...cruiseForm, duration: e.target.value })}>
                    <option value="all">Any</option>
                    <option value="7">Up to 7 days</option>
                    <option value="8">Up to 8 days</option>
                    <option value="10">Up to 10 days</option>
                    <option value="14">Up to 14 days</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="cabinType">Cabin type</label>
                  <select id="cabinType" className="form-input" value={cruiseForm.cabinType} onChange={(e) => setCruiseForm({ ...cruiseForm, cabinType: e.target.value })}>
                    <option value="all">Any cabin</option>
                    <option value="interior">Interior</option>
                    <option value="oceanview">Ocean View</option>
                    <option value="balcony">Balcony</option>
                    <option value="suite">Suite</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="departureMonth">Departure month</label>
                  <select id="departureMonth" className="form-input" value={cruiseForm.departureMonth} onChange={(e) => setCruiseForm({ ...cruiseForm, departureMonth: e.target.value })}>
                    <option value="all">Any month</option>
                    <option value="2026-06">June 2026</option>
                    <option value="2026-07">July 2026</option>
                    <option value="2026-08">August 2026</option>
                    <option value="2026-09">September 2026</option>
                  </select>
                </div>
              </div>
            )}

            {tab === 'packages' && (
              <div className="nq-search__grid">
                <div>
                  <label htmlFor="pkgDest">Destination</label>
                  <select id="pkgDest" className="form-input" value={packageForm.destination} onChange={(e) => setPackageForm({ ...packageForm, destination: e.target.value })}>
                    {destinationOptions.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="travelDates">Travel dates</label>
                  <input id="travelDates" type="month" className="form-input" value={packageForm.travelDates} onChange={(e) => setPackageForm({ ...packageForm, travelDates: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="budget">Budget</label>
                  <select id="budget" className="form-input" value={packageForm.budget} onChange={(e) => setPackageForm({ ...packageForm, budget: e.target.value })}>
                    <option value="all">Any budget</option>
                    <option value="value">Value</option>
                    <option value="premium">Premium</option>
                    <option value="luxury">Luxury</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="travellers">Travellers</label>
                  <input id="travellers" type="number" min="1" max="12" className="form-input" value={packageForm.travellers} onChange={(e) => setPackageForm({ ...packageForm, travellers: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="packageType">Package type</label>
                  <select id="packageType" className="form-input" value={packageForm.packageType} onChange={(e) => setPackageForm({ ...packageForm, packageType: e.target.value })}>
                    <option value="all">Any type</option>
                    <option value="flight-cruise">Flight + Cruise</option>
                    <option value="flight-hotel">Flight + Hotel</option>
                    <option value="cruise-hotel">Cruise + Hotel</option>
                    <option value="complete">Complete Holiday</option>
                  </select>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="nq-search__actions">
          <MagneticButton type="submit" variant="primary">
            {tab === 'all' ? 'Discover journeys' : `Search ${tab}`}
          </MagneticButton>
        </div>
      </form>
    </motion.div>
  );
}
