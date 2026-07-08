import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import style from './ViewShop.module.css';

const ViewShop = () => {
  const [shops, setShops] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [places, setPlaces] = useState([]);

  const [name, setName] = useState('');
  const [districtId, setDistrictId] = useState('');
  const [placeId, setPlaceId] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    loadShop();
    loadDistricts();
  }, []);

  const loadShop = async () => {
    try {
      const res = await axios.get('http://localhost:5000/partsshop');
      setShops(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const loadDistricts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/district');
      setDistricts(res.data.districtData || []);
    } catch (err) {
      console.error(err);
    }
  };

  const loadPlaces = async (dId) => {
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
      console.error(err);
    }
  };

  const handleSearch = async () => {
    try {
      const res = await axios.post('http://localhost:5000/partsshop/search', {
        name,
        districtId,
        placeId,
      });

      setShops(res.data.data || []);
    } catch (err) {
      console.error(err);
      alert('Search failed');
    }
  };

  const handleReset = () => {
    setName('');
    setDistrictId('');
    setPlaceId('');
    setPlaces([]);
    loadShop();
  };

  return (
    <div className={style.page}>
      <div className={style.wrapper}>
        <div className={style.header}>
          <span className={style.badge}>Spare Parts Directory</span>
          <h2 className={style.title}>Search Shops</h2>
          <p className={style.subtitle}>
            Find trusted EV spare parts shops by name, district, and place.
          </p>
        </div>

        <div className={style.filterCard}>
          <div className={style.filterGrid}>
            <div className={style.field}>
              <label>Shop Name</label>
              <input
                type="text"
                className={style.input}
                placeholder="Search by shop name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className={style.field}>
              <label>District</label>
              <select
                className={style.input}
                value={districtId}
                onChange={(e) => loadPlaces(e.target.value)}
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
          </div>

          <div className={style.buttonRow}>
            <button className={style.primaryBtn} onClick={handleSearch}>
              Search
            </button>
            <button className={style.secondaryBtn} onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>

        {shops.length === 0 ? (
          <div className={style.emptyCard}>
            <div className={style.emptyIcon}>🏪</div>
            <h3>No shops found</h3>
            <p>Try changing your filters and search again.</p>
          </div>
        ) : (
          <div className={style.grid}>
            {shops.map((shop) => (
              <div key={shop.shopId} className={style.card}>
                <div className={style.imageWrap}>
                  {shop.shopProof ? (
                    <img
                      src={`http://localhost:5000${shop.shopProof}`}
                      alt={shop.shopName}
                      className={style.image}
                    />
                  ) : (
                    <div className={style.noImage}>No Image</div>
                  )}
                </div>

                <div className={style.cardBody}>
                  <h3 className={style.shopName}>{shop.shopName}</h3>
                  <p className={style.shopEmail}>{shop.shopEmail}</p>

                  <div className={style.infoGrid}>
                    <div className={style.infoBox}>
                      <span className={style.infoLabel}>District</span>
                      <span className={style.infoValue}>{shop.districtName || 'N/A'}</span>
                    </div>

                    <div className={style.infoBox}>
                      <span className={style.infoLabel}>Place</span>
                      <span className={style.infoValue}>{shop.placeName || 'N/A'}</span>
                    </div>
                  </div>

                  <button
                    className={style.viewBtn}
                    onClick={() => navigate(`/user/viewparts/${shop.shopId}`)}
                  >
                    View Parts
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewShop;