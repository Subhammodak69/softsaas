import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiMinus, FiPlus } from 'react-icons/fi';
import catalogData from '../../data/pricing.json';

const currency = new Intl.NumberFormat(catalogData.catalog.locale, {
  maximumFractionDigits: 0
});

function formatPrice(value) {
  return `${catalogData.catalog.currency_symbol}${currency.format(value)}`;
}

function formatTimeline(estimatedDays) {
  if (!estimatedDays) return null;
  return `${estimatedDays.min}-${estimatedDays.max} days`;
}

function PriceChoice({ item, collection, selection, onToggle, onQuantityChange }) {
  const key = `${collection}:${item.id}`;
  const selected = Boolean(selection[key]);
  const quantity = selection[key] || 1;
  return (
    <article className={`price-choice ${selected ? 'selected' : ''}`}>
      <label className="price-choice-main">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(key)}
        />
        <span className="price-check"><FiCheck /></span>
        <span className="price-choice-copy">
          <strong>{item.name}</strong>
          <small>{item.description}</small>
          {formatTimeline(item.estimated_days) && <em>{formatTimeline(item.estimated_days)}</em>}
        </span>
        <span className="price-choice-value">
          <b>{formatPrice(item.price)}</b>
          <small>{item.price_type === 'starting_at' ? 'starting' : `/${item.unit || 'project'}`}</small>
        </span>
      </label>
      {selected && catalogData.estimator.allow_quantity && (
        <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
          <button type="button" onClick={() => onQuantityChange(key, quantity - 1)} disabled={quantity <= catalogData.estimator.quantity_rules.minimum_quantity} aria-label={`Decrease ${item.name} quantity`}><FiMinus /></button>
          <span>{quantity}</span>
          <button type="button" onClick={() => onQuantityChange(key, quantity + 1)} disabled={quantity >= catalogData.estimator.quantity_rules.maximum_quantity} aria-label={`Increase ${item.name} quantity`}><FiPlus /></button>
        </div>
      )}
    </article>
  );
}

function ChoiceGroup({ title, description, collection, items, selection, onToggle, onQuantityChange, open = false }) {
  if (!items?.length) return null;
  return (
    <details className="price-group" open={open}>
      <summary><span><strong>{title}</strong><small>{description}</small></span><span className="group-count">{items.length} options</span></summary>
      <div className="price-choice-grid">
        {items.map((item) => <PriceChoice key={item.id} item={item} collection={collection} selection={selection} onToggle={onToggle} onQuantityChange={onQuantityChange} />)}
      </div>
    </details>
  );
}

function PackageCard({ item, selected, onSelect }) {
  return (
    <article className={`package-card ${selected ? 'package-selected' : ''}`}>
      <div className="package-card-top"><span className="package-category">{item.category.replace(/_/g, ' ')}</span><span className="package-price-type">{item.price_type === 'fixed_starting_price' ? 'Fixed starting price' : 'Starting at'}</span></div>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="package-price">{formatPrice(item.price)}<small> / project</small></div>
      {formatTimeline(item.estimated_days) && <div className="package-time">{formatTimeline(item.estimated_days)} estimated</div>}
      <details className="package-inclusions" open>
        <summary>What's included & excluded</summary>
        <div className="package-lists">
          <div><b>Included</b>{item.includes.map((feature) => <span key={feature}><FiCheck />{feature}</span>)}</div>
          <div><b>Not included</b>{item.excludes.map((feature) => <span key={feature}>{feature}</span>)}</div>
        </div>
      </details>
      <button className={`button ${selected ? 'button-secondary' : ''}`} onClick={() => onSelect(selected ? '' : item.id)}>
        {selected ? 'Selected package' : 'Add to estimate'} <FiArrowRight />
      </button>
    </article>
  );
}

export default function PricingSection() {
  const [selectedPackage, setSelectedPackage] = useState('');
  const [selection, setSelection] = useState({});
  const [showAllCategories, setShowAllCategories] = useState(false);

  const selectedPackageData = catalogData.packages.find((item) => item.id === selectedPackage);
  const estimatedSubtotal = useMemo(() => {
    const selectedItems = [
      ...catalogData.platforms.map((item) => ({ ...item, collection: 'platforms' })),
      ...catalogData.features.map((item) => ({ ...item, collection: 'features' })),
      ...catalogData.business_modules.map((item) => ({ ...item, collection: 'business_modules' })),
      ...catalogData.add_ons.map((item) => ({ ...item, collection: 'add_ons' }))
    ];
    const total = (selectedPackageData?.price || 0) + selectedItems.reduce((sum, item) => {
      const quantity = selection[`${item.collection}:${item.id}`] || 0;
      return sum + item.price * quantity;
    }, 0);
    const minimum = catalogData.pricing_rules.minimum_project_price;
    const rounded = Math.round(total / catalogData.pricing_rules.rounding_increment) * catalogData.pricing_rules.rounding_increment;
    return total ? Math.max(minimum, rounded) : 0;
  }, [selectedPackageData, selection]);

  const toggleItem = (key) => setSelection((current) => {
    const updated = { ...current };
    if (updated[key]) delete updated[key];
    else updated[key] = catalogData.estimator.quantity_rules.default_quantity;
    return updated;
  });
  const changeQuantity = (key, quantity) => {
    const { minimum_quantity, maximum_quantity } = catalogData.estimator.quantity_rules;
    setSelection((current) => ({ ...current, [key]: Math.min(maximum_quantity, Math.max(minimum_quantity, quantity)) }));
  };
  const featureCategories = [...new Set(catalogData.features.map((item) => item.category))];
  const moduleCategories = [...new Set(catalogData.business_modules.map((item) => item.category))];
  const visibleFeatureCategories = showAllCategories ? featureCategories : featureCategories.slice(0, 5);
  const visibleModuleCategories = showAllCategories ? moduleCategories : moduleCategories.slice(0, 5);

  return (
    <div className="pricing-page">
      <section className="pricing-intro">
        <div className="eyebrow"><span /> Flexible project pricing</div>
        <h1>Build the right thing.<br /><span className="gradient-text">Know the investment.</span></h1>
        <p>{catalogData.catalog.description}</p>
        <div className="pricing-intro-points">
          <span><FiCheck /> Projects from {formatPrice(catalogData.catalog.minimum_project_price)}</span>
          <span><FiCheck /> Estimate valid for {catalogData.catalog.estimation_validity_days} days</span>
          <span><FiCheck /> Custom quotes available</span>
        </div>
      </section>

      <section className="pricing-content-section">
        <div className="pricing-section-heading">
          <div><span className="eyebrow"><span /> Ready-to-start options</span><h2>Project packages</h2></div>
          <p>Clear starting points. Compare what each package includes before selecting one for your estimate.</p>
        </div>
        <div className="package-grid">
          {catalogData.packages.map((item) => <PackageCard key={item.id} item={item} selected={selectedPackage === item.id} onSelect={setSelectedPackage} />)}
        </div>
      </section>

      {catalogData.estimator.enabled && (
        <section className="estimator-section" id="estimator">
          <div className="pricing-section-heading">
            <div><span className="eyebrow"><span /> Plan a custom build</span><h2>Project cost estimator</h2></div>
            <p>Select the pieces you need. This is an indicative estimate; we’ll confirm scope and final pricing together.</p>
          </div>
          <div className="estimator-layout">
            <div className="estimator-options">
              <ChoiceGroup title="Platforms & foundations" description="Choose the main applications and core backend." collection="platforms" items={catalogData.platforms} selection={selection} onToggle={toggleItem} onQuantityChange={changeQuantity} open />
              {visibleFeatureCategories.map((category) => <ChoiceGroup key={category} title={category.replace(/_/g, ' ')} description="Optional product feature" collection="features" items={catalogData.features.filter((item) => item.category === category)} selection={selection} onToggle={toggleItem} onQuantityChange={changeQuantity} />)}
              {visibleModuleCategories.map((category) => <ChoiceGroup key={category} title={`${category.replace(/_/g, ' ')} modules`} description="Business-specific functionality" collection="business_modules" items={catalogData.business_modules.filter((item) => item.category === category)} selection={selection} onToggle={toggleItem} onQuantityChange={changeQuantity} />)}
              {!showAllCategories && <button className="show-more-pricing" onClick={() => setShowAllCategories(true)}>Show all features, modules and add-ons <FiArrowRight /></button>}
              {showAllCategories && <ChoiceGroup title="Optional add-ons" description="Launch, design, migration and quality extras" collection="add_ons" items={catalogData.add_ons} selection={selection} onToggle={toggleItem} onQuantityChange={changeQuantity} />}
            </div>
            <aside className="estimate-summary">
              <span className="summary-label">{catalogData.estimator.estimate_label}</span>
              <strong>{formatPrice(estimatedSubtotal || catalogData.catalog.minimum_project_price)}</strong>
              <small>{estimatedSubtotal ? catalogData.estimator.final_price_label : 'Select a package or project components to build an estimate.'}</small>
              <div className="summary-divider" />
              <p>{selectedPackageData ? selectedPackageData.name : 'Custom project'}</p>
              <p>Taxes: calculated separately</p>
              <Link className="button" to="/contact/">Discuss this estimate <FiArrowRight /></Link>
              <small className="summary-disclaimer">{catalogData.catalog.price_disclaimer}</small>
            </aside>
          </div>
        </section>
      )}

      <section className="pricing-content-section">
        <div className="pricing-section-heading">
          <div><span className="eyebrow"><span /> Ongoing support</span><h2>Maintenance plans</h2></div>
          <p>{catalogData.maintenance.description}</p>
        </div>
        <div className="maintenance-grid">
          {catalogData.maintenance.plans.map((plan) => (
            <article className="maintenance-card" key={plan.id}>
              <h3>{plan.name}</h3>
              <div className="maintenance-price">{formatPrice(plan.price)}<small> / month</small></div>
              <p>{plan.limits.support_hours} support hours · reply within {plan.limits.response_time_business_days} business days</p>
              <ul>{plan.includes.map((feature) => <li key={feature}><FiCheck /> {feature}</li>)}</ul>
              <Link className="button button-secondary" to="/contact/">Ask about this plan <FiArrowRight /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="pricing-terms">
        <div><span className="eyebrow"><span /> The details</span><h2>Transparent from day one.</h2><p>{catalogData.catalog.price_disclaimer}</p><p>{catalogData.catalog.tax_description}</p></div>
        <div className="terms-card">
          <h3>Project terms</h3>
          <p><b>Payment:</b> {catalogData.quotation.payment_terms.map((term) => `${term.stage} ${term.percentage}%`).join(' · ')}</p>
          <p><b>Warranty:</b> {catalogData.quotation.warranty_days} days</p>
          <p><b>Quote validity:</b> {catalogData.quotation.quotation_expiry_days} days</p>
          <p>{catalogData.quotation.delivery_policy}</p>
        </div>
      </section>
    </div>
  );
}
