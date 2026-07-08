import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ViewSlot = () => {
    const { id } = useParams();
    const [slots, setSlots] = useState([]);
    const [bookingData, setBookingData] = useState({});
    const [bookedTimes, setBookedTimes] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        loadSlots();
    }, [id]);

    const loadSlots = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/addslot/${id}`);
            setSlots(res.data.data || []);
        } catch (err) {
            console.log(err);
        }
    };

    const getToday = () => {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const dd = String(today.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
    };

    const hasOverlap = (slotId, start, end) => {
        const bookings = bookedTimes[slotId] || [];

        for (let b of bookings) {
            if (start < b.endTime && end > b.startTime) {
                return true;
            }
        }

        return false;
    };

    const handleChange = async (slotId, field, value) => {
        const updated = {
            ...bookingData,
            [slotId]: {
                ...bookingData[slotId],
                [field]: value
            }
        };

        if (field === "bookingDate") {
            updated[slotId].startTime = "";
            updated[slotId].endTime = "";

            try {
                const res = await axios.get(`http://localhost:5000/slotbookings/${slotId}/${value}`);

                setBookedTimes((prev) => ({
                    ...prev,
                    [slotId]: res.data.data || []
                }));
            } catch (err) {
                console.log(err);
            }
        }

        setBookingData(updated);
    };

    const bookSlot = async (slotId, amount) => {
        const data = bookingData[slotId];

        if (!data?.bookingDate || !data?.startTime || !data?.endTime) {
            alert("Select date and time");
            return;
        }

        if (data.startTime >= data.endTime) {
            alert("End time must be greater than start time");
            return;
        }

        if (hasOverlap(slotId, data.startTime, data.endTime)) {
            alert("Selected time overlaps with already booked time");
            return;
        }

        try {
            const res = await axios.post("http://localhost:5000/bookslot", {
                bookingDate: data.bookingDate,
                startTime: data.startTime,
                endTime: data.endTime,
                amount,
                userId: sessionStorage.getItem("uid"),
                slotId,
                chargingstationId: id
            });

            alert("Booked successfully. Continue to payment.");
            navigate(`/user/payment/${res.data.booking._id}`);
        } catch (err) {
            console.log(err);
            alert(err.response?.data?.msg || "Booking failed");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Slots</h2>

            {slots.map((s) => {
                const current = bookingData[s.slotId] || {};
                const overlap =
                    current.startTime &&
                    current.endTime &&
                    hasOverlap(s.slotId, current.startTime, current.endTime);

                return (
                    <div
                        key={s.slotId}
                        style={{
                            border: "1px solid #ccc",
                            padding: "15px",
                            marginBottom: "20px"
                        }}
                    >
                        <p><b>Charge Type:</b> {s.chargertypeName}</p>
                        <p><b>Details:</b> {s.slotDetails}</p>
                        <p><b>Amount:</b> ₹{s.slotAmount}</p>

                        <input
                            type="date"
                            min={getToday()}
                            value={current.bookingDate || ""}
                            onChange={(e) =>
                                handleChange(s.slotId, "bookingDate", e.target.value)
                            }
                        />

                        <input
                            type="time"
                            value={current.startTime || ""}
                            onChange={(e) =>
                                handleChange(s.slotId, "startTime", e.target.value)
                            }
                            style={{ marginLeft: "10px" }}
                        />

                        <input
                            type="time"
                            value={current.endTime || ""}
                            onChange={(e) =>
                                handleChange(s.slotId, "endTime", e.target.value)
                            }
                            style={{ marginLeft: "10px" }}
                        />

                        <button
                            onClick={() => bookSlot(s.slotId, s.slotAmount)}
                            disabled={!current.bookingDate || !current.startTime || !current.endTime || overlap}
                            style={{ marginLeft: "10px" }}
                        >
                            Book
                        </button>

                        {current.startTime && current.endTime && current.startTime >= current.endTime && (
                            <p style={{ color: "red" }}>End time must be greater than start time</p>
                        )}

                        {overlap && (
                            <p style={{ color: "red" }}>
                                Selected time overlaps with already booked slot
                            </p>
                        )}

                        {(bookedTimes[s.slotId] || []).length > 0 && (
                            <div style={{ marginTop: "10px" }}>
                                <b>Already Booked Times:</b>
                                {(bookedTimes[s.slotId] || []).map((b) => (
                                    <div key={b._id}>
                                        {b.startTime} - {b.endTime}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default ViewSlot;