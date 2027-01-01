import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FAQ } from "../../components/patterns/RepairPatterns";
import { WHATSAPP_CHAT_URL } from "../../components/WhatsAppChatLink";
import { ChargingVisual } from "./ChargingVisual";
import { RepairLink } from "./storytelling/StoryPages";
import { chargerSchema } from "./chargerSchema";
import "./VehicleGuide.css";

function EquipmentSketch({ type }) {
  return <svg aria-hidden="true" viewBox="0 0 112 80" width="112" height="80" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    {type === "portable" ? <>
      <path d="M6 19h8m-8 7h8m0-11v15h7q8 0 8-8t-8-7zM29 22q9 0 9 10v9q0 9 9 9h4" />
      <rect x="51" y="38" width="38" height="24" rx="7" />
      <path d="M59 45h10m-10 6h4m26-1q13 0 13-12T90 26h-9m0-5v10H70l-9-6 5-9 8 5z" />
    </> : <>
      <path d="M25 7v66m4-54h6m-6 23h6M56 51v6c0 24 40 21 40-1V37m-5 0h10V22l-12-8-6 9 8 6z" />
      <rect x="35" y="8" width="42" height="43" rx="9" />
      <path d="M48 17h16m-7 7-6 9h9l-6 9" />
    </>}
  </svg>;
}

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
      <ChargingVisual key={asset} asset={asset} />
    </section>
    <nav aria-label="Charger guide" className="rx-vehicle-links">
      <a href="#equipment">Identify your charger ↓</a>
      <a href="#symptoms">Understand the symptoms ↓</a>
      <a href="#decision">{guide.link} ↓</a>
    </nav>
    <section className="rx-nexon-section" id="equipment">
      <p className="rx-eyebrow">Charger guide</p>
      <h2>{guide.identify}</h2>
      <p>{options}</p>
      <div className="rx-equipment-pair">{guide.equipment.map(([type, label, hint]) =>
        <div className="rx-nexon-card" key={type}>
          <EquipmentSketch type={type} />
          <h3>{label}</h3><p>{hint}</p>
        </div>)}</div>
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
      <div><h2>{guide.decision}</h2>
        <p>{cost}</p>
        <Link className="rx-text-link" to="/how-it-works">See how repairs work ↗</Link>
      </div>
      <aside className="rx-nexon-card"><h3>Free Delhi NCR pickup</h3>
        <p>We confirm pickup for eligible external chargers and agree on return costs separately. You approve the estimate before paid repairs begin.</p>
        <p>Get WhatsApp updates with your consent. For battery or onboard charger issues, contact your vehicle service centre.</p>
      </aside>
    </section>
    <section className="rx-nexon-section"><h2>{name} charger questions</h2>
      <FAQ items={faq} />
      {actions}
    </section>
  </article>;
}
