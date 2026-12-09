import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SEO from '../components/SEO.jsx';

const projectTypes = {
  website: {
    label: 'Website / web app',
    formService: 'Website or web app',
    bands: [{ min: 25000, max: 80000 }, { min: 70000, max: 130000 }, { min: 120000, max: 165000 }],
    upkeep: [{ min: 5000, max: 20000 }, { min: 10000, max: 30000 }, { min: 20000, max: 60000 }],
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
    bands: [{ min: 35000, max: 70000 }, { min: 65000, max: 120000 }, { min: 110000, max: 160000 }],
    upkeep: [{ min: 10000, max: 30000 }, { min: 25000, max: 75000 }, { min: 50000, max: 150000 }],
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
    bands: [{ min: 30000, max: 65000 }, { min: 60000, max: 115000 }, { min: 105000, max: 160000 }],
    upkeep: [{ min: 10000, max: 30000 }, { min: 25000, max: 75000 }, { min: 50000, max: 150000 }],
    features: [
      { id: 'inventory', label: 'Inventory and reporting', low: 0.15, high: 0.25 },
      { id: 'branches', label: 'Multiple branches or counters', low: 0.2, high: 0.35 },
      { id: 'payments', label: 'Payments or local compliance integration', low: 0.2, high: 0.35 },
      { id: 'roles', label: 'Staff roles and permissions', low: 0.1, high: 0.2 },
      { id: 'integrations', label: 'Accounting or e-commerce integration', low: 0.15, high: 0.3 },
    ],
  },
  automation: {
    label: 'AI / workflow automation',
    formService: 'AI or workflow automation',
    bands: [{ min: 25000, max: 60000 }, { min: 55000, max: 110000 }, { min: 100000, max: 160000 }],
    upkeep: [{ min: 5000, max: 20000 }, { min: 15000, max: 40000 }, { min: 40000, max: 100000 }],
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

const faqs = [
  { q: 'Is this the final price Symmetric Code will charge?', a: 'No. This is a planning estimate based on a few choices. We confirm requirements, assumptions, timeline and the final price in a written proposal.' },
  { q: 'What is not included in the build estimate?', a: 'Hardware, hosting, domain renewals, paid APIs, messaging or payment fees, app-store charges, taxes and third-party subscriptions are separate and depend on your project.' },
  { q: 'What if my budget is below the estimate?', a: 'You may be able to launch a smaller first phase. Start with the most important workflow, then add lower-priority features after the first release.' },
];

const USD_TO_PKR = 276.70; // NBP TT selling rate, 8 Dec 2026; refresh when maintaining estimator pricing.
const PRICE_ADJUSTMENT = 0.9; // Keep planning ranges a little more accessible across the listed project types.
const formatMoney = (amount, currency) => currency === 'USD'
  ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount / USD_TO_PKR)
  : 'PKR ' + new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(amount);
const roundUp = amount => Math.ceil(amount / 1000) * 1000;

export default function ProjectEstimator() {
  const [type, setType] = useState('website');
  const [scopeIndex, setScopeIndex] = useState(0);
  const [features, setFeatures] = useState([]);
  const [budget, setBudget] = useState('');
  const [currency, setCurrency] = useState('PKR');
  const [pageCount, setPageCount] = useState(1);
  const selectedType = projectTypes[type];
  const estimate = useMemo(() => {
    const base = selectedType.bands[scopeIndex];
    const extras = selectedType.features.filter(feature => features.includes(feature.id));
    const lowFactor = extras.reduce((total, feature) => total + feature.low, 0);
    const highFactor = extras.reduce((total, feature) => total + feature.high, 0);
    const extraPageCost = type === 'website' ? Math.max(0, pageCount - 1) * 2000 : 0;
    return {
      min: roundUp(base.min * PRICE_ADJUSTMENT * (1 + lowFactor) + extraPageCost),
      max: roundUp(base.max * PRICE_ADJUSTMENT * (1 + highFactor) + extraPageCost),
      upkeep: {
        min: roundUp(selectedType.upkeep[scopeIndex].min * PRICE_ADJUSTMENT),
        max: roundUp(selectedType.upkeep[scopeIndex].max * PRICE_ADJUSTMENT),
      },
    };
  }, [features, pageCount, scopeIndex, selectedType, type]);
  const estimateDetails = 'I used the Symmetric Code Project Budget Estimator. Project: ' + selectedType.label + '. Scope: ' + scopes[scopeIndex].label + (type === 'website' ? '. Page count: ' + pageCount + ' (each additional page estimated at PKR 2,000).' : '') + '. Selected features: ' + (selectedType.features.filter(feature => features.includes(feature.id)).map(feature => feature.label).join(', ') || 'Core features only') + '. Indicative build estimate: ' + formatMoney(estimate.min, currency) + '–' + formatMoney(estimate.max, currency) + (currency === 'USD' ? ' (converted at approx. PKR ' + USD_TO_PKR + ' per USD).' : '.') + ' Estimated monthly support reserve: ' + formatMoney(estimate.upkeep.min, currency) + '–' + formatMoney(estimate.upkeep.max, currency) + '. This is a planning range, not a final quote. Please review the scope with me.';
  const inquiryUrl = '/contact?' + new URLSearchParams({ service: selectedType.formService, details: estimateDetails }).toString();
  const budgetNumber = Number(budget);
  const budgetState = !budget || !Number.isFinite(budgetNumber) ? null
    : budgetNumber * (currency === 'USD' ? USD_TO_PKR : 1) < estimate.min ? 'below'
      : budgetNumber * (currency === 'USD' ? USD_TO_PKR : 1) < estimate.max ? 'overlap' : 'covers';
  const toggleFeature = id => setFeatures(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const changeType = nextType => { setType(nextType); setFeatures([]); };

  return <>
    <SEO title="Website and Software Cost Calculator Pakistan" path="/project-estimator" description="Estimate a website, mobile app, POS or automation project budget in Pakistan. Get a rough PKR range from Symmetric Code in Hyderabad, Sindh." faqItems={faqs} />
    <main className="inner-page project-estimator-page">
      <nav className="breadcrumbs"><Link to="/">Home</Link><ChevronDown size={13} /><span>Project estimator</span></nav>
      <section className="service-hero estimator-hero" data-hero-motion="estimator">
        <span className="eyebrow">PROJECT COST PLANNER / PAKISTAN</span>
        <h1>Plan the build.<br /><em>Know the range.</em></h1>
        <p>Explore a rough budget for a website, mobile app, POS or automation project before you commit. These PKR ranges are planning guidance—not a final quote.</p>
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
            {type === 'website' && <label className="estimator-pages-input"><span>Number of pages</span><input type="number" min="1" max="100" step="1" inputMode="numeric" value={pageCount} onChange={event => setPageCount(Math.min(100, Math.max(1, Math.trunc(Number(event.target.value) || 1))))} aria-label="Number of website pages" /><small>First page is included; each additional page adds PKR 2,000.</small></label>}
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
          <div className="estimator-result-top"><span className="eyebrow">YOUR PLANNING RANGE</span><div className="estimator-currency-toggle" role="group" aria-label="Display currency">{['PKR', 'USD'].map(code => <button type="button" key={code} className={currency === code ? 'is-selected' : ''} aria-pressed={currency === code} onClick={() => setCurrency(code)}><span>{code}</span>{currency === code && <motion.i layoutId="estimator-currency-indicator" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}</button>)}</div></div>
          <p className="estimator-result-type">{selectedType.label} · {scopes[scopeIndex].label}</p>
          <AnimatePresence mode="wait" initial={false}><motion.strong key={`${currency}-${estimate.min}-${estimate.max}`} className="estimator-price" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22, ease: [0.22, 1, 0.36, 1] }}>{formatMoney(estimate.min, currency)}<span>—</span>{formatMoney(estimate.max, currency)}</motion.strong></AnimatePresence>
          {currency === 'USD' && <small className="estimator-rate-note">Approx. conversion at PKR {USD_TO_PKR} per USD (NBP, 8 Dec 2026).</small>}
          <span className="estimator-caption">Estimated one-time build cost</span>
          <div className="estimator-upkeep"><span>Monthly support reserve</span><b>{formatMoney(estimate.upkeep.min, currency)} – {formatMoney(estimate.upkeep.max, currency)}</b><small>For routine maintenance and support; hosting and paid third-party services are extra.</small></div>
          {budgetState && <div className={'estimator-budget-status ' + budgetState} role="status">
            <b>{budgetState === 'below' ? 'This scope may exceed your budget.' : budgetState === 'overlap' ? 'Your budget overlaps this estimate.' : 'Your budget covers this planning range.'}</b>
            <p>{budgetState === 'below' ? 'Consider starting with the core workflow and adding other features in a later phase.' : budgetState === 'overlap' ? 'A focused first release may fit. We can help prioritise what to build now.' : 'A final scope and written proposal will confirm the project cost.'}</p>
          </div>}
          <Link className="button button-dark estimator-cta" to={inquiryUrl}>Discuss this estimate <ArrowUpRight size={16} /></Link>
          <small className="estimator-disclaimer">Indicative Pakistan-market pricing for planning only. Your final quote depends on confirmed scope, integrations and delivery needs.</small>
        </aside>
      </section>

      <section className="estimator-notes">
        <div><span className="eyebrow">HOW TO READ THIS</span><h2>A starting point,<br /><em>not a surprise invoice.</em></h2></div>
        <div className="estimator-note-copy"><p>These broad PKR bands are informed by publicly listed Pakistan pricing guides and provider rates available in 2026. They are not an audited market average or Symmetric Code’s fixed price list. Similar-looking projects can have very different scope.</p><p>Hosting, domain renewals, hardware, paid APIs, messaging and payment fees, app-store accounts, taxes and third-party subscriptions are not included. We confirm those separately when they apply.</p><Link to="/pricing" className="text-link">How our project pricing works <ArrowRight size={15} /></Link></div>
      </section>

      <section className="estimator-faq">
        <div><span className="eyebrow">COMMON QUESTIONS</span><h2>Before you<br /><em>set a budget.</em></h2></div>
        <div className="estimator-faq-list">{faqs.map((item, index) => <details key={item.q} open={index === 0}><summary>{item.q}<ChevronDown size={16} /></summary><p>{item.a}</p></details>)}</div>
      </section>
      <section className="estimator-next-step"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Turn a rough range<br /><em>into a clear scope.</em></h2><p>Share your estimate and we’ll help you decide what belongs in the first release.</p></div><Link className="button button-dark" to={inquiryUrl}>Plan the next step <ArrowUpRight size={16} /></Link></section>
    </main>
  </>;
}
