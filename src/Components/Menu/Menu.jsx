import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../api/client";
import Toast from "../Toast/Toast";
import "./Menu.css";

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [slideBarOpen, setSlideBarOpen] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [orderHistory, setOrderHistory] = useState([]);
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [isItemsLoading, setIsItemsLoading] = useState(true);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [toast, setToast] = useState(null);

  const navigate = useNavigate();
  const { isAuthenticated, userId } = useAuth();

  const showToast = (message, type = "info") => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  useEffect(() => {
    const loadMenuItems = async () => {
      try {
        const items = await apiRequest("/api/items");
        setMenuItems(Array.isArray(items) ? items : []);
      } catch (error) {
        showToast(error.message || "Failed to fetch menu items", "error");
      } finally {
        setIsItemsLoading(false);
      }
    };

    loadMenuItems();
  }, []);

  const fetchOrderHistory = useCallback(async () => {
    if (!isAuthenticated || !userId) {
      setOrderHistory([]);
      return;
    }

    setIsHistoryLoading(true);
    try {
      const history = await apiRequest(`/api/users/${userId}/orders`);
      setOrderHistory(Array.isArray(history) ? history : []);
    } catch (error) {
      showToast(error.message || "Failed to fetch order history", "error");
    } finally {
      setIsHistoryLoading(false);
    }
  }, [isAuthenticated, userId]);

  useEffect(() => {
    if (isAuthenticated && userId) {
      fetchOrderHistory();
    } else {
      setOrderHistory([]);
    }
  }, [isAuthenticated, userId, fetchOrderHistory]);

  const handleOrder = (item) => {
    if (!isAuthenticated || !userId) {
      showToast("Please login to add items to your cart.", "warning");
      setTimeout(() => {
        navigate("/login", { state: { from: "/menu" } });
      }, 1500);
      return;
    }

    const existingOrder = orders.find((order) => order.itemId === item.itemId);
    if (existingOrder) {
      setOrders(
        orders.map((order) =>
          order.itemId === item.itemId
            ? { ...order, quantity: order.quantity + 1 }
            : order
        )
      );
    } else {
      setOrders([...orders, { ...item, quantity: 1 }]);
    }

    setSlideBarOpen(true);
  };

  const handleQuantityChange = (item, change) => {
    if (!isAuthenticated || !userId) {
      showToast("Please login to modify your cart.", "warning");
      setTimeout(() => {
        navigate("/login", { state: { from: "/menu" } });
      }, 1500);
      return;
    }

    setOrders((previousOrders) =>
      previousOrders
        .map((order) =>
          order.itemId === item.itemId
            ? { ...order, quantity: Math.max(order.quantity + change, 0) }
            : order
        )
        .filter((order) => order.quantity > 0)
    );
  };

  const handleRemoveItem = (item) => {
    if (!isAuthenticated || !userId) {
      showToast("Please login to remove items from your cart.", "warning");
      setTimeout(() => {
        navigate("/login", { state: { from: "/menu" } });
      }, 1500);
      return;
    }

    setOrders(orders.filter((order) => order.itemId !== item.itemId));
  };

  const totalAmount = orders.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleConfirmOrder = async () => {
    if (!isAuthenticated || !userId) {
      showToast("Please login to confirm your order.", "warning");
      setTimeout(() => {
        navigate("/login", { state: { from: "/menu" } });
      }, 1500);
      return;
    }

    if (orders.length === 0) {
      showToast("Your cart is empty. Please add items before confirming.", "info");
      return;
    }

    setIsSubmittingOrder(true);

    try {
      await apiRequest("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          userId: Number(userId),
          items: orders.map((item) => ({
            itemId: item.itemId,
            quantity: item.quantity,
          })),
        }),
      });

      setShowSuccessMessage(true);
      setSlideBarOpen(false);
      setOrders([]);
      fetchOrderHistory();

      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 1800);
    } catch (error) {
      showToast(error.message || "Failed to place order", "error");
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const toggleOrderHistory = async () => {
    const nextValue = !showOrderHistory;
    setShowOrderHistory(nextValue);

    if (slideBarOpen) {
      setSlideBarOpen(false);
    }

    if (nextValue && isAuthenticated && userId) {
      await fetchOrderHistory();
    }
  };

  return (
    <div id="menu" className={`menu ${slideBarOpen ? "slide-bar-open" : ""}`}>
      <div className="menu-hero">
        <div className="menu-badge">
          <svg className="menu-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 11V8C17 5.79086 15.2091 4 13 4H6C3.79086 4 2 5.79086 2 8V11C2 13.2091 3.79086 15 6 15H13C15.2091 15 17 13.2091 17 11Z"/>
            <path d="M17 11C18.6569 11 20 9.65685 20 8C20 6.34315 18.6569 5 17 5"/>
            <path d="M4 15V17C4 18.6569 5.34315 20 7 20H12C13.6569 20 15 18.6569 15 17V15"/>
          </svg>
          <span>Our Menu</span>
        </div>
        <h1 className="menu-heading">Delicious Selections</h1>
        <p className="menu-subtitle">Handcrafted beverages and freshly baked treats made with love</p>

        {isAuthenticated && (
          <button className="view-orders-btn" onClick={toggleOrderHistory}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            <span>{showOrderHistory ? "Hide" : "View"} Order History ({orderHistory.length})</span>
          </button>
        )}
      </div>

      <div className="menu-items">
        {isItemsLoading ? (
          <p>Loading menu...</p>
        ) : menuItems.length === 0 ? (
          <p>No menu items available.</p>
        ) : (
          menuItems.map((item) => (
            <div
              key={item.itemId}
              className="menu-item"
              onClick={() => handleOrder(item)}
            >
              <img
                src={item.imageUrl || "https://via.placeholder.com/280x180?text=Cafe+Item"}
                alt={item.name}
                className="menu-item-img"
                onError={(event) => {
                  event.currentTarget.src = "https://via.placeholder.com/280x180?text=Cafe+Item";
                }}
              />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span>{item.price} LKR</span>
            </div>
          ))
        )}
      </div>

      <div className={`slide-bar ${slideBarOpen ? "open" : ""}`}>
        <div className="slide-bar-header">
          <h2>Your Order</h2>
          <button className="close-sidebar-btn" onClick={() => setSlideBarOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {orders.map((order) => (
          <div key={order.itemId} className="slide-bar-item">
            <div className="item-details">
              <span className="item-name">{order.name}</span>
              <span className="item-price">
                {order.price * order.quantity} LKR
              </span>
            </div>
            <div className="item-controls">
              <div className="quantity-controls">
                <button onClick={() => handleQuantityChange(order, -1)}>
                  -
                </button>
                <span>{order.quantity}</span>
                <button onClick={() => handleQuantityChange(order, 1)}>
                  +
                </button>
              </div>
              <button
                className="remove-button"
                onClick={() => handleRemoveItem(order)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="slide-bar-total">
          <strong>Total:</strong> <span>{totalAmount} LKR</span>
        </div>

        <button className="confirm-order-button" onClick={handleConfirmOrder} disabled={isSubmittingOrder}>
          {isSubmittingOrder ? "Placing Order..." : "Confirm Order"}
        </button>
      </div>

      {showOrderHistory && (
        <div className="order-history-panel">
          <div className="order-history-header">
            <h2>Order History</h2>
            <button className="close-history-btn" onClick={toggleOrderHistory}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div className="order-history-content">
            {isHistoryLoading ? (
              <div className="empty-history">
                <p>Loading order history...</p>
              </div>
            ) : orderHistory.length === 0 ? (
              <div className="empty-history">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <p>No orders yet</p>
                <span>Start ordering to see your history here</span>
              </div>
            ) : (
              orderHistory.map((order) => (
                <div key={order.orderId} className="history-order-card">
                  <div className="history-order-header">
                    <span className="order-date">
                      {order.createdAt ? new Date(order.createdAt).toLocaleString() : "-"}
                    </span>
                    <span className="order-total">{order.totalPrice} LKR</span>
                  </div>
                  <div className="history-order-items">
                    {order.items.map((item) => (
                      <div key={`${order.orderId}-${item.itemId}`} className="history-item">
                        <span className="history-item-name">
                          {item.name} x {item.quantity}
                        </span>
                        <span className="history-item-price">
                          {item.lineTotal} LKR
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {showSuccessMessage && (
        <div className="success-message">
          <div className="success-content">
            <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <h3>Order Confirmed Successfully!</h3>
            <p>Your order has been placed.</p>
          </div>
        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
    </div>
  );
}

export default Menu;
