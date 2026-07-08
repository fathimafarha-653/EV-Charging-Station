import axios from 'axios';
import React, { useEffect, useState } from 'react';
import style from './Complaint.module.css';

const Complaint = () => {
  const uid = sessionStorage.getItem('uid');

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [complaints, setComplaints] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const [errors, setErrors] = useState({});

  const loadComplaint = () => {
    axios
      .get(`http://localhost:5000/complaint/user/${uid}`)
      .then((res) => {
        setComplaints(res.data.data || []);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    if (uid) {
      loadComplaint();
    }
  }, [uid]);

  const validate = (currentTitle, currentContent) => {
    let newErrors = {};

    if (!currentTitle.trim()) {
      newErrors.title = 'Enter complaint title';
    }

    if (!currentContent.trim()) {
      newErrors.content = 'Enter complaint content';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate(title, content)) return;

    try {
      await axios.post('http://localhost:5000/complaint', {
        complaintTitle: title,
        complaintContent: content,
        userId: uid,
      });

      alert('Complaint added successfully');
      setTitle('');
      setContent('');
      setErrors({});
      loadComplaint();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Failed to add complaint');
    }
  };

  const handleUpdate = async () => {
    if (!validate(editTitle, editContent)) return;

    try {
      await axios.put(`http://localhost:5000/complaint/${editId}`, {
        complaintTitle: editTitle,
        complaintContent: editContent,
      });

      alert('Complaint updated successfully');
      cancelEdit();
      loadComplaint();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Failed to update complaint');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/complaint/${id}`);
      alert('Complaint deleted successfully');
      loadComplaint();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Failed to delete complaint');
    }
  };

  const startEdit = (item) => {
    setEditId(item._id);
    setEditTitle(item.complaintTitle);
    setEditContent(item.complaintContent);
    setErrors({});
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditTitle('');
    setEditContent('');
    setErrors({});
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Support Center</span>
          <h2 className={style.title}>Complaint Management</h2>
          <p className={style.subtitle}>
            Submit your complaint, track admin reply, and update it if needed.
          </p>
        </div>

        <div className={style.formCard}>
          <h3 className={style.sectionTitle}>
            {editId ? 'Edit Complaint' : 'Add Complaint'}
          </h3>

          <div className={style.field}>
            <label>Complaint Title</label>
            <input
              className={`${style.input} ${errors.title ? style.inputError : ''}`}
              placeholder={editId ? 'Edit complaint title' : 'Enter complaint title'}
              value={editId ? editTitle : title}
              onChange={(e) => {
                if (editId) {
                  setEditTitle(e.target.value);
                } else {
                  setTitle(e.target.value);
                }
                setErrors({ ...errors, title: '' });
              }}
            />
            {errors.title && <span className={style.error}>{errors.title}</span>}
          </div>

          <div className={style.field}>
            <label>Complaint Content</label>
            <textarea
              className={`${style.textarea} ${errors.content ? style.inputError : ''}`}
              placeholder={editId ? 'Edit complaint content' : 'Enter complaint content'}
              value={editId ? editContent : content}
              onChange={(e) => {
                if (editId) {
                  setEditContent(e.target.value);
                } else {
                  setContent(e.target.value);
                }
                setErrors({ ...errors, content: '' });
              }}
            />
            {errors.content && <span className={style.error}>{errors.content}</span>}
          </div>

          <div className={style.buttonRow}>
            <button
              className={style.primaryBtn}
              onClick={editId ? handleUpdate : handleSubmit}
            >
              {editId ? 'Update Complaint' : 'Submit Complaint'}
            </button>

            {editId && (
              <button className={style.secondaryBtn} onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className={style.tableCard}>
          <h3 className={style.sectionTitle}>My Complaints</h3>

          <div className={style.tableWrap}>
            <table className={style.table}>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Title</th>
                  <th>Content</th>
                  <th>Reply</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {complaints.length > 0 ? (
                  complaints.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td>{item.complaintTitle}</td>
                      <td>{item.complaintContent}</td>
                      <td>{item.complaintReply ? item.complaintReply : 'Pending'}</td>
                      <td>
                        <div className={style.actionBtns}>
                          <button
                            className={style.editBtn}
                            onClick={() => startEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            className={style.deleteBtn}
                            onClick={() => handleDelete(item._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className={style.empty}>
                      No complaints found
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

export default Complaint;