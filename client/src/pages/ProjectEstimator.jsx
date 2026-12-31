import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import SEO from '../components/SEO.jsx';

const projectTypes = {
  website: {
    label: 'Website / web app',
    formService: 'Website or web app',
    features: [
      { id: 'commerce', label: 'Online store or payment flow' },
      { id: 'booking', label: 'Booking or appointment flow' },
      { id: 'admin', label: 'CMS or admin dashboard' },
      { id: 'integrations', label: 'Third-party integrations' },
      { id: 'languages', label: 'English and Urdu content' },
    ],
  },
  app: {
    label: 'Mobile app',
    formService: 'Mobile application',
    features: [
      { id: 'platforms', label: 'iOS and Android releases' },
      { id: 'backend', label: 'Backend and admin dashboard' },
      { id: 'payments', label: 'Payments or subscriptions' },
      { id: 'integrations', label: 'External APIs or integrations' },
      { id: 'roles', label: 'Multiple user roles' },
    ],
  },
  pos: {
    label: 'POS / custom software',
    formService: 'POS or custom software',
    features: [
      { id: 'barcode', label: 'Barcode integration' },
      { id: 'receipt', label: 'Receipt printer integration' },
      { id: 'inventory', label: 'Inventory management' },
      { id: 'employees', label: 'Employee management' },
      { id: 'reporting', label: 'Advanced reporting' },
      { id: 'branches', label: 'Multiple branches or counters' },
      { id: 'payments', label: 'FBR integration' },
      { id: 'integrations', label: 'Accounting or e-commerce integration' },
    ],
  },
  automation: {
    label: 'AI / workflow automation',
    formService: 'AI or workflow automation',
    features: [
      { id: 'integrations', label: 'Connect several business tools' },
      { id: 'approvals', label: 'Approval steps and notifications' },
      { id: 'ai', label: 'AI assistant or AI-powered step' },
      { id: 'dashboard', label: 'Custom dashboard or admin controls' },
    ],
  },
};

const scopes = [
  { label: 'Essentials', detail: 'A focused first release with core features.' },
  { label: 'Growing', detail: 'A fuller build for a business ready to scale.' },
  { label: 'Advanced', detail: 'More workflows, users, integrations or custom logic.' },
];

const pageRates = {
  PKR: {
    simple: 'Simple page (About / Contact)',
    standard: 'Standard page (Services / Team)',
    home: 'Custom-designed home page',
    landing: 'Landing page',
    dynamic: 'Dynamic page',
    dashboard: 'Dashboard page',
  },
  USD: {
    simple: 'Simple page',
    standard: 'Standard page',
    professional: 'Professional page',
    advanced: 'Advanced / dynamic page',
    ecommerce: 'E-commerce product page',
    dashboard: 'Custom dashboard page',
  },
};

const faqs = [
  { q: 'Does the planner calculate my final project price?', a: 'No. It collects your project scope and budget context so we can review your requirements and send a tailored written proposal.' },
  { q: 'Why do you ask about budget?', a: 'Your budget helps us suggest a realistic first phase and prioritise the most useful features. It does not lock you into a price or commitment.' },
  { q: 'What will affect my final quote?', a: 'The agreed deliverables, number and type of pages or screens, integrations, content, timeline, launch needs and ongoing support all help determine the proposal.' },
];

const budgetBands = {
  PKR: ['Under PKR 50,000', 'PKR 50,000–100,000', 'PKR 100,000–150,000', 'PKR 150,000–300,000', 'Over PKR 300,000', 'I have not set a budget yet'],
  USD: ['Under $500', '$500–1,000', '$1,000–3,000', '$3,000–7,500', 'Over $7,500', 'I have not set a budget yet'],
};

export default function ProjectEstimator() {
  const [type, setType] = useState('website');
  const [scopeIndex, setScopeIndex] = useState(0);
  const [features, setFeatures] = useState([]);
  const [budget, setBudget] = useState('');
  const [currency, setCurrency] = useState('PKR');
  const [pageCount, setPageCount] = useState('5');
  const pageCountValue = Math.min(100, Math.max(0, Math.trunc(Number(pageCount) || 0)));
  const [pageType, setPageType] = useState('standard');
  const selectedType = projectTypes[type];
  const selectedPageType = pageRates[currency][pageType];
  const selectedFeatures = selectedType.features.filter(feature => features.includes(feature.id)).map(feature => feature.label);
  const estimateDetails = [
    'Project Scope Planner submission.',
    'Project: ' + selectedType.label + '.',
    'Client market: ' + (currency === 'USD' ? 'International (USD)' : 'Pakistan (PKR)') + '.',
    'Scope starting point: ' + scopes[scopeIndex].label + '.',
    type === 'website' ? 'Website pages: ' + pageCountValue + '; additional page type: ' + selectedPageType + '.' : null,
    'Selected features: ' + (selectedFeatures.join(', ') || 'Core features only') + '.',
    'Budget band: ' + (budget || 'Not selected') + '.',
    'Please review this scope and send a tailored written proposal. I understand this planner is not a final quote or commitment.',
  ].filter(Boolean).join(' ');
  const inquiryUrl = '/contact?' + new URLSearchParams({ service: selectedType.formService, details: estimateDetails }).toString();
  const toggleFeature = id => setFeatures(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const changeType = nextType => { setType(nextType); setFeatures([]); };
  const changeMarket = nextMarket => {
    if (nextMarket === currency) return;
    setCurrency(nextMarket);
    setBudget('');
    if (nextMarket === 'USD' && pageType === 'home') setPageType('professional');
    if (nextMarket === 'PKR' && ['professional', 'advanced', 'ecommerce'].includes(pageType)) setPageType('standard');
  };

  return <>
    <SEO title="Project Scope Planner | Symmetric Code" path="/project-estimator" description="Plan a website, app, POS or automation project, choose a budget band and request a tailored proposal from Symmetric Code." faqItems={faqs} />
    <main className="inner-page project-estimator-page">
      <nav className="breadcrumbs"><Link to="/">Home</Link><ChevronDown size={13} /><span>Project scope planner</span></nav>
      <section className="service-hero estimator-hero" data-hero-motion="estimator">
        <span className="eyebrow">PROJECT SCOPE PLANNER / PAKISTAN + INTERNATIONAL</span>
        <h1>Plan the project.<br /><em>Get a tailored proposal.</em></h1>
        <p>Choose your client market, outline the project and share a budget band. We review the requirements and confirm the scope, timeline and fee in a written proposal—this planner does not display or promise a price.</p>
        <div className="estimator-proof"><span><i /> Hyderabad, Sindh based</span><span>For local and international projects</span></div>
      </section>

      <section className="estimator-layout" aria-label="Project scope planner">
        <div className="estimator-controls">
          <fieldset className="estimator-step">
            <legend><span>01 / CLIENT MARKET</span><strong>Where is your business based?</strong><small>This helps us prepare the right proposal for your market.</small></legend>
            <div className="estimator-type-grid estimator-market-grid" role="group" aria-label="Choose client market">
              {[["PKR", "Pakistan", "Local project pricing"], ["USD", "International", "International project pricing"]].map(([code, label, detail]) => <button type="button" key={code} className={currency === code ? 'is-selected' : ''} aria-pressed={currency === code} onClick={() => changeMarket(code)}><span>{label}</span><small>{detail}</small><ArrowUpRight size={15} /></button>)}
            </div>
          </fieldset>
          <fieldset className="estimator-step">
            <legend><span>02 / PROJECT TYPE</span><strong>What are you planning?</strong></legend>
            <div className="estimator-type-grid">
              {Object.entries(projectTypes).map(([id, item]) => <button type="button" key={id} className={type === id ? 'is-selected' : ''} aria-pressed={type === id} onClick={() => changeType(id)}>{item.label}<ArrowUpRight size={15} /></button>)}
            </div>
          </fieldset>

          <fieldset className="estimator-step">
            <legend><span>03 / PROJECT SCOPE</span><strong>Choose a starting level</strong></legend>
            <div className="estimator-scope-list">
              {scopes.map((scope, index) => <button type="button" key={scope.label} className={scopeIndex === index ? 'is-selected' : ''} aria-pressed={scopeIndex === index} onClick={() => setScopeIndex(index)}><span><b>{scope.label}</b><small>{scope.detail}</small></span><i>{scopeIndex === index ? <Check size={15} /> : null}</i></button>)}
            </div>
          </fieldset>

          <fieldset className="estimator-step">
            <legend><span>04 / FEATURES</span><strong>What should it include?</strong><small>Select what applies; you can refine this later.</small></legend>
            {type === 'website' && <>
              <label className="estimator-pages-input"><span>Approximate number of pages</span><input type="number" min="0" max="100" step="1" inputMode="numeric" value={pageCount} onChange={event => setPageCount(event.target.value)} onBlur={() => setPageCount(String(pageCountValue))} aria-label="Approximate number of website pages" /><small>Page count and page type help us understand the work. The final scope and fee are confirmed after review.</small></label>
              <label className="estimator-page-type"><span>What best describes most extra pages?</span><select value={pageType} onChange={event => setPageType(event.target.value)}>{Object.entries(pageRates[currency]).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
            </>}
            <div className="estimator-feature-list">
              {selectedType.features.map(feature => <label key={feature.id}><input type="checkbox" checked={features.includes(feature.id)} onChange={() => toggleFeature(feature.id)} /><span>{feature.label}</span><i aria-hidden="true"><Check size={13} /></i></label>)}
            </div>
          </fieldset>

          <fieldset className="estimator-step estimator-budget-step">
            <legend><span>05 / BUDGET BAND</span><strong>What budget range feels comfortable?</strong><small>Optional. This helps us suggest a useful first phase; it is not a commitment.</small></legend>
            <label className="estimator-page-type"><span>Your approximate budget</span><select value={budget} onChange={event => setBudget(event.target.value)} aria-label="Choose your approximate project budget">{['', ...budgetBands[currency]].map((band, index) => <option key={band || 'not-selected'} value={band}>{index === 0 ? 'Choose a budget band (optional)' : band}</option>)}</select></label>
          </fieldset>
        </div>

        <aside className="estimator-result" aria-live="polite">
          <div className="estimator-result-top"><span className="eyebrow">YOUR PROJECT BRIEF</span><span className="estimator-market-label">{currency === 'USD' ? 'INTERNATIONAL / USD' : 'PAKISTAN / PKR'}</span></div>
          <p className="estimator-result-type">{selectedType.label} · {scopes[scopeIndex].label}</p>
          <strong className="estimator-price">Scope summary</strong>
          <ul className="estimator-summary-list"><li>Market: {currency === 'USD' ? 'International clients' : 'Pakistan clients'}</li>{type === 'website' && <li>{pageCountValue} page{pageCountValue === 1 ? '' : 's'} · {selectedPageType}</li>}<li>{selectedFeatures.length ? selectedFeatures.join(', ') : 'Core features only'}</li>{budget && <li>Budget band: {budget}</li>}</ul>
          <div className="estimator-upkeep"><span>What happens next</span><b>We review your scope and goals</b><small>We’ll discuss priorities, delivery needs and a suitable first phase before preparing a tailored written proposal.</small></div>
          <Link className="button button-dark estimator-cta" to={inquiryUrl}>Request a tailored estimate <ArrowUpRight size={16} /></Link>
          <small className="estimator-disclaimer">Your selections will be added to the contact form. Sending a request does not commit you to a project or price.</small>
        </aside>
      </section>

      <section className="estimator-notes">
        <div><span className="eyebrow">HOW THIS PLANNER WORKS</span><h2>Clear scope first.<br /><em>Tailored pricing next.</em></h2></div>
        <div className="estimator-note-copy"><p>This planner collects the details that shape a proposal: project type, starting scope, pages, selected features, client market and optional budget band. It does not calculate or publish a price because the right fee depends on the confirmed deliverables and project requirements.</p><p>We’ll review integrations, content, timeline, launch needs and any ongoing support before sending a written proposal. Hosting, domain renewals, hardware, paid APIs, messaging and payment fees, app-store charges, taxes and third-party subscriptions are discussed separately when they apply.</p><Link to="/pricing" className="text-link">How our project pricing works <ArrowRight size={15} /></Link></div>
      </section>

      <section className="estimator-faq">
        <div><span className="eyebrow">COMMON QUESTIONS</span><h2>Before you<br /><em>set a budget.</em></h2></div>
        <div className="estimator-faq-list">{faqs.map((item, index) => <details key={item.q} open={index === 0}><summary>{item.q}<ChevronDown size={16} /></summary><p>{item.a}</p></details>)}</div>
      </section>
      <section className="estimator-next-step"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Turn a rough idea<br /><em>into a clear plan.</em></h2><p>Share your project brief and we’ll help you work out what belongs in the first release.</p></div><Link className="button button-dark" to={inquiryUrl}>Send my project brief <ArrowUpRight size={16} /></Link></section>
    </main>
  </>;
}
