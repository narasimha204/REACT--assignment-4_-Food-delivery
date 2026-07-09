function Section({
  plans,
  selectedPlan,
  billingCycle,
  subscriptionState,
  onSelectPlan,
  onBillingCycleChange,
  onUpgrade,
  onToggleSubscription,
}) {
  return (
    <section className="plans-panel" aria-labelledby="plans-title">
      <div className="plans-panel__top">
        <div>
          <h2 id="plans-title">Select a subscription plan</h2>
          <p>Choose the plan that fits your household, then continue to payment.</p>
        </div>

        <div className="billing-toggle" role="tablist" aria-label="Billing cycle">
          <button
            type="button"
            className={billingCycle === 'monthly' ? 'billing-toggle__button is-active' : 'billing-toggle__button'}
            onClick={() => onBillingCycleChange('monthly')}
            aria-pressed={billingCycle === 'monthly'}
          >
            Monthly
          </button>
          <button
            type="button"
            className={billingCycle === 'yearly' ? 'billing-toggle__button is-active' : 'billing-toggle__button'}
            onClick={() => onBillingCycleChange('yearly')}
            aria-pressed={billingCycle === 'yearly'}
          >
            Yearly
          </button>
        </div>
      </div>

      <div className="action-row action-row--top">
        <button type="button" className="action-button action-button--primary" onClick={onUpgrade}>
          Upgrade plan
        </button>

        <button type="button" className="action-button" onClick={onToggleSubscription}>
          {subscriptionState === 'active' ? 'Pause subscription' : 'Resume subscription'}
        </button>
      </div>

      <div className="plan-grid">
        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.name

          return (
            <article
              key={plan.name}
              className={isSelected ? 'plan-card is-selected' : 'plan-card'}
              aria-label={`${plan.name} plan`}
            >
              <div className="plan-card__header">
                <div>
                  <span className="plan-card__eyebrow">{plan.name}</span>
                  <h3>₹{plan.price}</h3>
                </div>
                {plan.featured && <span className="plan-card__badge">Most popular</span>}
              </div>

              <p className="plan-card__quality">{plan.quality}</p>
              <p className="plan-card__description">{plan.description}</p>

              <div className="plan-card__price-row" aria-label={`${plan.name} pricing`}> 
                <span>Monthly</span>
                <strong>₹{plan.price}</strong>
                <span>Yearly</span>
                <strong>₹{Math.round(plan.price * 10)}</strong>
              </div>

              <ul className="plan-card__features">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              {plan.watchList && (
                <div className="plan-card__watchlist">
                  <span>Watch list</span>
                  <ul>
                    {plan.watchList.map((watchItem) => (
                      <li key={watchItem}>{watchItem}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                className={isSelected ? 'plan-card__button is-selected' : 'plan-card__button'}
                onClick={() => onSelectPlan(plan.name)}
              >
                {isSelected ? 'Selected' : 'Choose plan'}
              </button>
            </article>
          )
        })}
      </div>

      <div className="status-strip" aria-live="polite">
        <span>Selected plan: {selectedPlan}</span>
        <span>Billing: {billingCycle}</span>
      </div>
    </section>
  )
}

export default Section