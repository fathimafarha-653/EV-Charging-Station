import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import style from './Parts.module.css';

const Parts = () => {
    const [parts, setParts] = useState([]);
    const [name, setName] = useState('');
    const [details, setDetails] = useState('');
    const [photo, setPhoto] = useState(null);
    const [price, setPrice] = useState('');
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const handleSubmit = async () => {
        let newErrors = {};

        if (!name.trim()) newErrors.name = 'Enter part name';
        if (!details.trim()) newErrors.details = 'Enter part details';
        if (!price.trim()) {
            newErrors.price = 'Enter price';
        } else if (isNaN(price) || Number(price) <= 0) {
            newErrors.price = 'Enter valid price';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        const fd = new FormData();
        fd.append('name', name);
        fd.append('details', details);
        fd.append('price', price);
        fd.append('shopId', sessionStorage.getItem('sid'));

        if (photo) fd.append('photo', photo);

        try {
            await axios.post('http://localhost:5000/parts', fd, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            alert('Parts Added Successfully');

            setName('');
            setDetails('');
            setPhoto(null);
            setPrice('');
            setErrors({});

            loadParts();
        } catch (err) {
            console.error(err);
            alert('Failed to add part');
        }
    };

    const handleDelete = async (id) => {
        try {
            const shopId = sessionStorage.getItem('sid');
            await axios.delete(`http://localhost:5000/parts/${id}/${shopId}`);
            alert('Deleted successfully');
            loadParts();
        } catch (err) {
            console.error(err.response?.data || err.message);
        }
    };

    const loadParts = async () => {
        try {
            const shopId = sessionStorage.getItem('sid');
            const res = await axios.get(`http://localhost:5000/parts/${shopId}`);
            setParts(res.data.partsData || []);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        loadParts();
    }, []);

    return (
        <div className={style.page}>
            <div className={style.wrapper}>
                <div className={style.header}>
                    <span className={style.badge}>VolPlug-OntDrive Shop Panel</span>
                    <h2 className={style.title}>Parts Management</h2>
                    <p className={style.subtitle}>
                        Add new spare parts, manage inventory items, and update stock for your shop.
                    </p>
                </div>

                <div className={style.formCard}>
                    <h3 className={style.sectionTitle}>Add New Part</h3>

                    <div className={style.gridTwo}>
                        <div className={style.field}>
                            <label>Part Name</label>
                            <input
                                className={`${style.input} ${errors.name ? style.inputError : ''}`}
                                placeholder="Enter part name"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                    setErrors({ ...errors, name: '' });
                                }}
                            />
                            {errors.name && <span className={style.error}>{errors.name}</span>}
                        </div>

                        <div className={style.field}>
                            <label>Price</label>
                            <input
                                className={`${style.input} ${errors.price ? style.inputError : ''}`}
                                placeholder="Enter price"
                                value={price}
                                onChange={(e) => {
                                    setPrice(e.target.value);
                                    setErrors({ ...errors, price: '' });
                                }}
                            />
                            {errors.price && <span className={style.error}>{errors.price}</span>}
                        </div>
                    </div>

                    <div className={style.field}>
                        <label>Details</label>
                        <textarea
                            className={`${style.textarea} ${errors.details ? style.inputError : ''}`}
                            placeholder="Enter part details"
                            value={details}
                            onChange={(e) => {
                                setDetails(e.target.value);
                                setErrors({ ...errors, details: '' });
                            }}
                        />
                        {errors.details && <span className={style.error}>{errors.details}</span>}
                    </div>

                    <div className={style.field}>
                        <label>Photo</label>
                        <input
                            type="file"
                            className={style.fileInput}
                            onChange={(e) => setPhoto(e.target.files[0])}
                        />
                    </div>

                    <div className={style.submitArea}>
                        <button className={style.primaryBtn} onClick={handleSubmit}>
                            Add Part
                        </button>
                    </div>
                </div>

                <div className={style.tableCard}>
                    <div className={style.tableHeader}>
                        <h3 className={style.sectionTitle}>My Parts List</h3>
                        <span className={style.countBadge}>{parts.length} Items</span>
                    </div>

                    <div className={style.tableWrapper}>
                        <table className={style.partsTable}>
                            <thead>
                                <tr>
                                    <th>Sl No</th>
                                    <th>Part Name</th>
                                    <th>Details</th>
                                    <th>Photo</th>
                                    <th>Price</th>
                                    <th>Delete</th>
                                    <th>Stock</th>
                                </tr>
                            </thead>

                            <tbody>
                                {parts.length > 0 ? (
                                    parts.map((d, index) => (
                                        <tr key={d._id}>
                                            <td>{index + 1}</td>
                                            <td className={style.partName}>{d.partsName}</td>
                                            <td className={style.detailsCell}>{d.partsDetails}</td>
                                            <td>
                                                {d.partsPhoto ? (
                                                    <img
                                                        src={`http://localhost:5000${d.partsPhoto}`}
                                                        alt="part"
                                                        className={style.partImage}
                                                    />
                                                ) : (
                                                    <span className={style.noImage}>No Image</span>
                                                )}
                                            </td>
                                            <td className={style.price}>₹{d.partsPrice}</td>
                                            <td>
                                                <button
                                                    className={style.deleteBtn}
                                                    onClick={() => handleDelete(d._id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                            <td>
                                                <button
                                                    className={style.stockBtn}
                                                    onClick={() => navigate(`/partsshop/addstock/${d._id}`)}
                                                >
                                                    Add Stock
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className={style.emptyState}>
                                            No parts added yet.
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

export default Parts;