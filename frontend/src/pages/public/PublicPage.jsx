import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  HomeStory,
  ServicesStory,
  JourneyStory,
  AboutStory,
  RepairLink,
} from "./storytelling/StoryPages";
import { ThemeToggle } from "../../components/ThemeToggle";
import WhatsAppChatLink, { WHATSAPP_CHAT_URL } from "../../components/WhatsAppChatLink";
import { Logo } from "../../components/Logo";
import { useAuth } from "../../context/AuthContext";
import { homeFor } from "../../components/ProtectedRoute";
import { FAQ } from "../../components/patterns/RepairPatterns";
import { faqs } from "./content";
import { DataDeletion, PrivacyPolicy } from "./PolicyPages";
import "./PublicPage.css";
const nav = [
  ["/services", "Services"],
  ["/how-it-works", "How it works"],
  ["/about", "About"],
  ["/faq", "FAQ"],
];
const meta = {
  "/": [
    "EV Charger Repair in Delhi NCR",
    "RushX assesses your EV charger, explains the proposed repair and keeps you informed through inspection, approval, testing and return.",
  ],
  "/services": [
    "EV Charger Repair in Delhi NCR",
    "Charger repair for e-rickshaws, electric scooters, cars and trucks in Delhi NCR. Inspection, repair approval and free pickup arranged with RushX.",
  ],
  "/how-it-works": [
    "How EV charger repair works in Delhi NCR",
    "Follow RushX's transparent EV charger repair system in Delhi NCR: inspection acceptance, diagnosis, estimate approval, testing, payment and return milestones.",
  ],
  "/about": [
    "About our repair-first mission",
    "Meet RushX, an independent multi-brand EV charger repair enquiry and electronics service. Repair when possible. Replace when necessary.",
  ],
  "/faq": [
    "Repair questions, answered",
    "Learn about RushX repair eligibility, coverage, courier enquiries, quotations and service terms before requesting an assessment.",
  ],
  "/privacy-policy": [
    "Privacy Policy",
    "Learn how RushX handles information used for accounts, charger repairs, service updates and support requests.",
  ],
  "/data-deletion": [
    "Data-deletion Instructions",
    "Learn how to ask RushX to review or delete information associated with your account or charger repair.",
  ],
};
const normalizePublicPath = (value) => {
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    // Leave malformed encodings unchanged so the router can handle the URL.
  }
  return (decoded.replace(/\/+$/, "") || "/").toLowerCase();
};
export default function PublicPage() {
  const { pathname: locationPathname, hash } = useLocation();
  const pathname = normalizePublicPath(locationPathname);
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const main = useRef(null);
  const previous = useRef(pathname);
  useEffect(() => {
    const [title, description] = meta[pathname];
    document.title = title.startsWith("RushX ") ? title : `${title} | RushX`;
    const managed = [];
    const set = (tag, attr, key, content) => {
      let el = document.head.querySelector(`${tag}[${attr}="${key}"]`);
      const created = !el;
      const old = el?.getAttribute(tag === "link" ? "href" : "content");
      if (!el) {
        el = document.createElement(tag);
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute(tag === "link" ? "href" : "content", content);
      managed.push(() =>
        created
          ? el.remove()
          : el.setAttribute(tag === "link" ? "href" : "content", old || ""),
      );
    };
    const canonical = `https://evchargerrepair.in${pathname === "/" ? "/" : pathname}`;
    set("meta", "name", "description", description);
    set("link", "rel", "canonical", canonical);
    Object.entries({
      "og:title": title.startsWith("RushX ") ? title : `${title} | RushX`,
      "og:description": description,
      "og:url": canonical,
      "og:type": "website",
      "og:site_name": "RushX",
    }).forEach(([key, value]) => set("meta", "property", key, value));
    return () => {
      managed.forEach((clean) => clean());
      document.title = "RushX";
    };
  }, [pathname]);
  useEffect(() => {
    setOpen(false);
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    if (previous.current !== pathname)
      main.current?.focus({ preventScroll: true });
    previous.current = pathname;
  }, [pathname, hash]);
  return (
    <div className="rx-public">
      <a className="rx-skip" href="#public-main">
        Skip to content
      </a>
      <header
        className="rx-header"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            document.querySelector(".rx-menu-toggle")?.focus();
          }
        }}
      >
        <div className="rx-header-inner">
          <Link to="/" aria-label="RushX home">
            <Logo />
          </Link>
          <div className="rx-header-actions">
            <ThemeToggle />
            <button
              className="rx-menu-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="public-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
          <nav
            id="public-navigation"
            aria-label="Main navigation"
            className={open ? "is-open" : ""}
          >
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
            <a href="/blog" onClick={() => setOpen(false)}>Blog</a>
            <Link to="/repairs" onClick={() => setOpen(false)}>
              Track a repair
            </Link>
            {user ? (
              <Link className="rx-account" to={homeFor(user.role)} onClick={() => setOpen(false)}>
                My account <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <Link className="rx-account" to="/login" onClick={() => setOpen(false)}>Sign In</Link>
            )}
          </nav>
        </div>
      </header>
      <main id="public-main" tabIndex={-1} ref={main}>
        {pathname === "/" && <HomeStory />}
        {pathname === "/services" && <ServicesStory />}
        {pathname === "/how-it-works" && <JourneyStory />}
        {pathname === "/about" && <AboutStory />}
        {pathname === "/faq" && (
          <div className="rx-wrap">
            <header className="rx-story-intro">
              <p className="rx-eyebrow">RushX / FAQ</p>
              <h1>Clarity before you begin.</h1>
              <p className="rx-lead">
                Practical answers about eligibility, service coverage and the
                repair journey.
              </p>
            </header>
            <section className="rx-all-faq">
              <FAQ items={faqs} />
              <p><Link to="/services">Explore charger repair services and pickup coverage</Link></p>
              <div className="rx-actions">
                <RepairLink />
              </div>
            </section>
          </div>
        )}
        {pathname === "/privacy-policy" && <PrivacyPolicy />}
        {pathname === "/data-deletion" && <DataDeletion />}
      </main>
      <WhatsAppChatLink />
      <footer className="rx-footer">
        <div className="rx-wrap">
          <section
            className="rx-story-coverage"
            aria-labelledby="coverage-heading"
            data-nosnippet=""
          >
            <h2 id="coverage-heading">Visit RushX or arrange pickup</h2>
            <p>
              Visit RushX: C-29/184, behind Zakir Nagar Post Office, Jamia Nagar,
              New Delhi 110025. Shop open every day, 8 am–10 pm. Online enquiries
              can be submitted 24/7. Free pickup within Delhi NCR; timing and
              equipment arrangements are confirmed with you. Return arrangements
              and any related charges are confirmed separately.
            </p>
            <p>
              Call <a href="tel:+918528077908">+91 85280 77908</a> or{' '}
              <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer">
                chat with RushX on WhatsApp (opens a new tab)
              </a> to discuss your charger fault or arrange pickup.
            </p>
          </section>
          <p className="rx-story-global-note">
            Public-page imagery is AI-generated and fictional, not photographs
            of RushX people, facilities or completed repairs.
          </p>
          <div className="rx-footer-top">
            <div>
              <Link to="/" aria-label="RushX home">
                <Logo />
              </Link>
              <p>
                Repair when possible.
                <br />
                Replace when necessary.
              </p>
              <span className="rx-small">EVChargerRepair.in</span>
            </div>
            <nav aria-label="Footer navigation">
              {nav.map(([to, label]) => (
                <Link key={to} to={to}>
                  {label}
                </Link>
              ))}
              <Link to="/repairs/new">Book a Repair</Link>
              <a href="/compare">Compare</a>
              <Link to="/repairs">Track a repair</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/data-deletion">Data-deletion Instructions</Link>
            </nav>
          </div>
          <div className="rx-footer-bottom">
            <p>
              Independent, multi-brand service. No manufacturer authorization
              claimed.
            </p>
            <span>© {new Date().getFullYear()} RushX</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
