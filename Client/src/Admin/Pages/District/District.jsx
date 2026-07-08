import React, { useEffect, useState } from 'react';
import axios from 'axios';
import style from './District.module.css';

const District = () => {
  const [value, setValue] = useState('');
  const [districts, setDistricts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [error, setError] = useState('');

  const loadDistricts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/district');

      const sorted = (res.data.districtData || []).sort((a, b) =>
        (a.districtName || '').localeCompare(b.districtName || '')
      );

      setDistricts(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    const currentValue = editId ? editName : value;

    if (!currentValue.trim()) {
      setError('Enter district name');
      return;
    }

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/district/${editId}`, {
          districtName: editName,
        });
        cancelEdit();
      } else {
        const res = await axios.post('http://localhost:5000/district', {
          name: value,
        });
        alert(res.data.msg);
        setValue('');
      }

      setError('');
      loadDistricts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this district?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/district/${id}`);
      loadDistricts();
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (item) => {
    setEditId(item._id);
    setEditName(item.districtName);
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
    loadDistricts();
  }, []);

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Admin</span>
          <h2 className={style.title}>District Management</h2>
          <p className={style.subtitle}>
            Add, edit, and manage districts from the admin dashboard.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>
            {editId ? 'Edit District' : 'Add New District'}
          </h3>

          <div className={style.formRow}>
            <div className={style.field}>
              <label>District Name</label>
              <input
                type="text"
                className={`${style.input} ${error ? style.inputError : ''}`}
                placeholder={editId ? 'Edit district' : 'Enter district'}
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
            <h3 className={style.sectionTitle}>District List</h3>
            <span className={style.countBadge}>{districts.length} Districts</span>
          </div>

          <div className={style.tableWrapper}>
            <table className={style.districtTable}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>District Name</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {districts.length > 0 ? (
                  districts.map((d, index) => (
                    <tr key={d._id}>
                      <td>{index + 1}</td>
                      <td className={style.districtName}>{d.districtName}</td>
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
                      No districts found.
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

export default District;