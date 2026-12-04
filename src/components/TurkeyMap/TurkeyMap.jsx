import { location } from '../../data/siteContent';
import './TurkeyMap.css';

// Keyless Google Maps embed. Query by coordinates so Google drops a single pin
// on the office (an address search matches several nearby places).
const EMBED_URL = `https://www.google.com/maps?q=${location.lat},${location.lng}&z=11&hl=en&output=embed`;

function TurkeyMap() {
  return (
    <div className="turkey-map">
      <div className="turkey-map__surface">
        <iframe
          className="turkey-map__canvas"
          src={EMBED_URL}
          title={`Map of ThinkMetric office in ${location.city}, ${location.country}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default TurkeyMap;
