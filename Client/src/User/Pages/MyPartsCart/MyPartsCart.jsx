import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import style from './MyPartsCart.module.css';

const MyPartsCart = () => {
  const [cart, setCart] = useState([]);
  const [booking, setBooking] = useState(null);
  const navigate = useNavigate();
  const userId = sessionStorage.getItem('uid');

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/parts/cart/${userId}`);
      setCart(res.data.cartData || []);
      setBooking(res.data.booking || null);
    } catch (err) {
      console.log(err);
    }
  };

  const updateQty = async (cartId, quantity) => {
    try {
      await axios.put(`http://localhost:5000/parts/cart/update-qty/${cartId}`, {
        quantity,
      });
      loadCart();
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || 'Failed to update quantity');
    }
  };

  const removeItem = async (cartId) => {
    try {
      await axios.delete(`http://localhost:5000/parts/cart/${cartId}`);
      loadCart();
    } catch (err) {
      console.log(err);
      alert('Failed to remove item');
    }
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => {
      return sum + Number(item.partsId?.partsPrice || 0) * Number(item.cartQuantity || 0);
    }, 0);
  };

  const handleCheckout = async () => {
    try {
      const totalAmount = getTotal();

      const res = await axios.post(
        `http://localhost:5000/parts/cart/checkout/${userId}`,
        { totalAmount }
      );

      navigate(`/user/partspayment/${res.data.bookingId}`);
    } catch (err) {
      console.log(err);
      alert('Checkout failed');
    }
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Shopping Cart</span>
          <h2 className={style.title}>My Parts Cart</h2>
          <p className={style.subtitle}>
            Review your selected spare parts, update quantity, and proceed to checkout.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className={style.emptyCard}>
            <div className={style.emptyIcon}>🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add spare parts to your cart to continue with checkout.</p>
          </div>
        ) : (
          <div className={style.layout}>
            <div className={style.cartList}>
              {cart.map((item, index) => (
                <div key={item._id} className={style.cartCard}>
                  <div className={style.left}>
                    <div className={style.index}>{index + 1}</div>

                    <div className={style.imageWrap}>
                      {item.partsId?.partsPhoto ? (
                        <img
                          src={`http://localhost:5000${item.partsId.partsPhoto}`}
                          alt={item.partsId?.partsName || 'part'}
                          className={style.image}
                        />
                      ) : (
                        <div className={style.noImage}>No Image</div>
                      )}
                    </div>

                    <div className={style.details}>
                      <h3>{item.partsId?.partsName || 'Unnamed Part'}</h3>
                      <p>{item.partsId?.partsDetails || 'No details available'}</p>
                      <span className={style.stock}>
                        Stock: {item.totalStock ?? 'N/A'}
                      </span>
                    </div>
                  </div>

                  <div className={style.right}>
                    <div className={style.metaBox}>
                      <span className={style.metaLabel}>Price</span>
                      <span className={style.metaValue}>₹{item.partsId?.partsPrice || 0}</span>
                    </div>

                    <div className={style.metaBox}>
                      <span className={style.metaLabel}>Quantity</span>
                      <input
                        type="number"
                        min="1"
                        max={item.totalStock}
                        value={item.cartQuantity}
                        className={style.qtyInput}
                        onChange={(e) => updateQty(item._id, e.target.value)}
                      />
                    </div>

                    <div className={style.metaBox}>
                      <span className={style.metaLabel}>Total</span>
                      <span className={style.metaValue}>
                        ₹{Number(item.partsId?.partsPrice || 0) * Number(item.cartQuantity || 0)}
                      </span>
                    </div>

                    <button
                      className={style.removeBtn}
                      onClick={() => removeItem(item._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className={style.summaryCard}>
              <h3>Order Summary</h3>

              <div className={style.summaryRow}>
                <span>Items</span>
                <span>{cart.length}</span>
              </div>

              <div className={style.summaryRow}>
                <span>Total Amount</span>
                <span>₹{getTotal()}</span>
              </div>

              {booking && (
                <div className={style.summaryRow}>
                  <span>Booking Ref</span>
                  <span>#{booking._id?.slice(-6) || 'N/A'}</span>
                </div>
              )}

              <button className={style.checkoutBtn} onClick={handleCheckout}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPartsCart;