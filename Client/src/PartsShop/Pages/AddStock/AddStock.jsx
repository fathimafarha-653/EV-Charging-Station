import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import style from './AddStock.module.css';

const AddStock = () => {
  const { partId } = useParams();
  const navigate = useNavigate();

  const [stockQuantity, setStockQuantity] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!stockQuantity.trim()) {
      setError('Enter stock quantity');
      return;
    }

    if (Number(stockQuantity) <= 0) {
      setError('Stock quantity must be greater than 0');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await axios.post('http://localhost:5000/partsstock', {
        partsId: partId,
        shopId: sessionStorage.getItem('sid'),
        stockQuantity,
      });

      alert('Stock added successfully');
      navigate('/partsshop/parts');
    } catch (err) {
      console.error(err);
      alert('Failed to add stock');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.card}>
          <div className={style.header}>
            <span className={style.badge}>Plug-On Shop Panel</span>
            <h2 className={style.title}>Add Stock</h2>
            <p className={style.subtitle}>
              Update stock quantity for the selected spare part.
            </p>
          </div>

          <div className={style.infoBox}>
            <span className={style.infoLabel}>Part ID</span>
            <span className={style.infoValue}>{partId}</span>
          </div>

          <div className={style.field}>
            <label>Stock Quantity</label>
            <input
              type="number"
              min="1"
              className={`${style.input} ${error ? style.inputError : ''}`}
              placeholder="Enter stock quantity"
              value={stockQuantity}
              onChange={(e) => {
                setStockQuantity(e.target.value);
                setError('');
              }}
            />
            {error && <span className={style.error}>{error}</span>}
          </div>

          <div className={style.actions}>
            <button
              type="button"
              className={style.secondaryBtn}
              onClick={() => navigate('/partsshop/parts')}
            >
              Back
            </button>

            <button
              type="button"
              className={style.primaryBtn}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Add Stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStock;