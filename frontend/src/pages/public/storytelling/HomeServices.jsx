import { vehicleGuides } from "../vehicleGuides";
import { ArrowRight, ArrowUpRight, CarFront } from "lucide-react";
import { Link } from "react-router-dom";
import { TechnicalIllustration } from "../../../components/illustrations/TechnicalIllustration";
import { services } from "../content";
import "./HomeServices.css";

// Show complete chargers before individual parts. Keep Services' section IDs.
const equipment = ["ac", "dc", "pcb", "power"].map((key) =>
  services.find(({ id }) => id === key),
);

export function HomeServices() {
  return (
    <section
      className="rx-story-services"
      aria-labelledby="home-services-title"
    >
      <div className="rx-equipment-heading">
        <div>
          <p className="rx-eyebrow">Repair services</p>
          <h2 id="home-services-title">What needs repair?</h2>
        </div>
        <p>
          Unsure which type you have?{" "}
          <Link to="/repairs/new">
            Describe the fault <ArrowRight aria-hidden="true" />
          </Link>
        </p>
      </div>
      <div className="rx-story-preview-grid">
        {equipment.map(({ id, name, faultExample }) => (
          <Link to={`/services#${id}`} key={id} className="rx-story-preview">
            <div className="rx-equipment-visual">
              <TechnicalIllustration
                asset={id}
                decorative
                sizes="(max-width: 580px) 28vw, 260px"
              />
            </div>
            <div className="rx-equipment-copy">
              <h3>{id === "power" ? "Power modules" : name}</h3>
              <p>{faultExample}</p>
            </div>
            <span className="rx-equipment-arrow">
              <ArrowUpRight aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
      <Link className="rx-nexon-service-link" to="/nexon-ev-charger-repair">
        <CarFront aria-hidden="true" />
        <div>
          <h3>Tata Nexon EV charger repair</h3>
          <p>Check repair options for your portable charger or home wallbox.</p>
        </div>
        <span>
          View Nexon guide <ArrowRight aria-hidden="true" />
        </span>
      </Link>
      <nav className="rx-vehicle-links" aria-label="More EV charger guides">
        {vehicleGuides.map(g => <Link key={g.path} to={g.path}>{g.name} charger repair <ArrowUpRight size={15} aria-hidden="true" /></Link>)}
      </nav>
    </section>
  );
}
