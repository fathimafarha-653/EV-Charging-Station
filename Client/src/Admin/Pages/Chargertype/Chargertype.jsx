import React, { useEffect, useState } from 'react';
import axios from 'axios';
import style from './Chargertype.module.css';

const Chargertype = () => {
  const [value, setValue] = useState('');
  const [chargertypes, setChargertypes] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [error, setError] = useState('');

  const loadChargertype = async () => {
    try {
      const res = await axios.get('http://localhost:5000/chargertype');

      const sorted = (res.data.chargertypeData || []).sort((a, b) =>
        (a.chargertypeName || '').localeCompare(b.chargertypeName || '')
      );

      setChargertypes(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    const currentValue = editId ? editName : value;

    if (!currentValue.trim()) {
      setError('Enter charger type name');
      return;
    }

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/chargertype/${editId}`, {
          chargertypeName: editName,
        });
        cancelEdit();
      } else {
        const res = await axios.post('http://localhost:5000/chargertype', {
          name: value,
        });
        alert(res.data.msg);
        setValue('');
      }

      setError('');
      loadChargertype();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this charger type?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/chargertype/${id}`);
      loadChargertype();
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (item) => {
    setEditId(item._id);
    setEditName(item.chargertypeName);
    setError('');
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName('');
    setError('');
  };

  const handleInputChange = (e) => {
    let input = e.target.value;
    input = input.charAt(0).toUpperCase() + input.slice(1);

    if (editId) {
      setEditName(input);
    } else {
      setValue(input);
    }

    setError('');
  };

  useEffect(() => {
    loadChargertype();
  }, []);

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Admin</span>
          <h2 className={style.title}>Charger Type Management</h2>
          <p className={style.subtitle}>
            Add, edit, and manage EV charger types from the admin dashboard.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>
            {editId ? 'Edit Charger Type' : 'Add New Charger Type'}
          </h3>

          <div className={style.formRow}>
            <div className={style.field}>
              <label>Charger Type Name</label>
              <input
                type="text"
                className={`${style.input} ${error ? style.inputError : ''}`}
                placeholder={editId ? 'Edit charger type' : 'Enter charger type'}
                value={editId ? editName : value}
                onChange={handleInputChange}
              />
              {error && <span className={style.error}>{error}</span>}
            </div>

            <div className={style.actionGroup}>
              <button className={style.primaryBtn} onClick={handleSave}>
                {editId ? 'Update' : 'Save'}
              </button>

              {editId && (
                <button className={style.secondaryBtn} onClick={cancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Charger Type List</h3>
            <span className={style.countBadge}>{chargertypes.length} Types</span>
          </div>

          <div className={style.tableWrapper}>
            <table className={style.chargerTable}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Charger Type</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {chargertypes.length > 0 ? (
                  chargertypes.map((d, index) => (
                    <tr key={d._id}>
                      <td>{index + 1}</td>
                      <td className={style.chargerName}>{d.chargertypeName}</td>
                      <td>
                        <div className={style.tableActions}>
                          <button
                            className={style.editBtn}
                            onClick={() => startEdit(d)}
                          >
                            Edit
                          </button>

                          <button
                            className={style.deleteBtn}
                            onClick={() => handleDelete(d._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className={style.emptyState}>
                      No charger types found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chargertype;