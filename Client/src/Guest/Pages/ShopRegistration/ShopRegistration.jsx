import axios from 'axios';
import React, { useEffect, useState } from 'react';
import style from './ShopRegistration.module.css';

const ShopRegistration = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [proof, setProof] = useState(null);

  const [districts, setDistricts] = useState([]);
  const [places, setPlaces] = useState([]);
  const [districtId, setDistrictId] = useState('');
  const [placeId, setPlaceId] = useState('');

  const [errors, setErrors] = useState({});

  const fetchDistricts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/district');
      setDistricts(res.data.districtData || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPlaces = async (dId) => {
    try {
      setDistrictId(dId);
      setPlaceId('');
      const res = await axios.get(`http://localhost:5000/placeByDistrict/${dId}`);
      setPlaces(res.data.placeData || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async () => {
    let newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Enter shop name';
    }

    if (!email.trim()) {
      newErrors.email = 'Enter email';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Enter valid email';
    }

    if (!password.trim()) {
      newErrors.password = 'Enter password';
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(password)) {
      newErrors.password = 'Password must contain capital, small letter and number';
    }

    if (!contact.trim()) {
      newErrors.contact = 'Enter contact number';
    } else if (!/^[0-9]{10}$/.test(contact)) {
      newErrors.contact = 'Contact must be 10 digits';
    }

    if (!address.trim()) {
      newErrors.address = 'Enter address';
    }

    if (!districtId) {
      newErrors.district = 'Select district';
    }

    if (!placeId) {
      newErrors.place = 'Select place';
    }

    if (!proof) {
      newErrors.proof = 'Upload shop proof';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const fd = new FormData();
    fd.append('placeId', placeId);
    fd.append('name', name);
    fd.append('contact', contact);
    fd.append('email', email);
    fd.append('password', password);
    fd.append('address', address);

    if (proof) fd.append('proof', proof);

    try {
      await axios.post('http://localhost:5000/shopregistration', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      alert('Shop Registered Successfully');

      setName('');
      setEmail('');
      setPassword('');
      setContact('');
      setAddress('');
      setProof(null);
      setDistrictId('');
      setPlaceId('');
      setPlaces([]);
      setErrors({});
    } catch (err) {
      console.error(err);
      alert('Registration failed');
    }
  };

  useEffect(() => {
    fetchDistricts();
  }, []);

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Partner Portal</span>
          <h2 className={style.title}>Spare Parts Shop Registration</h2>
          <p className={style.subtitle}>
            Register your EV spare parts shop and reach customers through Plug-On.
          </p>
        </div>

        <div className={style.formCard}>
          <div className={style.section}>
            <h3 className={style.sectionTitle}>Shop Information</h3>

            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>Shop Name</label>
                <input
                  className={`${style.input} ${errors.name ? style.inputError : ''}`}
                  placeholder="Enter shop name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors({ ...errors, name: '' });
                  }}
                />
                {errors.name && <span className={style.error}>{errors.name}</span>}
              </div>

              <div className={style.field}>
                <label>Contact Number</label>
                <input
                  className={`${style.input} ${errors.contact ? style.inputError : ''}`}
                  placeholder="Enter contact number"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    setErrors({ ...errors, contact: '' });
                  }}
                />
                {errors.contact && <span className={style.error}>{errors.contact}</span>}
              </div>
            </div>

            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>Email Address</label>
                <input
                  className={`${style.input} ${errors.email ? style.inputError : ''}`}
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors({ ...errors, email: '' });
                  }}
                />
                {errors.email && <span className={style.error}>{errors.email}</span>}
              </div>

              <div className={style.field}>
                <label>Password</label>
                <input
                  type="password"
                  className={`${style.input} ${errors.password ? style.inputError : ''}`}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors({ ...errors, password: '' });
                  }}
                />
                {errors.password && <span className={style.error}>{errors.password}</span>}
              </div>
            </div>

            <div className={style.field}>
              <label>Address</label>
              <textarea
                className={`${style.textarea} ${errors.address ? style.inputError : ''}`}
                placeholder="Enter shop address"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setErrors({ ...errors, address: '' });
                }}
              />
              {errors.address && <span className={style.error}>{errors.address}</span>}
            </div>
          </div>

          <div className={style.section}>
            <h3 className={style.sectionTitle}>Location Details</h3>

            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>District</label>
                <select
                  className={`${style.input} ${errors.district ? style.inputError : ''}`}
                  value={districtId}
                  onChange={(e) => fetchPlaces(e.target.value)}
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
                <label>Place</label>
                <select
                  className={`${style.input} ${errors.place ? style.inputError : ''}`}
                  value={placeId}
                  onChange={(e) => {
                    setPlaceId(e.target.value);
                    setErrors({ ...errors, place: '' });
                  }}
                  disabled={!districtId}
                >
                  <option value="">Select Place</option>
                  {places.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.placeName}
                    </option>
                  ))}
                </select>
                {errors.place && <span className={style.error}>{errors.place}</span>}
              </div>
            </div>
          </div>

          <div className={style.section}>
            <h3 className={style.sectionTitle}>Verification Document</h3>

            <div className={style.field}>
              <label>Shop Proof</label>
              <input
                type="file"
                className={`${style.fileInput} ${errors.proof ? style.inputError : ''}`}
                onChange={(e) => {
                  setProof(e.target.files[0]);
                  setErrors({ ...errors, proof: '' });
                }}
              />
              {errors.proof && <span className={style.error}>{errors.proof}</span>}
            </div>
          </div>

          <div className={style.submitArea}>
            <button type="button" className={style.primaryBtn} onClick={handleSubmit}>
              Register Shop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopRegistration;