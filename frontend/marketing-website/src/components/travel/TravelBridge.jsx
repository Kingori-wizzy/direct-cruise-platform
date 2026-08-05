import { Link } from 'react-router-dom';
import { Reveal, Stagger, RevealItem } from '../motion/Reveal';
import MagneticButton from '../ui/MagneticButton';
import { travelBridgeLinks } from '../../brand/navigation';
import './TravelBridge.css';

/**
 * Persistent connector so visitors can reach Flights & Cruises
 * from Tourism, Student, Business and Arrival experiences.
 */
export default function TravelBridge({
  title = 'Continue your journey by air or sea',
  lead = 'Neptune Quest connects every experience to flights from Nairobi and Mediterranean cruise itineraries. Jump in from here — anytime.',
  showPackages = true,
}) {
  const links = showPackages
    ? travelBridgeLinks
    : travelBridgeLinks.filter((l) => l.path !== '/tourism/packages');

  return (
    <section className="section section--immersive nq-travel-bridge" aria-labelledby="travel-bridge-heading">
      <div className="container">
        <Reveal className="home-section-header">
          <div>
            <p className="section__eyebrow">Flights · Cruises · Packages</p>
            <h2 id="travel-bridge-heading" className="section__title">{title}</h2>
            <p className="section__lead">{lead}</p>
          </div>
          <div className="nq-travel-bridge__actions">
            <MagneticButton to="/flights" variant="primary">Flights</MagneticButton>
            <MagneticButton to="/cruises" variant="ghost">Cruises</MagneticButton>
          </div>
        </Reveal>

        <Stagger className="grid-2">
          {links.map((item) => (
            <RevealItem key={item.path}>
              <Link to={item.path} className="nq-travel-bridge__card">
                <p className="section__eyebrow">{item.eyebrow}</p>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
                <span className="nq-travel-bridge__cta">Open →</span>
              </Link>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
