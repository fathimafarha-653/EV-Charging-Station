import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import style from './ViewChargingstation.module.css';

const ViewChargingStation = () => {
  const [station, setStation] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [places, setPlaces] = useState([]);

  const [name, setName] = useState('');
  const [radius, setRadius] = useState('2');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  const [districtId, setDistrictId] = useState('');
  const [placeId, setPlaceId] = useState('');

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadChargingstation();
    getUserLocation();
    fetchDistricts();
  }, []);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude.toString());
          setLongitude(position.coords.longitude.toString());
        },
        (error) => {
          console.log('Location error:', error);
          alert('Unable to fetch location');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser');
    }
  };

  const fetchDistricts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/district');
      setDistricts(res.data.districtData || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchPlaces = async (dId) => {
    try {
      setDistrictId(dId);
      setPlaceId('');

      if (!dId) {
        setPlaces([]);
        return;
      }

      const res = await axios.get(`http://localhost:5000/placeByDistrict/${dId}`);
      setPlaces(res.data.placeData || []);
    } catch (err) {
      console.log(err);
    }
  };

  const loadChargingstation = () => {
    setLoading(true);
    axios
      .get('http://localhost:5000/chargingstation')
      .then((res) => {
        setStation(res.data.chargingstationData || []);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleRadiusSearch = () => {
    if (!latitude || !longitude || !radius) {
      alert('Location and radius are required');
      return;
    }

    setLoading(true);

    axios
      .post('http://localhost:5000/chargingstation/search-radius', {
        latitude,
        longitude,
        radius,
        name,
      })
      .then((res) => {
        setStation(res.data.chargingstationData || []);
      })
      .catch((err) => {
        console.log(err);
        alert('Radius search failed');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handlePlaceSearch = () => {
    if (!districtId) {
      alert('Select district');
      return;
    }

    setLoading(true);

    axios
      .post('http://localhost:5000/chargingstation/search-place', {
        districtId,
        placeId,
        name,
      })
      .then((res) => {
        setStation(res.data.chargingstationData || []);
      })
      .catch((err) => {
        console.log(err);
        alert('District / Place search failed');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleReset = () => {
    setName('');
    setRadius('2');
    setDistrictId('');
    setPlaceId('');
    setPlaces([]);
    loadChargingstation();
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Charging Network</span>
          <h2 className={style.title}>View Charging Stations</h2>
          <p className={style.subtitle}>
            Search EV charging stations by radius, district, place, or station name.
          </p>
        </div>

        <div className={style.searchCard}>
          <div className={style.fieldFull}>
            <label>Station Name</label>
            <input
              type="text"
              className={style.input}
              placeholder="Search by station name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className={style.searchGrid}>
            <div className={style.searchBox}>
              <h3 className={style.boxTitle}>Search by Radius</h3>

              <div className={style.field}>
                <label>Radius</label>
                <select
                  className={style.input}
                  value={radius}
                  onChange={(e) => setRadius(e.target.value)}
                >
                  <option value="2">2 KM</option>
                  <option value="4">4 KM</option>
                  <option value="10">10 KM</option>
                </select>
              </div>

              <div className={style.locationInfo}>
                <div className={style.locationBox}>
                  <span className={style.locationLabel}>Latitude</span>
                  <span className={style.locationValue}>{latitude || 'Not detected'}</span>
                </div>

                <div className={style.locationBox}>
                  <span className={style.locationLabel}>Longitude</span>
                  <span className={style.locationValue}>{longitude || 'Not detected'}</span>
                </div>
              </div>

              <div className={style.buttonRow}>
                <button className={style.secondaryBtn} onClick={getUserLocation}>
                  Get Location
                </button>
                <button className={style.primaryBtn} onClick={handleRadiusSearch}>
                  Search Radius
                </button>
              </div>
            </div>

            <div className={style.searchBox}>
              <h3 className={style.boxTitle}>Search by District and Place</h3>

              <div className={style.field}>
                <label>District</label>
                <select
                  className={style.input}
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
              </div>

              <div className={style.field}>
                <label>Place</label>
                <select
                  className={style.input}
                  value={placeId}
                  onChange={(e) => setPlaceId(e.target.value)}
                  disabled={!districtId}
                >
                  <option value="">Select Place</option>
                  {places.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.placeName}
                    </option>
                  ))}
                </select>
              </div>

              <div className={style.buttonRow}>
                <button className={style.primaryBtn} onClick={handlePlaceSearch}>
                  Search Place
                </button>
                <button className={style.secondaryBtn} onClick={handleReset}>
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className={style.loadingCard}>Loading charging stations...</div>
        ) : station.length === 0 ? (
          <div className={style.emptyCard}>
            <div className={style.emptyIcon}>🔋</div>
            <h3>No charging stations found</h3>
            <p>Try changing your search filters and search again.</p>
          </div>
        ) : (
          <div className={style.grid}>
            {station.map((d) => (
              <div key={d._id} className={style.card}>
                <div className={style.imageWrap}>
                  {d.chargingstationPhoto ? (
                    <img
                      src={`http://localhost:5000${d.chargingstationPhoto}`}
                      alt={d.chargingstationName}
                      className={style.image}
                    />
                  ) : (
                    <div className={style.noImage}>No Image</div>
                  )}
                </div>

                <div className={style.cardBody}>
                  <div className={style.topRow}>
                    <div>
                      <h3 className={style.stationName}>{d.chargingstationName}</h3>
                      <p className={style.stationEmail}>{d.chargingstationEmail}</p>
                    </div>

                    {d.distance && (
                      <span className={style.distanceBadge}>{d.distance} KM</span>
                    )}
                  </div>

                  <div className={style.infoGrid}>
                    <div className={style.infoBox}>
                      <span className={style.infoLabel}>Address</span>
                      <span className={style.infoValue}>{d.chargingstationAddress || 'N/A'}</span>
                    </div>

                    <div className={style.infoBox}>
                      <span className={style.infoLabel}>District</span>
                      <span className={style.infoValue}>
                        {d.placeId?.districtId?.districtName || 'N/A'}
                      </span>
                    </div>

                    <div className={style.infoBox}>
                      <span className={style.infoLabel}>Place</span>
                      <span className={style.infoValue}>{d.placeId?.placeName || 'N/A'}</span>
                    </div>

                    <div className={style.infoBox}>
                      <span className={style.infoLabel}>Latitude</span>
                      <span className={style.infoValue}>
                        {d.chargingstationLatitude || 'N/A'}
                      </span>
                    </div>

                    <div className={style.infoBox}>
                      <span className={style.infoLabel}>Longitude</span>
                      <span className={style.infoValue}>
                        {d.chargingstationLongitude || 'N/A'}
                      </span>
                    </div>
                  </div>

                  <Link to={`/user/viewslot/${d._id}`} className={style.viewBtn}>
                    View Slots
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewChargingStation;