import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FAQ } from "../../components/patterns/RepairPatterns";
import { WHATSAPP_CHAT_URL } from "../../components/WhatsAppChatLink";
import { StoryImage } from "./storytelling/StoryImage";
import { LifecycleRing } from "./storytelling/LifecycleRing";
import { RepairLink } from "./storytelling/StoryPages";
import { chargerSchema } from "./chargerSchema";
import "./VehicleGuide.css";

export default function VehicleGuide({ guide, repairTo }) {
  const { name, path, question, intro, asset, options, reference, source, focus, cases, cost, faq } = guide;
  const maker = name.startsWith("MG") ? "MG" : "Tata Motors";
  const actions = <div className="rx-actions">
    <RepairLink to={repairTo}>Request a Repair</RepairLink>
    <a className="rx-button rx-secondary" href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer">
      Chat on WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  </div>;

  return <article className="rx-wrap rx-nexon rx-vehicle">
    <script type="application/ld+json" data-vehicle-schema="true"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(chargerSchema(name, path)).replace(/</g, '\\u003c') }} />
    <nav aria-label="Breadcrumb" className="rx-nexon-breadcrumb"><ol>
      <li><Link to="/">Home</Link></li><li><Link to="/services">Services</Link></li>
      <li aria-current="page">{name} charger repair</li>
    </ol></nav>
    <section className="rx-story-hero">
      <div>
        <p className="rx-eyebrow">Independent assessment / Delhi NCR</p>
        <h1>{name} Charger Repair in Delhi NCR</h1>
        <p className="rx-nexon-question text-xl font-semibold">{question}</p>
        <p>{intro}</p>
        {actions}
        <p className="text-sm">No account needed. RushX is independent of {maker}. For warranty support, contact your dealer or installer first.</p>
      </div>
      <StoryImage asset={asset} priority caption="Illustrative equipment. Your charger may look different." />
    </section>
    <nav aria-label="Charger guide" className="rx-vehicle-links">
      <a href="#equipment">Identify your charger ↓</a>
      <a href="#symptoms">Understand the symptoms ↓</a>
      <a href="#decision">Repair or replace? ↓</a>
    </nav>
    <section className="rx-nexon-section" id="equipment">
      <p className="rx-eyebrow">Charger guide</p>
      <h2>Which {name} charger do you have?</h2>
      <p>{options}</p>
      <a href={source} className="rx-text-link">{reference} <ArrowUpRight size={16} aria-hidden="true" /></a>
    </section>
    <section className="rx-nexon-section" id="symptoms">
      <h2>{focus}</h2>
      <div className="rx-nexon-grid">{cases.map(([title, detail], i) =>
        <div key={title} className="rx-nexon-card">
          <span className="rx-eyebrow">0{i + 1}</span><h3>{title}</h3><p>{detail}</p>
        </div>)}</div>
      <p>Use information you already have. Do not open, reconnect or handle damaged equipment. Leave fixed wiring and removal to a qualified professional.</p>
    </section>
    <section className="rx-nexon-section rx-nexon-decision" id="decision">
      <div><h2>Repair or replace your {name} charger?</h2>
        <p>{cost}</p>
        <p>We assess compatible external chargers. If parts are unavailable or the unit cannot be tested safely, we may recommend replacement. You approve the estimate before paid work starts.</p>{actions}
      </div>
      <aside className="rx-nexon-card"><h3>Free Delhi NCR pickup</h3>
        <p>We confirm equipment and timing before collection in Delhi, Noida, Greater Noida, Gurugram, Faridabad and Ghaziabad. Return arrangements and any charges are agreed separately.</p>
        <p>Visit our New Delhi shop daily from 8 am to 10 pm. Online enquiries are open 24/7.</p>
      </aside>
    </section>
    <section className="rx-nexon-section">
      <h2>From your first enquiry to testing</h2>
      <p>Send your symptoms as a guest. Eligible repairs can receive WhatsApp updates with your consent. You can also verify your phone number to track the repair in your account.</p>
      <LifecycleRing compact headingLevel="h3" repairTo={repairTo} />
      <Link className="rx-text-link" to="/how-it-works">See how repairs work ↗</Link>
    </section>
    <section className="rx-nexon-section"><h2>{name} charger questions</h2>
      <FAQ items={[faq, ["Does RushX repair the car’s battery or onboard charger?", "This service covers compatible external equipment. Contact your vehicle service centre for battery or onboard charging concerns."],
        ["How much will diagnosis and repair cost?", "Ask about assessment charges before arranging pickup. After diagnosis, we explain the work, parts and charges so you can accept or decline the quotation."]]} />
      {actions}
    </section>
  </article>;
}
