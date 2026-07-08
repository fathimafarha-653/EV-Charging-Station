import React, { useEffect, useState } from 'react';
import axios from 'axios';
import style from './Category.module.css';

const Category = () => {
  const [value, setValue] = useState('');
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [error, setError] = useState('');

  const loadCategory = async () => {
    try {
      const res = await axios.get('http://localhost:5000/category');
      setCategories(res.data.categoryData || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    const currentValue = editId ? editName : value;

    if (!currentValue.trim()) {
      setError('Enter category name');
      return;
    }

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/category/${editId}`, {
          categoryName: editName,
        });
        cancelEdit();
      } else {
        const res = await axios.post('http://localhost:5000/category', {
          name: value,
        });
        alert(res.data.msg);
        setValue('');
      }

      setError('');
      loadCategory();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this category?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/category/${id}`);
      loadCategory();
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (item) => {
    setEditId(item._id);
    setEditName(item.categoryName);
    setError('');
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName('');
    setError('');
  };

  useEffect(() => {
    loadCategory();
  }, []);

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Admin</span>
          <h2 className={style.title}>Category Management</h2>
          <p className={style.subtitle}>
            Add, edit, and manage spare parts categories from the admin panel.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>
            {editId ? 'Edit Category' : 'Add New Category'}
          </h3>

          <div className={style.formRow}>
            <div className={style.field}>
              <label>Category Name</label>
              <input
                type="text"
                className={`${style.input} ${error ? style.inputError : ''}`}
                placeholder={editId ? 'Edit category name' : 'Enter category name'}
                value={editId ? editName : value}
                onChange={(e) => {
                  if (editId) {
                    setEditName(e.target.value);
                  } else {
                    setValue(e.target.value);
                  }
                  setError('');
                }}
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
            <h3 className={style.sectionTitle}>Category List</h3>
            <span className={style.countBadge}>{categories.length} Categories</span>
          </div>

          <div className={style.tableWrapper}>
            <table className={style.categoryTable}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Category Name</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.length > 0 ? (
                  categories.map((d, index) => (
                    <tr key={d._id}>
                      <td>{index + 1}</td>
                      <td className={style.categoryName}>{d.categoryName}</td>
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
                      No categories found.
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

export default Category;