import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { airports } from '../../data/flights';
import './TravelSearch.css';

const TABS = [
  { id: 'all', label: 'Discover' },
  { id: 'flights', label: 'Flights' },
  { id: 'cruises', label: 'Cruises' },
  { id: 'packages', label: 'Packages' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'student', label: 'Student' },
  { id: 'business', label: 'Business' },
  { id: 'information', label: 'Info' },
];

export default function TravelSearch({ initialTab = 'all' }) {
  const navigate = useNavigate();
  const [tab, setTab] = useState(initialTab);
  const [discoverQuery, setDiscoverQuery] = useState('');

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

  const onSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({ type: tab });

    if (tab === 'all' || tab === 'destinations' || tab === 'student' || tab === 'business' || tab === 'information') {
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

  const isOmni = ['all', 'destinations', 'student', 'business', 'information'].includes(tab);

  return (
    <div className="nq-search">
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
        {isOmni && (
          <div className="nq-search__omni">
            <label htmlFor="discover-q">What are you looking for?</label>
            <input
              id="discover-q"
              className="form-input"
              placeholder="e.g. Mediterranean cruise from Nairobi, student flights to Italy, construction companies in Kenya…"
              value={discoverQuery}
              onChange={(e) => setDiscoverQuery(e.target.value)}
            />
            <p className="nq-search__hint">
              Open Entry discovery across flights, cruises, packages, destinations, student logistics, business directory and travel information.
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
            <div>
              <label htmlFor="passengers">Passengers</label>
              <input id="passengers" type="number" min="1" max="9" className="form-input" value={flightForm.passengers} onChange={(e) => setFlightForm({ ...flightForm, passengers: e.target.value })} />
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
                <option value="cruise-package">Cruise package</option>
                <option value="family">Family</option>
                <option value="romance">Romance</option>
              </select>
            </div>
          </div>
        )}

        <div className="nq-search__actions">
          <button type="submit" className="btn btn--primary">
            {tab === 'all' ? 'Discover' : `Search ${tab}`}
          </button>
        </div>
      </form>
    </div>
  );
}
