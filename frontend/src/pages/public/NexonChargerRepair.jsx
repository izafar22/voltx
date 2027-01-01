import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, PlugZap, ShieldCheck, Truck, MessageCircle } from 'lucide-react';
import { FAQ } from '../../components/patterns/RepairPatterns';
import { WHATSAPP_CHAT_URL } from '../../components/WhatsAppChatLink';
import { NexonChargingVisual } from './NexonChargingVisual';
import { LifecycleRing } from './storytelling/LifecycleRing';
import { RepairLink } from './storytelling/StoryPages';
import { useRepairCampaignDestination } from '../../lib/repairCampaign';
import './NexonChargerRepair.css';

export const NEXON_PATH = '/nexon-ev-charger-repair';
const origin = 'https://evchargerrepair.in';
export const nexonFAQs = [
  ['What affects the price of a replacement Tata Nexon EV charger?', 'A portable charging cable and a fixed AC wall box are different purchases. Ask your dealer or installer for a current quote for your exact model, power rating and installation needs. RushX can provide a repair estimate after diagnosis so you can compare the two.'],
  ['Can a Tata Nexon EV charger be repaired?', 'Some compatible portable and home chargers can be repaired after professional assessment. Feasibility depends on the exact charger model, fault, condition, parts availability and safe testing. RushX is an independent service and cannot promise every Nexon variant or charger is repairable.'],
  ['Why is my Nexon EV charger not working?', 'A charging interruption or error indicator can relate to the charger, portable charging cable, connector, electrical supply, earthing, installation or vehicle. Indicator meanings differ by model. Symptoms alone do not identify the faulty component; use the manufacturer’s guidance and professional diagnosis rather than opening the equipment.'],
  ['Can RushX assess portable Nexon EV chargers?', 'Yes, RushX can review enquiries for compatible Nexon portable EV chargers. Share the charger label/model and describe the symptoms so we can confirm whether assessment is appropriate before pickup or drop-off.'],
  ['What happens if my charger cannot be repaired?', 'We explain the findings and discuss whether replacement or another specialist is the appropriate next step. Assessment charges, return arrangements and any related charges are confirmed with you; a repair enquiry is not a promise of repair.'],
  ['How much does Nexon EV charger repair cost?', 'A meaningful quotation requires diagnosis and a defined repair scope. RushX explains the findings, proposed work and charges and asks for your approval before paid repair. Charges depend on the findings and parts needed.'],
  ['Is pickup available in Delhi NCR?', 'Free pickup can be arranged across Delhi NCR, including Delhi, Noida, Greater Noida, Ghaziabad, Gurugram and Faridabad. Timing, handling and equipment arrangements are confirmed before collection. You can also visit the New Delhi shop daily from 8 am to 10 pm. Return arrangements and any related charges are agreed separately.'],
  ['Should I contact Tata if my charger is under warranty?', 'Yes. Contact Tata Motors or your supplying dealer/charger installer first to check the applicable warranty and approved support process. Terms depend on the charger and purchase. Independent repair or opening equipment may affect warranty coverage. RushX is not an authorised Tata Motors service centre.'],
];
const problems = [
  ['Charger not powering on', 'An unresponsive unit may involve the supply, protection circuit or internal power supply. An assessment separates charger faults from an installation problem.'],
  ['Vehicle not charging', 'A connected charger does not prove that the charger is faulty. The vehicle, settings, connection and electrical supply may also need professional checks.'],
  ['Red fault indicator', 'Record the indicator pattern and charger model safely. Red fault meanings vary; do not assume a universal Tata fault code or reset procedure.'],
  ['Charging stops unexpectedly', 'Intermittent charging may involve supply quality, temperature, the connection or communication. Describe when the interruption occurs.'],
  ['Connector or cable damage', 'Visible wear, a damaged portable charging cable or a loose connector requires assessment. Do not keep using damaged equipment.'],
  ['Charger overheating', 'Excess heat, burning smells or discolouration need prompt professional attention. Stop use; do not repeatedly energise a unit to reproduce the fault.'],
  ['Charging communication errors', 'A failed charging handshake may originate in the vehicle, cable, charger or installation. Model-specific diagnosis is needed.'],
  ['Internal electronics faults', 'Where appropriate, diagnosis may consider the control board, power electronics and protection circuits. A suspected PCB fault is not a confirmed diagnosis.'],
];
export function nexonStructuredData() {
  const business = origin + '/#rushx';
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LocalBusiness', '@id': business, name: 'RushX', url: origin + '/', telephone: '+918528077908',
      description: 'Independent EV charger assessment and repair service in Delhi NCR. No manufacturer authorisation claimed.',
      address: { '@type': 'PostalAddress', streetAddress: 'C-29/184, behind Zakir Nagar Post Office', addressLocality: 'New Delhi', addressRegion: 'Delhi', postalCode: '110025', addressCountry: 'IN' },
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '08:00', closes: '22:00' }],
      areaServed: ['Delhi', 'Noida', 'Greater Noida', 'Ghaziabad', 'Gurugram', 'Faridabad'].map(name => ({ '@type': 'City', name })) },
    { '@type': 'Service', '@id': origin + NEXON_PATH + '#service', name: 'Tata Nexon EV compatible charger assessment and repair', serviceType: 'EV charger fault diagnosis and repair assessment', url: origin + NEXON_PATH, provider: { '@id': business }, areaServed: { '@type': 'AdministrativeArea', name: 'Delhi NCR' }, description: 'Assessment of compatible portable and home chargers; repair depends on diagnosis, parts availability and safe testing. Customer approval before paid repair.' },
    { '@type': 'BreadcrumbList', itemListElement: [ ['Home', '/'], ['Services', '/services'], ['Nexon EV charger repair', NEXON_PATH] ].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: origin + path })) },
  ] };
}
export default function NexonChargerRepair() {
  const repairTo = useRepairCampaignDestination();
  const actions = <div className="rx-actions"><RepairLink to={repairTo}>Request a Repair</RepairLink>
    <a className="rx-button rx-secondary" href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={18} aria-hidden="true" /></a></div>;
  return <article className="rx-wrap rx-nexon">
    <script type="application/ld+json" data-nexon-schema="true" dangerouslySetInnerHTML={{ __html: JSON.stringify(nexonStructuredData()).replace(/</g, '\\u003c') }} />
    <nav aria-label="Breadcrumb" className="rx-nexon-breadcrumb"><ol><li><Link to="/">Home</Link></li><li><Link to="/services">Services</Link></li><li aria-current="page">Nexon EV charger repair</li></ol></nav>
    <section className="rx-story-hero" aria-labelledby="nexon-title">
      <div><p className="rx-eyebrow">Independent charger assessment / Delhi NCR</p>
        <h1 id="nexon-title">Tata Nexon EV Charger Repair in Delhi NCR</h1>
        <p className="rx-nexon-question text-xl font-semibold">Thinking of replacing your charger?</p>
        <p>Find out whether your Nexon EV charger can be repaired before you buy a new one. RushX checks portable chargers and home wall boxes, explains the fault and gives you an estimate.</p>
        {actions}<p className="text-sm">No account needed to send an enquiry. RushX is an independent repair service, not an authorised Tata Motors service centre.</p>
      </div>
      <NexonChargingVisual />
    </section>
    <nav className="rx-nexon-guide" aria-label="Nexon charger guide">
      <a href="#nexon-types">Identify your charger ↓</a>
      <a href="#nexon-problems">Common faults ↓</a>
      <a href="#nexon-replace">Repair or replace? ↓</a>
    </nav>
    <section className="rx-nexon-benefits" aria-label="RushX repair approach">
      {[[Truck, 'Free Delhi NCR pickup', 'Timing and equipment arrangements confirmed before collection.'], [ShieldCheck, 'Transparent estimates', 'Understand the findings and proposed repair scope.'], [Check, 'Your approval first', 'Paid repair starts only after you approve the quotation.'], [MessageCircle, 'WhatsApp progress updates', 'Available for eligible repairs with your consent. You can also contact our team directly.']].map(([Icon, title, text]) => <div key={title}><Icon aria-hidden="true" /><h2 className="text-lg">{title}</h2><p>{text}</p></div>)}
    </section>
    <section className="rx-nexon-section" aria-labelledby="nexon-types"><p className="rx-eyebrow">Charger guide</p><h2 id="nexon-types">Which Tata Nexon EV charger do you have?</h2>
      <p>Start with the equipment you use at home. If you have a photo of the model label or an error message, share it with your enquiry. There’s no need to open the charger.</p>
      <div className="rx-nexon-grid">{[
        ['Portable chargers', 'Look for a control box along the cable between the plug and the car. Tell us which lights appeared on the box and whether charging started before it stopped.'],
        ['Home AC wall-box chargers', 'This unit stays fixed to the wall. Share the model and power rating in kW if known. Your installer can help with faults in the wiring or supply.'],
        ['Charging cables and connectors', 'Assessment considers condition, compatibility and whether a safe approved replacement assembly is more appropriate than repair.'],
        ['Control boards and power electronics', 'Charger PCB repair and charger power supply repair may be considered after fault diagnosis; parts availability and safe testing determine feasibility.'],
      ].map(([title, text]) => <div className="rx-nexon-card" key={title}><PlugZap aria-hidden="true" /><h3>{title}</h3><p>{text}</p></div>)}</div>
      <p>Tata lists a portable charging cable and 3.3 kW and 7.2 kW AC wall box options in its <a className="rx-text-link" href="https://ev.tatamotors.com/content/dam/tml/ev/products/nexon/year-2024/ev/promoting-vc/brochure/nexon-ev-mr-and-lr-brochure.pdf#page=34">Nexon.ev MR and LR brochure (PDF)</a>. Equipment varies by year and variant. Check your own unit’s rating before comparing replacement prices.</p>
      <p>We do not claim compatibility with every Nexon variant or charger model. This page concerns compatible external charging equipment, not a promise to repair the vehicle’s onboard charger or high-voltage battery. <Link className="rx-text-link" to="/services">Explore all EV charger repair services <ArrowUpRight size={16} aria-hidden="true" /></Link></p>
    </section>
    <section className="rx-nexon-section" aria-labelledby="nexon-problems"><p className="rx-eyebrow">Symptoms, not a remote diagnosis</p><h2 id="nexon-problems">Common Nexon EV charger problems</h2>
      <p>The same symptom can come from the vehicle, electrical supply or installation. A qualified electrician should assess supply and earthing concerns; vehicle-side faults may require Tata’s support.</p>
      <div className="rx-nexon-grid">{problems.map(([title, text], i) => <div className="rx-nexon-card" key={title}><span className="rx-eyebrow">0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
      <aside className="rx-story-safety"><ShieldCheck aria-hidden="true" /><p>Do not open, modify or energise faulty equipment. Do not handle wet, scorched or damaged cables. Follow the manufacturer’s safety guidance and seek professional help.</p></aside>
    </section>
    <section className="rx-nexon-section rx-nexon-decision" aria-labelledby="nexon-replace"><div><p className="rx-eyebrow">Repair when possible. Replace when necessary.</p><h2 id="nexon-replace">Should you repair or replace your Nexon EV charger?</h2>
      <p>Before buying a replacement, find out whether the fault is in the charger, the installation or the car. A new charger won’t fix a supply or vehicle fault.</p>
      <p><strong>Compare the full cost.</strong> Ask what the repair quote covers, including parts, labour, testing and any assessment or return charges. Compare that with a compatible replacement of the same rating, including installation if needed. Check warranty terms for both options.</p>
      <p><strong>When replacement makes sense.</strong> We may recommend replacement if the damage is severe, parts are unavailable or the unit cannot be tested safely. You decide whether to approve any paid repair.</p>{actions}</div>
      <aside className="rx-nexon-card"><h3>Still under warranty?</h3><p>Speak to Tata Motors, your supplying dealer or charger installer first. Opening or independent repair may affect the applicable terms.</p><a className="rx-text-link" href="https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf" target="_blank" rel="noopener noreferrer">Tata Nexon EV owner’s manual (PDF, new tab) <ArrowUpRight size={16} aria-hidden="true" /></a></aside>
    </section>
    <section className="rx-nexon-section" aria-labelledby="nexon-process"><h2 id="nexon-process">How RushX handles your repair enquiry</h2><p>Submit a request, then wait for acceptance and confirmed pickup or drop-off instructions. Technical diagnosis leads to an estimate that you can approve or decline. Agreed repair and testing come before payment verification and return arrangements.</p>
      <LifecycleRing compact headingLevel="h3" repairTo={repairTo} />
      <p>Start without registration. After submission, you may sign in and verify the same phone number to link your enquiry and follow progress in the customer dashboard. WhatsApp progress updates are available for eligible repairs with your consent. You can also contact our team directly on WhatsApp.</p>
      <Link className="rx-text-link" to="/how-it-works">Read the full repair lifecycle <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </section>
    <section className="rx-nexon-section" aria-labelledby="nexon-coverage"><h2 id="nexon-coverage">EV charger repair near you in Delhi NCR</h2><p>For Tata EV charger repair enquiries, RushX offers free pickup across Delhi NCR, including Delhi, Noida, Greater Noida, Ghaziabad, Gurugram and Faridabad. We confirm timing, handling and assessment arrangements before collection. Return arrangements and any related charges are confirmed separately.</p><p>Customers can visit our New Delhi shop every day, 8 am–10 pm. Online enquiries are open 24/7. Our address and direct phone/WhatsApp contact are below.</p>{actions}</section>
    <section className="rx-nexon-section" aria-labelledby="nexon-faq"><h2 id="nexon-faq">Nexon EV charger repair questions</h2><FAQ items={nexonFAQs} /></section>
    <section className="rx-nexon-section" aria-labelledby="nexon-final"><p className="rx-eyebrow">A clear next step</p><h2 id="nexon-final">Tell us what your charger is doing</h2><p>Share the symptoms and the brand/model if known. We’ll review the enquiry and confirm whether assessment is appropriate before you send equipment.</p>{actions}</section>
  </article>;
}
