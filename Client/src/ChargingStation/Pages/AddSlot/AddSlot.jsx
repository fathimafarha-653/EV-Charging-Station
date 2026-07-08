import axios from 'axios';
import React, { useEffect, useState } from 'react';
import style from './AddSlot.module.css';

const AddSlot = () => {
  const [slots, setSlots] = useState([]);
  const [chargertypes, setChargertypes] = useState([]);
  const [chargertypeId, setChargertypeId] = useState('');
  const [details, setDetails] = useState('');
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const cid = sessionStorage.getItem('cid');

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    if (!cid) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const [typeRes, slotRes] = await Promise.all([
        axios.get('http://localhost:5000/chargertype'),
        axios.get(`http://localhost:5000/addslot/${cid}`)
      ]);

      setChargertypes(typeRes.data.chargertypeData || []);
      setSlots(slotRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSlot = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/addslot/${cid}`);
      setSlots(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async () => {
    let newErrors = {};

    if (!chargertypeId) {
      newErrors.chargertypeId = 'Select charger type';
    }

    if (!details.trim()) {
      newErrors.details = 'Enter slot details';
    }

    if (!amount.trim()) {
      newErrors.amount = 'Enter slot amount';
    } else if (isNaN(amount) || Number(amount) <= 0) {
      newErrors.amount = 'Enter valid amount';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      setSaving(true);

      await axios.post('http://localhost:5000/addslot', {
        chargertypeId,
        chargingstationId: cid,
        slotAmount: amount,
        slotDetails: details
      });

      alert('Slot Added Successfully');
      setAmount('');
      setDetails('');
      setChargertypeId('');
      setErrors({});
      loadSlot();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Failed to add slot');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm('Are you sure you want to delete this slot?');
    if (!ok) return;

    try {
      await axios.delete(`http://localhost:5000/addslot/${id}`);
      alert('Deleted successfully');
      loadSlot();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Failed to delete slot');
    }
  };

  if (loading) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.loadingCard}>Loading slots...</div>
        </div>
      </div>
    );
  }

  if (!cid) {
    return (
      <div className={style.page}>
        <div className={style.wrapper}>
          <div className={style.emptyCard}>
            <h3>No station session found</h3>
            <p>Please log in again to manage slots.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Station Panel</span>
          <h2 className={style.title}>Add Slot</h2>
          <p className={style.subtitle}>
            Create charging slots for your station and manage available charger options.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>Create New Slot</h3>

          <div className={style.field}>
            <label>Charger Type</label>
            <select
              className={`${style.input} ${errors.chargertypeId ? style.inputError : ''}`}
              value={chargertypeId}
              onChange={(e) => {
                setChargertypeId(e.target.value);
                setErrors({ ...errors, chargertypeId: '' });
              }}
            >
              <option value="">Select Charger Type</option>
              {chargertypes.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.chargertypeName}
                </option>
              ))}
            </select>
            {errors.chargertypeId && <span className={style.error}>{errors.chargertypeId}</span>}
          </div>

          <div className={style.field}>
            <label>Slot Details</label>
            <textarea
              className={`${style.textarea} ${errors.details ? style.inputError : ''}`}
              placeholder="Enter slot details"
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
                setErrors({ ...errors, details: '' });
              }}
            />
            {errors.details && <span className={style.error}>{errors.details}</span>}
          </div>

          <div className={style.field}>
            <label>Slot Amount</label>
            <input
              className={`${style.input} ${errors.amount ? style.inputError : ''}`}
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setErrors({ ...errors, amount: '' });
              }}
            />
            {errors.amount && <span className={style.error}>{errors.amount}</span>}
          </div>

          <div className={style.actions}>
            <button
              type="button"
              className={style.primaryBtn}
              onClick={handleSubmit}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Add Slot'}
            </button>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Available Slots</h3>
            <span className={style.countBadge}>{slots.length} Slots</span>
          </div>

          {slots.length === 0 ? (
            <p className={style.emptyText}>No slots added yet.</p>
          ) : (
            <div className={style.tableWrapper}>
              <table className={style.slotTable}>
                <thead>
                  <tr>
                    <th>Sl No</th>
                    <th>Charger Type</th>
                    <th>Details</th>
                    <th>Amount</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {slots.map((d, index) => (
                    <tr key={d.slotId}>
                      <td>{index + 1}</td>
                      <td className={style.nameCell}>{d.chargertypeName}</td>
                      <td className={style.detailCell}>{d.slotDetails}</td>
                      <td className={style.amountCell}>₹{d.slotAmount}</td>
                      <td>
                        <button
                          className={style.deleteBtn}
                          onClick={() => handleDelete(d.slotId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddSlot;