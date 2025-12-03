import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export const HomeHeader = () => {
  const cart = useSelector((state) => state.todos.cart);
  console.log("cartna", cart);

  return (
    <div className="HomeHeader-container fade-in">
      <Link to="/" className="back-link">
        ← Back to Todos
      </Link>

      <div className="cart-header">
        <h1 className="cart-title">🛒 Your Cart</h1>
        <p className="cart-subtitle">All your selected tasks in one place</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some tasks from the todo list!</p>
        </div>
      ) : (
        <div className="cart-items">
          {cart.map((t, index) => (
            <div key={t.id} className="cart-item">
              <div className="cart-item-content">
                <h3 className="cart-item-text">{t.text}</h3>
                <p className="cart-item-date">📅 Date: {t.date}</p>
              </div>
              <div className="cart-item-actions">
                <span className="task-count">#{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
