import React, { useEffect, useState } from 'react';
import axios from 'axios';
import style from './StationRegistration.module.css';

const StationRegistration = () => {
  const [districts, setDistricts] = useState([]);
  const [places, setPlaces] = useState([]);

  const [districtId, setDistrictId] = useState('');
  const [placeId, setPlaceId] = useState('');

  const [stationName, setStationName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [owner, setOwner] = useState('');
  const [ownerContact, setOwnerContact] = useState('');

  const [proof, setProof] = useState(null);
  const [photo, setPhoto] = useState(null);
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

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude.toString());
        setLongitude(position.coords.longitude.toString());
        setErrors((prev) => ({
          ...prev,
          latitude: '',
          longitude: '',
        }));
      },
      (error) => {
        console.log(error);
        alert('Unable to fetch location. Please allow location access.');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const handleSubmit = async () => {
    let newErrors = {};

    if (!stationName.trim()) {
      newErrors.stationName = 'Enter station name';
    } else if (!/^[A-Z]/.test(stationName)) {
      newErrors.stationName = 'Station name must start with capital letter';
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

    if (!latitude.trim()) {
      newErrors.latitude = 'Location not detected';
    }

    if (!longitude.trim()) {
      newErrors.longitude = 'Location not detected';
    }

    if (!districtId) {
      newErrors.district = 'Select district';
    }

    if (!placeId) {
      newErrors.place = 'Select place';
    }

    if (!owner.trim()) {
      newErrors.owner = 'Enter owner name';
    }

    if (!ownerContact.trim()) {
      newErrors.ownerContact = 'Enter owner contact';
    } else if (!/^[0-9]{10}$/.test(ownerContact)) {
      newErrors.ownerContact = 'Owner contact must be 10 digits';
    }

    if (!photo) {
      newErrors.photo = 'Upload station photo';
    }

    if (!proof) {
      newErrors.proof = 'Upload proof';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const fd = new FormData();
    fd.append('placeId', placeId);
    fd.append('stationName', stationName);
    fd.append('contact', contact);
    fd.append('email', email);
    fd.append('password', password);
    fd.append('address', address);
    fd.append('latitude', latitude);
    fd.append('longitude', longitude);
    fd.append('owner', owner);
    fd.append('ownerContact', ownerContact);

    if (proof) fd.append('proof', proof);
    if (photo) fd.append('photo', photo);

    try {
      await axios.post('http://localhost:5000/stationregistration', fd);
      alert('Station Registered Successfully');

      setDistrictId('');
      setPlaceId('');
      setPlaces([]);
      setStationName('');
      setContact('');
      setEmail('');
      setPassword('');
      setAddress('');
      setOwner('');
      setOwnerContact('');
      setPhoto(null);
      setProof(null);
      setErrors({});

      getLocation();
    } catch (err) {
      console.error(err);
      alert('Registration failed');
    }
  };

  useEffect(() => {
    fetchDistricts();
    getLocation();
  }, []);

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Plug-On Partner Portal</span>
          <h2 className={style.title}>Charging Station Registration</h2>
          <p className={style.subtitle}>
            Register your EV charging station and join the Plug-On network.
          </p>
        </div>

        <div className={style.formCard}>
          <div className={style.section}>
            <h3 className={style.sectionTitle}>Station Information</h3>

            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>Station Name</label>
                <input
                  className={`${style.input} ${errors.stationName ? style.inputError : ''}`}
                  placeholder="Enter station name"
                  value={stationName}
                  onChange={(e) => {
                    setStationName(e.target.value);
                    setErrors({ ...errors, stationName: '' });
                  }}
                />
                {errors.stationName && <span className={style.error}>{errors.stationName}</span>}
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
                placeholder="Enter station address"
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

            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>Latitude</label>
                <input
                  className={`${style.input} ${errors.latitude ? style.inputError : ''}`}
                  placeholder="Latitude"
                  value={latitude}
                  readOnly
                />
                {errors.latitude && <span className={style.error}>{errors.latitude}</span>}
              </div>

              <div className={style.field}>
                <label>Longitude</label>
                <input
                  className={`${style.input} ${errors.longitude ? style.inputError : ''}`}
                  placeholder="Longitude"
                  value={longitude}
                  readOnly
                />
                {errors.longitude && <span className={style.error}>{errors.longitude}</span>}
              </div>
            </div>

            <div className={style.buttonRow}>
              <button type="button" className={style.secondaryBtn} onClick={getLocation}>
                Get Current Location
              </button>
            </div>
          </div>

          <div className={style.section}>
            <h3 className={style.sectionTitle}>Owner Details</h3>

            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>Owner Name</label>
                <input
                  className={`${style.input} ${errors.owner ? style.inputError : ''}`}
                  placeholder="Enter owner name"
                  value={owner}
                  onChange={(e) => {
                    setOwner(e.target.value);
                    setErrors({ ...errors, owner: '' });
                  }}
                />
                {errors.owner && <span className={style.error}>{errors.owner}</span>}
              </div>

              <div className={style.field}>
                <label>Owner Contact</label>
                <input
                  className={`${style.input} ${errors.ownerContact ? style.inputError : ''}`}
                  placeholder="Enter owner contact"
                  value={ownerContact}
                  onChange={(e) => {
                    setOwnerContact(e.target.value);
                    setErrors({ ...errors, ownerContact: '' });
                  }}
                />
                {errors.ownerContact && <span className={style.error}>{errors.ownerContact}</span>}
              </div>
            </div>
          </div>

          <div className={style.section}>
            <h3 className={style.sectionTitle}>Upload Documents</h3>

            <div className={style.gridTwo}>
              <div className={style.field}>
                <label>Station Photo</label>
                <input
                  type="file"
                  className={`${style.fileInput} ${errors.photo ? style.inputError : ''}`}
                  onChange={(e) => {
                    setPhoto(e.target.files[0]);
                    setErrors({ ...errors, photo: '' });
                  }}
                />
                {errors.photo && <span className={style.error}>{errors.photo}</span>}
              </div>

              <div className={style.field}>
                <label>Proof Document</label>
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
          </div>

          <div className={style.submitArea}>
            <button type="button" className={style.primaryBtn} onClick={handleSubmit}>
              Register Station
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationRegistration;