import axios from 'axios';
import React, { useEffect, useState } from 'react';
import style from './Place.module.css';

const Place = () => {
  const [placeName, setPlaceName] = useState('');
  const [districtId, setDistrictId] = useState('');
  const [districts, setDistricts] = useState([]);
  const [places, setPlaces] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDist, setEditDist] = useState('');

  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadDistricts();
    loadPlaces();
  }, []);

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

  const loadPlaces = async () => {
    try {
      const res = await axios.get('http://localhost:5000/place');
      const sorted = (res.data.placeData || []).sort((a, b) =>
        (a.placeName || '').localeCompare(b.placeName || '')
      );
      setPlaces(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    const currentName = editId ? editName : placeName;
    const currentDistrict = editId ? editDist : districtId;

    let newErrors = {};

    if (!currentDistrict) {
      newErrors.district = 'Select district';
    }

    if (!currentName.trim()) {
      newErrors.place = 'Enter place name';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/place/${editId}`, {
          placeName: editName,
          districtId: editDist,
        });
        cancelEdit();
      } else {
        await axios.post('http://localhost:5000/place', {
          placeName,
          districtId,
        });
        setPlaceName('');
        setDistrictId('');
      }

      loadPlaces();
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (p) => {
    setEditId(p._id);
    setEditName(p.placeName);
    setEditDist(
      typeof p.districtId === 'object' ? p.districtId?._id || '' : p.districtId
    );
    setErrors({});
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName('');
    setEditDist('');
    setErrors({});
  };

  const handleDel = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this place?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/place/${id}`);
      loadPlaces();
    } catch (err) {
      console.error(err);
    }
  };

  const handleNameChange = (e) => {
    let input = e.target.value;
    input = input.charAt(0).toUpperCase() + input.slice(1);

    if (editId) {
      setEditName(input);
    } else {
      setPlaceName(input);
    }

    setErrors((prev) => ({ ...prev, place: '' }));
  };

  const handleDistrictChange = (e) => {
    if (editId) {
      setEditDist(e.target.value);
    } else {
      setDistrictId(e.target.value);
    }

    setErrors((prev) => ({ ...prev, district: '' }));
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Admin</span>
          <h2 className={style.title}>Place Management</h2>
          <p className={style.subtitle}>
            Add, edit, and manage places under each district from the admin dashboard.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>
            {editId ? 'Edit Place' : 'Add New Place'}
          </h3>

          <div className={style.formGrid}>
            <div className={style.field}>
              <label>Select District</label>
              <select
                className={`${style.input} ${errors.district ? style.inputError : ''}`}
                value={editId ? editDist : districtId}
                onChange={handleDistrictChange}
              >
                <option value="">Select District</option>
                {districts.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.districtName}
                  </option>
                ))}
              </select>
              {errors.district && <span className={style.error}>{errors.district}</span>}
            </div>

            <div className={style.field}>
              <label>Place Name</label>
              <input
                type="text"
                className={`${style.input} ${errors.place ? style.inputError : ''}`}
                placeholder={editId ? 'Edit place name' : 'Enter place name'}
                value={editId ? editName : placeName}
                onChange={handleNameChange}
              />
              {errors.place && <span className={style.error}>{errors.place}</span>}
            </div>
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

        <div className={style.tableCard}>
          <div className={style.tableHeader}>
            <h3 className={style.sectionTitle}>Place List</h3>
            <span className={style.countBadge}>{places.length} Places</span>
          </div>

          <div className={style.tableWrapper}>
            <table className={style.placeTable}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Place Name</th>
                  <th>District</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {places.length > 0 ? (
                  places.map((p, index) => (
                    <tr key={p._id}>
                      <td>{index + 1}</td>
                      <td className={style.placeName}>{p.placeName}</td>
                      <td>{p.districtId?.districtName || 'No District'}</td>
                      <td>
                        <div className={style.tableActions}>
                          <button
                            className={style.editBtn}
                            onClick={() => startEdit(p)}
                          >
                            Edit
                          </button>
                          <button
                            className={style.deleteBtn}
                            onClick={() => handleDel(p._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className={style.emptyState}>
                      No places found.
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

export default Place;