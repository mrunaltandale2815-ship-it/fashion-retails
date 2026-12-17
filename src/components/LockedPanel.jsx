
import { useState } from "react";

function LockedPanel({ panel }) {
  const [isPaid, setIsPaid] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const handleUnlock = () => {
    setUnlocked(true);
    setShowConfirmation(false);
  };

  return (
    <div className="locked-panel">
      <div className="locked-heading">
        <div>
          <h3>{panel.title}</h3>
          <p>Additional recommendations for your stock decisions.</p>
        </div>

        <span className="locked-label">
          {unlocked ? "Unlocked" : "Locked"}
        </span>
      </div>

      <div className="locked-content">
        {unlocked ? (
          <p>Price-cut suggestions are now unlocked for this demo.</p>
        ) : (
          <>
            <span className="lock-icon">🔒</span>
            <h4>Unlock Price-Cut Suggestions</h4>
            <p>
              Get additional price-cut recommendations
              to help manage excess stock.
            </p>

            <button
              className="unlock-btn"
              onClick={() => setShowConfirmation(true)}
            >
              Unlock for ₹{panel.priceInr.toLocaleString("en-IN")}
            </button>
          </>
        )}
      </div>

      <label className="test-toggle">
        <input
          type="checkbox"
          checked={isPaid}
          onChange={(e) => setIsPaid(e.target.checked)}
        />
        Test paid user state
      </label>

      {showConfirmation && (
        <div className="dialog-overlay">
          <div
            className="confirmation-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="unlock-title"
          >
            <h3 id="unlock-title">Confirm Unlock</h3>
            <p>
              This is a demonstration. No real payment will be made.
              Do you want to unlock this feature?
            </p>

            <div className="dialog-actions">
              <button
                onClick={() => setShowConfirmation(false)}
              >
                Cancel
              </button>

              <button
                className="confirm-btn"
                onClick={handleUnlock}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LockedPanel;
