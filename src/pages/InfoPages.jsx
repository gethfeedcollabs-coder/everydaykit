// Simple text pages: About, Privacy Policy, Contact, Suggest a Tool and Not Found.
import { Link } from '../lib/router.jsx';
import { CONTACT_EMAIL, SITE_NAME, TAGLINE } from '../config.js';
import CoffeeButton, { coffeeUrl } from '../components/CoffeeButton.jsx';

const Prose = ({ title, lead, children }) => (
  <div className="container page prose">
    <h1>{title}</h1>
    {lead && <p className="page__lead">{lead}</p>}
    {children}
  </div>
);

export function About() {
  return (
    <Prose title={`About ${SITE_NAME}`} lead={TAGLINE}>
      <p>
        {SITE_NAME} is a free collection of small, practical tools for the little problems that come up every day:
        working out a mortgage payment, setting a timer, converting currency or units, checking your daily calories,
        making a QR code or splitting a bill. The tools people search for most are always at the top.
      </p>
      <h2>Our principles</h2>
      <ul>
        <li><strong>Free.</strong> Every tool is free to use, with no account or sign-up.</li>
        <li><strong>Private.</strong> Tools run in your browser. What you type or upload is not sent to our servers.</li>
        <li><strong>Simple.</strong> Each tool does one job well, with clear results and no clutter.</li>
        <li><strong>Accurate.</strong> Calculations are tested, and each tool explains how it works.</li>
      </ul>
      <p>
        Missing something? <Link to="/suggest/">Suggest a tool</Link>.
      </p>
      {coffeeUrl && (
        <>
          <h2>Support {SITE_NAME}</h2>
          <p>{SITE_NAME} has no ads and no paid plans. If a tool saved you time, you can buy me a coffee. It helps pay for new tools.</p>
          <CoffeeButton />
        </>
      )}
    </Prose>
  );
}

export function Privacy() {
  return (
    <Prose title="Privacy Policy" lead="Short version: your data stays on your device.">
      <p><em>Last updated: 10 December 2026</em></p>
      <h2>What we collect</h2>
      <p>
        {SITE_NAME} tools run entirely in your web browser. Numbers, dates, text and images you enter or upload are
        processed on your device and are not sent to us or anyone else. We do not require an account and we do not use
        tracking cookies.
      </p>
      <p>
        The Currency Converter downloads public exchange rates from Exchange Rate API (open.er-api.com) once every few
        hours. That request contains no information about you or the amounts you convert.
      </p>
      <h2>Data saved on your device</h2>
      <p>
        Some tools remember your settings or lists (for example your currency, units, height and weight, your weight
        journey, your moving checklist or your expiry tracker) using your browser's local storage. This data stays on your device. You can remove it at any time by
        clearing your browser's site data for {SITE_NAME}.
      </p>
      <h2>Hosting</h2>
      <p>
        The website is hosted on Cloudflare Pages. Like any web host, Cloudflare processes basic technical information
        (such as IP addresses) to deliver the site and protect it from abuse.
      </p>
      <h2>Changes</h2>
      <p>
        If we add features such as advertising in the future, we will update this policy before they go live.
      </p>
      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </Prose>
  );
}

export function Contact() {
  return (
    <Prose title="Contact" lead="We would love to hear from you.">
      <p>
        For questions, feedback or to report a problem with a tool, email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p>When reporting a problem, it helps to include the tool name, what you entered and what you expected to see.</p>
      <p>
        <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} feedback`)}`}>
          Send an email
        </a>
      </p>
    </Prose>
  );
}

export function Suggest() {
  const subject = encodeURIComponent(`Tool suggestion for ${SITE_NAME}`);
  const body = encodeURIComponent('Tool idea:\n\nWhat problem would it solve?\n\nHow would you use it?\n');
  return (
    <Prose title="Suggest a Tool" lead="Have an everyday problem a small tool could solve?">
      <p>
        The best tools come from real life. Tell us what you keep doing by hand, on paper or in a spreadsheet, and we
        will consider building it.
      </p>
      <p>A good suggestion tells us:</p>
      <ul>
        <li>What problem it solves.</li>
        <li>What you would type in, and what you would like to see.</li>
        <li>How often you would use it.</li>
      </ul>
      <p>
        <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`}>
          Email your suggestion
        </a>
      </p>
    </Prose>
  );
}

export function NotFound() {
  return (
    <Prose title="Page not found" lead="Sorry, we could not find that page.">
      <p>
        Try the <Link to="/tools/">list of all tools</Link> or go back to the <Link to="/">homepage</Link>.
      </p>
    </Prose>
  );
}
