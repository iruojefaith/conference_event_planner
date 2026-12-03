import "./TotalCost.css";

const TotalCost = ({ totalCosts, ItemsDisplay, onClose }) => {
  const total_amount = totalCosts.venue + totalCosts.av + totalCosts.meals;

  return (
    <div className="pricing-app">
      <div className="display_box">
        <div className="header">
          <div className="preheading">
            <h3>Total cost for the event</h3>
          </div>
        </div>
        <div>
          <h2 id="pre_fee_cost_display" className="price">
            ${total_amount}
          </h2>
          <div className="render_items">
            <ItemsDisplay />
          </div>
          {onClose && (
            <button className="close-details-btn" onClick={onClose}>
              Back to Planner
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TotalCost;