import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SEO from '../components/SEO.jsx';

const projectTypes = {
  website: {
    label: 'Website / web app',
    formService: 'Website or web app',
    bands: [{ min: 30000, max: 40000 }, { min: 40000, max: 60000 }, { min: 60000, max: 300000 }],
    upkeep: [{ min: 3000, max: 5000 }, { min: 5000, max: 10000 }, { min: 15000, max: 30000 }],
    features: [
      { id: 'commerce', label: 'Online store or payment flow', low: 0.2, high: 0.35 },
      { id: 'booking', label: 'Booking or appointment flow', low: 0.1, high: 0.2 },
      { id: 'admin', label: 'CMS or admin dashboard', low: 0.15, high: 0.25 },
      { id: 'integrations', label: 'Third-party integrations', low: 0.1, high: 0.25 },
      { id: 'languages', label: 'English and Urdu content', low: 0.1, high: 0.2 },
    ],
  },
  app: {
    label: 'Mobile app',
    formService: 'Mobile application',
    bands: [{ min: 80000, max: 150000 }, { min: 150000, max: 300000 }, { min: 300000, max: 800000 }],
    upkeep: [{ min: 10000, max: 15000 }, { min: 15000, max: 25000 }, { min: 20000, max: 25000 }],
    features: [
      { id: 'platforms', label: 'iOS and Android releases', low: 0.15, high: 0.3 },
      { id: 'backend', label: 'Backend and admin dashboard', low: 0.2, high: 0.35 },
      { id: 'payments', label: 'Payments or subscriptions', low: 0.15, high: 0.25 },
      { id: 'integrations', label: 'External APIs or integrations', low: 0.1, high: 0.25 },
      { id: 'roles', label: 'Multiple user roles', low: 0.15, high: 0.3 },
    ],
  },
  pos: {
    label: 'POS / custom software',
    formService: 'POS or custom software',
    bands: [{ min: 50000, max: 90000 }, { min: 70000, max: 150000 }, { min: 150000, max: 350000 }],
    upkeep: [{ min: 5000, max: 10000 }, { min: 10000, max: 20000 }, { min: 20000, max: 40000 }],
    features: [
      { id: 'barcode', label: 'Barcode integration', low: 0.1, high: 0.15, pkr: { min: 5000, max: 10000 } },
      { id: 'receipt', label: 'Receipt printer integration', low: 0.1, high: 0.15, pkr: { min: 5000, max: 10000 } },
      { id: 'inventory', label: 'Inventory management', low: 0.15, high: 0.25, pkr: { min: 15000, max: 25000 } },
      { id: 'employees', label: 'Employee management', low: 0.1, high: 0.2, pkr: { min: 10000, max: 15000 } },
      { id: 'reporting', label: 'Advanced reporting', low: 0.1, high: 0.2, pkr: { min: 10000, max: 20000 } },
      { id: 'branches', label: 'Multiple branches or counters', low: 0.2, high: 0.35 },
      { id: 'payments', label: 'FBR integration', low: 0.2, high: 0.35, pkr: { min: 20000, max: 50000 } },
      { id: 'integrations', label: 'Accounting or e-commerce integration', low: 0.15, high: 0.3 },
    ],
  },
  automation: {
    label: 'AI / workflow automation',
    formService: 'AI or workflow automation',
    bands: [{ min: 20000, max: 40000 }, { min: 40000, max: 100000 }, { min: 100000, max: 400000 }],
    upkeep: [{ min: 5000, max: 5000 }, { min: 10000, max: 10000 }, { min: 20000, max: 30000 }],
    features: [
      { id: 'integrations', label: 'Connect several business tools', low: 0.15, high: 0.3 },
      { id: 'approvals', label: 'Approval steps and notifications', low: 0.1, high: 0.2 },
      { id: 'ai', label: 'AI assistant or AI-powered step', low: 0.2, high: 0.4 },
      { id: 'dashboard', label: 'Custom dashboard or admin controls', low: 0.15, high: 0.25 },
    ],
  },
};

const scopes = [
  { label: 'Essentials', detail: 'A focused first release with core features.' },
  { label: 'Growing', detail: 'A fuller build for a business ready to scale.' },
  { label: 'Advanced', detail: 'More workflows, users, integrations or custom logic.' },
];

// USD rates follow the user's international freelancer pricing guide, not an FX conversion.
const usPricing = {
  website: {
    bands: [{ min: 100, max: 250 }, { min: 300, max: 800 }, { min: 1000, max: 3000 }],
    upkeep: [{ min: 50, max: 100 }, { min: 100, max: 200 }, { min: 200, max: 500 }],
  },
  app: {
    bands: [{ min: 300, max: 600 }, { min: 800, max: 2000 }, { min: 2500, max: 7000 }],
    upkeep: [{ min: 50, max: 100 }, { min: 100, max: 300 }, { min: 300, max: 700 }],
  },
  pos: {
    bands: [{ min: 400, max: 800 }, { min: 1000, max: 2500 }, { min: 3000, max: 8000 }],
    upkeep: [{ min: 30, max: 30 }, { min: 60, max: 60 }, { min: 100, max: 200 }],
  },
  automation: {
    bands: [{ min: 100, max: 300 }, { min: 400, max: 1000 }, { min: 1500, max: 5000 }],
    upkeep: [{ min: 50, max: 50 }, { min: 100, max: 100 }, { min: 200, max: 500 }],
  },
};

const pageRates = {
  PKR: {
    simple: { label: 'Simple page (About / Contact)', min: 3000, max: 5000 },
    standard: { label: 'Standard page (Services / Team)', min: 5000, max: 8000 },
    home: { label: 'Custom-designed home page', min: 8000, max: 15000 },
    landing: { label: 'Landing page', min: 10000, max: 20000 },
    dynamic: { label: 'Dynamic page', min: 10000, max: 20000 },
    dashboard: { label: 'Dashboard page', min: 10000, max: 25000 },
  },
  USD: {
    simple: { label: 'Simple page', min: 30, max: 50 },
    standard: { label: 'Standard page', min: 50, max: 80 },
    professional: { label: 'Professional page', min: 80, max: 150 },
    advanced: { label: 'Advanced / dynamic page', min: 150, max: 300 },
    ecommerce: { label: 'E-commerce product page', min: 50, max: 100 },
    dashboard: { label: 'Custom dashboard page', min: 100, max: 250 },
  },
};

const faqs = [
  { q: 'Is this the final price Symmetric Code will charge?', a: 'No. This is a planning estimate based on a few choices. We confirm requirements, assumptions, timeline and the final price in a written proposal.' },
  { q: 'What is not included in the build estimate?', a: 'Hardware, hosting, domain renewals, paid APIs, messaging or payment fees, app-store charges, taxes and third-party subscriptions are separate and depend on your project.' },
  { q: 'What if my budget is below the estimate?', a: 'You may be able to launch a smaller first phase. Start with the most important workflow, then add lower-priority features after the first release.' },
];

const formatMoney = (amount, currency) => currency === 'USD'
  ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)
  : 'PKR ' + new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(amount);
const roundUp = (amount, currency) => {
  const step = currency === 'USD' ? 10 : 1000;
  return Math.ceil(amount / step) * step;
};
const pageRate = (currency, pageType) => pageRates[currency][pageType];

export default function ProjectEstimator() {
  const [type, setType] = useState('website');
  const [scopeIndex, setScopeIndex] = useState(0);
  const [features, setFeatures] = useState([]);
  const [budget, setBudget] = useState('');
  const [currency, setCurrency] = useState('PKR');
  const [pageCount, setPageCount] = useState(5);
  const [pageType, setPageType] = useState('standard');
  const selectedType = projectTypes[type];
  const selectedPricing = currency === 'USD' ? usPricing[type] : selectedType;
  const estimate = useMemo(() => {
    const base = selectedPricing.bands[scopeIndex];
    const extras = selectedType.features.filter(feature => features.includes(feature.id));
    const percentageExtras = currency === 'PKR' ? extras.filter(feature => !feature.pkr) : extras;
    const lowFactor = percentageExtras.reduce((total, feature) => total + feature.low, 0);
    const highFactor = percentageExtras.reduce((total, feature) => total + feature.high, 0);
    const fixedAddons = currency === 'PKR' ? extras.filter(feature => feature.pkr) : [];
    const addonMin = fixedAddons.reduce((total, feature) => total + feature.pkr.min, 0);
    const addonMax = fixedAddons.reduce((total, feature) => total + feature.pkr.max, 0);
    const adjustment = 1;
    const additionalPages = type === 'website' ? Math.max(0, pageCount - 5) : 0;
    const rate = pageRate(currency, pageType);
    return {
      min: roundUp(base.min * adjustment * (1 + lowFactor) + addonMin + additionalPages * rate.min, currency),
      max: roundUp(base.max * adjustment * (1 + highFactor) + addonMax + additionalPages * rate.max, currency),
      upkeep: {
        min: roundUp(selectedPricing.upkeep[scopeIndex].min * adjustment, currency),
        max: roundUp(selectedPricing.upkeep[scopeIndex].max * adjustment, currency),
      },
    };
  }, [currency, features, pageCount, pageType, scopeIndex, selectedPricing, selectedType, type]);
  const selectedPageRate = pageRate(currency, pageType);
  const estimateDetails = 'I used the Symmetric Code Project Budget Estimator. Project: ' + selectedType.label + '. Market pricing: ' + (currency === 'USD' ? 'International freelancer pricing guide (USD)' : 'Pakistan market pricing (PKR)') + '. Scope: ' + scopes[scopeIndex].label + (type === 'website' ? '. Page count: ' + pageCount + ' (base estimate covers up to 5 pages). Additional ' + selectedPageRate.label.toLowerCase() + ' pages estimated at ' + formatMoney(selectedPageRate.min, currency) + '–' + formatMoney(selectedPageRate.max, currency) + ' each.' : '') + '. Selected features: ' + (selectedType.features.filter(feature => features.includes(feature.id)).map(feature => feature.label).join(', ') || 'Core features only') + '. Indicative build estimate: ' + formatMoney(estimate.min, currency) + '–' + formatMoney(estimate.max, currency) + '. Estimated monthly support reserve: ' + formatMoney(estimate.upkeep.min, currency) + '–' + formatMoney(estimate.upkeep.max, currency) + '. This is a planning range, not a final quote. Please review the scope with me.';
  const inquiryUrl = '/contact?' + new URLSearchParams({ service: selectedType.formService, details: estimateDetails }).toString();
  const budgetNumber = Number(budget);
  const budgetState = !budget || !Number.isFinite(budgetNumber) ? null
    : budgetNumber < estimate.min ? 'below'
      : budgetNumber < estimate.max ? 'overlap' : 'covers';
  const toggleFeature = id => setFeatures(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const changeType = nextType => { setType(nextType); setFeatures([]); };

  return <>
    <SEO title="Website and Software Cost Estimator | Pakistan and International" path="/project-estimator" description="Estimate website, app, POS and automation budgets using Pakistan PKR prices or separate international freelancer USD rates." faqItems={faqs} />
    <main className="inner-page project-estimator-page">
      <nav className="breadcrumbs"><Link to="/">Home</Link><ChevronDown size={13} /><span>Project estimator</span></nav>
      <section className="service-hero estimator-hero" data-hero-motion="estimator">
        <span className="eyebrow">PROJECT COST PLANNER / PAKISTAN + INTERNATIONAL</span>
        <h1>Plan the build.<br /><em>Know the range.</em></h1>
        <p>Choose PKR for Pakistan-market prices or USD for international freelance pricing. The USD option follows the rate guide for USA, UK, Canada, Australia and UAE clients—it is not a conversion of the PKR estimate.</p>
        <div className="estimator-proof"><span><i /> Hyderabad, Sindh based</span><span>For local and international projects</span></div>
      </section>

      <section className="estimator-layout" aria-label="Project budget estimator">
        <div className="estimator-controls">
          <fieldset className="estimator-step">
            <legend><span>01 / PROJECT TYPE</span><strong>What are you planning?</strong></legend>
            <div className="estimator-type-grid">
              {Object.entries(projectTypes).map(([id, item]) => <button type="button" key={id} className={type === id ? 'is-selected' : ''} aria-pressed={type === id} onClick={() => changeType(id)}>{item.label}<ArrowUpRight size={15} /></button>)}
            </div>
          </fieldset>

          <fieldset className="estimator-step">
            <legend><span>02 / PROJECT SCOPE</span><strong>Choose a starting level</strong></legend>
            <div className="estimator-scope-list">
              {scopes.map((scope, index) => <button type="button" key={scope.label} className={scopeIndex === index ? 'is-selected' : ''} aria-pressed={scopeIndex === index} onClick={() => setScopeIndex(index)}><span><b>{scope.label}</b><small>{scope.detail}</small></span><i>{scopeIndex === index ? <Check size={15} /> : null}</i></button>)}
            </div>
          </fieldset>

          <fieldset className="estimator-step">
            <legend><span>03 / FEATURES</span><strong>What should it include?</strong><small>Select what applies; you can refine this later.</small></legend>
            {type === 'website' && <>
              <label className="estimator-pages-input"><span>Number of pages</span><input type="number" min="1" max="100" step="1" inputMode="numeric" value={pageCount} onChange={event => setPageCount(Math.min(100, Math.max(1, Math.trunc(Number(event.target.value) || 1))))} aria-label="Number of website pages" /><small>Base estimate covers up to 5 pages; additional pages cost {formatMoney(selectedPageRate.min, currency)}–{formatMoney(selectedPageRate.max, currency)} each.</small></label>
              <label className="estimator-page-type"><span>Extra page type</span><select value={pageType} onChange={event => setPageType(event.target.value)}>{Object.entries(pageRates[currency]).map(([id, rate]) => <option key={id} value={id}>{rate.label}</option>)}</select></label>
            </>}
            <div className="estimator-feature-list">
              {selectedType.features.map(feature => <label key={feature.id}><input type="checkbox" checked={features.includes(feature.id)} onChange={() => toggleFeature(feature.id)} /><span>{feature.label}</span><i aria-hidden="true"><Check size={13} /></i></label>)}
            </div>
          </fieldset>

          <fieldset className="estimator-step estimator-budget-step">
            <legend><span>04 / YOUR BUDGET</span><strong>What budget do you have in mind?</strong><small>Optional. This helps compare your target with the estimate.</small></legend>
            <label className="estimator-budget-input"><span>{currency}</span><input type="number" min="0" step={currency === 'USD' ? '100' : '10000'} inputMode="numeric" value={budget} onChange={event => setBudget(event.target.value)} placeholder={currency === 'USD' ? 'e.g. 1000' : 'e.g. 300000'} aria-label={'Your project budget in ' + currency} /></label>
          </fieldset>
        </div>

        <aside className="estimator-result" aria-live="polite">
          <div className="estimator-result-top"><span className="eyebrow">YOUR PLANNING RANGE</span><div className="estimator-currency-toggle" role="group" aria-label="Display currency">{['PKR', 'USD'].map(code => <button type="button" key={code} className={currency === code ? 'is-selected' : ''} aria-pressed={currency === code} onClick={() => { if (code !== currency) { setCurrency(code); setBudget(''); } }}><span>{code}</span>{currency === code && <motion.i layoutId="estimator-currency-indicator" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}</button>)}</div></div>
          <p className="estimator-result-type">{selectedType.label} · {scopes[scopeIndex].label}</p>
          <AnimatePresence mode="wait" initial={false}><motion.strong key={`${currency}-${estimate.min}-${estimate.max}`} className="estimator-price" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22, ease: [0.22, 1, 0.36, 1] }}>{formatMoney(estimate.min, currency)}<span>—</span>{formatMoney(estimate.max, currency)}</motion.strong></AnimatePresence>
          {currency === 'USD' && <small className="estimator-rate-note">International freelancer price guide; not converted from PKR.</small>}
          <span className="estimator-caption">Estimated one-time build cost</span>
          <div className="estimator-upkeep"><span>Monthly support reserve</span><b>{formatMoney(estimate.upkeep.min, currency)} – {formatMoney(estimate.upkeep.max, currency)}</b><small>For routine maintenance and support; hosting and paid third-party services are extra.</small></div>
          {budgetState && <div className={'estimator-budget-status ' + budgetState} role="status">
            <b>{budgetState === 'below' ? 'This scope may exceed your budget.' : budgetState === 'overlap' ? 'Your budget overlaps this estimate.' : 'Your budget covers this planning range.'}</b>
            <p>{budgetState === 'below' ? 'Consider starting with the core workflow and adding other features in a later phase.' : budgetState === 'overlap' ? 'A focused first release may fit. We can help prioritise what to build now.' : 'A final scope and written proposal will confirm the project cost.'}</p>
          </div>}
          <a className="button button-dark estimator-cta" href={inquiryUrl}>Discuss this estimate <ArrowUpRight size={16} /></a>
          <small className="estimator-disclaimer">Indicative {currency === 'USD' ? 'international freelance' : 'Pakistan-market'} pricing for planning only. Your final quote depends on confirmed scope, integrations and delivery needs.</small>
        </aside>
      </section>

      <section className="estimator-notes">
        <div><span className="eyebrow">HOW TO READ THIS</span><h2>A starting point,<br /><em>not a surprise invoice.</em></h2></div>
        <div className="estimator-note-copy"><p><b>Pakistan (PKR):</b> website PKR 30,000–40,000 / 40,000–60,000 / 60,000–300,000; mobile app PKR 80,000–150,000 / 150,000–300,000 / 300,000–800,000; POS PKR 50,000–90,000 / 70,000–150,000 / 150,000–350,000; automation PKR 20,000–40,000 / 40,000–100,000 / 100,000–400,000.</p><p><b>International (USD):</b> website $100–250 / $300–800 / $1,000–3,000; mobile app $300–600 / $800–2,000 / $2,500–7,000; POS $400–800 / $1,000–2,500 / $3,000–8,000; automation $100–300 / $400–1,000 / $1,500–5,000. USD uses a separate international rate guide; it is not converted from PKR. Both sets are planning ranges, not fixed quotes or audited market averages.</p><p>Website base estimates include up to five pages. Additional pages are priced by type using the selected market’s rates. Hosting, domain renewals, hardware, paid APIs, messaging and payment fees, app-store charges, taxes and third-party subscriptions are separate.</p><Link to="/pricing" className="text-link">How our project pricing works <ArrowRight size={15} /></Link></div>
      </section>

      <section className="estimator-faq">
        <div><span className="eyebrow">COMMON QUESTIONS</span><h2>Before you<br /><em>set a budget.</em></h2></div>
        <div className="estimator-faq-list">{faqs.map((item, index) => <details key={item.q} open={index === 0}><summary>{item.q}<ChevronDown size={16} /></summary><p>{item.a}</p></details>)}</div>
      </section>
      <section className="estimator-next-step"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Turn a rough range<br /><em>into a clear scope.</em></h2><p>Share your estimate and we’ll help you decide what belongs in the first release.</p></div><a className="button button-dark" href={inquiryUrl}>Plan the next step <ArrowUpRight size={16} /></a></section>
    </main>
  </>;
}
