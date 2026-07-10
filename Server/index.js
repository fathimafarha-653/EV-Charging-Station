// -------------------- Imports --------------------
const express = require("express");
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// -------------------- App Setup --------------------
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


// -------------------- Database Connection --------------------
console.log(process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI)
    // .connect("mongodb+srv://farha:farha@cluster0.ju54yl9.mongodb.net/db_mainproject")
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err.message);
        process.exit(1);
    });

app.get("/greetings", async (req, res) => {
    res.send({ "msg": "Hello World" })
})

// -------------------- File Upload Setup --------------------
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = "./public/uploads";
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage });


// -------------------- Schemas & Models --------------------
const adminSchema = new mongoose.Schema(
    {
        adminName: { type: String, required: true, trim: true },
        adminEmail: { type: String, required: true, trim: true },
        adminPassword: { type: String, required: true, trim: true }

    },
    { collection: "admins", timestamps: true }
);
const Admin = mongoose.model("Admin", adminSchema);



const districtSchema = new mongoose.Schema(
    {

        districtName: { type: String, required: true, trim: true }
    },
    { collection: "districts", timestamps: true }
);
const District = mongoose.model("District", districtSchema);


const placeSchema = new mongoose.Schema(
    {

        placeName: { type: String, required: true, trim: true },
        districtId: { type: mongoose.Schema.Types.ObjectId, required: true, trim: true, ref: "District" }
    },
    { collection: "place", timestamps: true }
);
const Place = mongoose.model("Place", placeSchema);


const userSchema = new mongoose.Schema(
    {
        userName: { type: String, required: true, trim: true },
        userEmail: { type: String, required: true, trim: true },
        userContact: { type: String, required: true, trim: true },
        userPassword: { type: String, required: true, trim: true },
        userAddress: { type: String, required: true, trim: true },
        userPhoto: { type: String, default: "" },
        placeId: { type: mongoose.Schema.Types.ObjectId, required: true, trim: true, ref: "Place" }
    },
    { collection: "users", timestamps: true }
);
const User = mongoose.model("User", userSchema);

// SHOP
const partsshopSchema = new mongoose.Schema(
    {
        shopName: { type: String, required: true, trim: true },
        shopEmail: { type: String, required: true, trim: true },
        shopContact: { type: String, required: true, trim: true },
        shopPassword: { type: String, required: true, trim: true },
        shopAddress: { type: String, required: true, trim: true },
        shopProof: { type: String, default: "" },
        placeId: { type: mongoose.Schema.Types.ObjectId, required: true, trim: true, ref: "Place" },

        shopStatus: {
            type: Number,
            enum: [0, 1, 2], // 0=pending, 1=accepted, 2=rejected
            default: 0
        }
    },
    { collection: "shop", timestamps: true }
);
const Shop = mongoose.model("Shop", partsshopSchema);



const chargertypeSchema = new mongoose.Schema(
    {

        chargertypeName: { type: String, required: true, trim: true }
    },
    { collection: "chargertype", timestamps: true }
);
const Chargertype = mongoose.model("Chargertype", chargertypeSchema);




const slotSchema = new mongoose.Schema({
    slotAmount: { type: String, required: true, trim: true },
    slotDetails: { type: String, required: true, trim: true },
    chargertypeId: { type: mongoose.Schema.Types.ObjectId, ref: "Chargertype", required: true },
    chargingstationId: { type: mongoose.Schema.Types.ObjectId, ref: "Chargingstation", required: true }
}, { collection: "slot", timestamps: true });
const Slot = mongoose.model("Slot", slotSchema);



const complaintSchema = new mongoose.Schema(
    {
        complaintTitle: { type: String, required: true, trim: true },
        complaintContent: { type: String, required: true, trim: true },
        complaintReply: { type: String, default: "", trim: true },
        userId: { type: String, required: true, trim: true }
    },
    { collection: "complaint", timestamps: true }
);
const Complaint = mongoose.model("Complaint", complaintSchema);

const chargingstationSchema = new mongoose.Schema(
    {
        chargingstationName: { type: String, required: true, trim: true },
        chargingstationEmail: { type: String, required: true, trim: true },
        chargingstationPassword: { type: String, required: true, trim: true },
        chargingstationContact: { type: String, required: true, trim: true },
        chargingstationAddress: { type: String, required: true, trim: true },
        chargingstationPhoto: { type: String, default: "" },
        chargingstationProof: { type: String, default: "" },
        chargingstationLatitude: { type: String, required: true },
        chargingstationLongitude: { type: String, required: true },
        chargingstationOwner: { type: String, required: true },
        chargingstationownerContact: { type: String, required: true },
        placeId: { type: mongoose.Schema.Types.ObjectId, ref: "Place" },

        stationStatus: {
            type: Number,
            enum: [0, 1, 2],
            default: 0
        }

    },
    { collection: "chargingstation", timestamps: true }
);
const Chargingstation = mongoose.model("Chargingstation", chargingstationSchema);

const partsSchema = new mongoose.Schema({
    partsName: { type: String, required: true, trim: true },
    partsDetails: { type: String, required: true, trim: true },
    partsPrice: { type: String, required: true, trim: true },
    partsPhoto: { type: String, default: "" },

    shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true } // 👈 link
}, { collection: "parts", timestamps: true });

const Parts = mongoose.model("Parts", partsSchema);


const bookingSchema = new mongoose.Schema({
    bookingDate: { type: String, required: true },
    bookingTime: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    amount: { type: String, required: true },

    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    chargingstationId: { type: mongoose.Schema.Types.ObjectId, ref: "Chargingstation", required: true },
    slotId: { type: mongoose.Schema.Types.ObjectId, ref: "Slot", required: true },

    status: {
        type: Number,
        enum: [1, 2, 3],
        default: 1
        // 1 = booked / payment pending
        // 2 = payment completed
        // 3 = cancelled or completed if you want later
    }
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);


const ratingSchema = new mongoose.Schema(
    {
        ratingCount: { type: String, required: true, trim: true },
        ratingComment: { type: String, required: true, trim: true },
        userId: { type: String, required: true, trim: true },
        chargingstationId: { type: String, required: true, trim: true }
    },



    { collection: "rating", timestamps: true }
);
const Rating = mongoose.model("Rating", ratingSchema);


const categorySchema = new mongoose.Schema(
    { categoryName: { type: String, required: true, trim: true } },
    { collection: "category", timestamps: true }
);
const Category = mongoose.model("Category", categorySchema);



const brandSchema = new mongoose.Schema(
    { brandName: { type: String, required: true, trim: true } },
    { collection: "brands", timestamps: true }
);
const Brand = mongoose.model("Brand", brandSchema);



const partsBookingSchema = new mongoose.Schema(
    {
        bookingDate: {
            type: Date,
            default: Date.now
        },
        bookingStatus: {
            type: Number,
            enum: [0, 1, 2, 3],
            default: 0
            // 0 = cart/open
            // 1 = checkout initiated
            // 2 = payment completed
        },
        bookingAmount: {
            type: Number,
            default: 0
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    { collection: "partsbooking", timestamps: true }
);

const PartsBooking = mongoose.model("PartsBooking", partsBookingSchema);



const partsCartSchema = new mongoose.Schema(
    {
        cartQuantity: {
            type: Number,
            default: 1
        },
        cartStatus: {
            type: Number,
            enum: [0, 1, 2, 3, 4, 5, 6],
            default: 0
            // 0 = in cart
            // 1 = checkout done / reserved
            // 2 = payment done
        },
        bookingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "PartsBooking",
            required: true
        },
        partsId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Parts",
            required: true
        }
    },
    { collection: "partscart", timestamps: true }
);

const PartsCart = mongoose.model("PartsCart", partsCartSchema);



const partsStockSchema = new mongoose.Schema(
    {
        stockQuantity: {
            type: Number,
            required: true
        },
        stockDate: {
            type: Date,
            default: Date.now
        },
        partsId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Parts",
            required: true
        },
        shopId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Shop",
            required: true
        }
    },
    { collection: "partsstock", timestamps: true }
);

const PartsStock = mongoose.model("PartsStock", partsStockSchema);
// -------------------- DISTRICT API --------------------
app.post("/district", async (req, res) => {
    try {
        console.log(req.body);

        const { name } = req.body;
        await District.create({ districtName: name });

        res.json({ msg: "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/district", async (req, res) => {
    try {
        const districtData = await District.find()

        res.json({ districtData: districtData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/districtById/:id", async (req, res) => {
    try {
        const districtData = await District.findById(req.params.id)

        res.json({ districtData: districtData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete("/district/:id", async (req, res) => {
    try {
        await District.findByIdAndDelete(req.params.id)

        res.json({ "msg": "deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/district/:id", async (req, res) => {
    try {
        const { districtName } = req.body;
        await District.findByIdAndUpdate(req.params.id, { districtName });

        res.json({ "msg": "updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.post("/category", async (req, res) => {
    try {
        console.log(req.body);

        const { name } = req.body;
        await Category.create({ categoryName: name });

        res.json({ msg: "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/category", async (req, res) => {
    try {
        const categoryData = await Category.find()

        res.json({ categoryData: categoryData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.get("/categoryById/:id", async (req, res) => {
    try {
        const categoryData = await Category.findById(req.params.id)

        res.json({ categoryData: categoryData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/category/:id", async (req, res) => {
    try {
        await Category.findByIdAndDelete(req.params.id)

        res.json({ "msg": "deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.put("/category/:id", async (req, res) => {
    try {
        const { categoryName } = req.body;
        await Category.findByIdAndUpdate(req.params.id, { categoryName });

        res.json({ "msg": "updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.post("/brand", async (req, res) => {
    try {
        console.log(req.body);

        const { brandName } = req.body;
        await Brand.create({ brandName });

        res.json({ "msg": "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/brand", async (req, res) => {
    try {
        const brandData = await Brand.find()

        res.json({ brandData: brandData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/brandById/:id", async (req, res) => {
    try {
        const brandData = await Brand.findById(req.params.id)

        res.json({ brandData: brandData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.delete("/brand/:id", async (req, res) => {
    try {
        await Brand.findByIdAndDelete(req.params.id)

        res.json({ "msg": "deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.put("/brand/:id", async (req, res) => {
    try {
        const { brandName } = req.body;
        await Brand.findByIdAndUpdate(req.params.id, { brandName });

        res.json({ "msg": "updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.post("/chargertype", async (req, res) => {
    try {
        console.log(req.body);

        const { name } = req.body;
        await Chargertype.create({ chargertypeName: name });

        res.json({ msg: "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/chargertype", async (req, res) => {
    try {
        const chargertypeData = await Chargertype.find()

        res.json({ chargertypeData: chargertypeData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/chargertypeId/:id", async (req, res) => {
    try {
        const chargertypeData = await Chargertype.findById(req.params.id)

        res.json({ chargertypeData: chargertypeData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete("/chargertype/:id", async (req, res) => {
    try {
        await Chargertype.findByIdAndDelete(req.params.id)

        res.json({ "msg": "deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/chargertype/:id", async (req, res) => {
    try {
        const { chargertypeName } = req.body;
        await Chargertype.findByIdAndUpdate(req.params.id, { chargertypeName });

        res.json({ "msg": "updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.post("/complaint", async (req, res) => {
    try {
        const { complaintTitle, complaintContent, userId } = req.body;

        if (!complaintTitle || !complaintContent || !userId) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const data = await Complaint.create({
            complaintTitle,
            complaintContent,
            complaintReply: "",
            userId
        });

        res.json({ message: "Complaint added successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/complaint", async (req, res) => {
    try {
        const complaintData = await Complaint.find()

        res.json({ complaintData: complaintData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/complaintById/:id", async (req, res) => {
    try {
        const complaintData = await Complaint.findById(req.params.id)

        res.json({ complaintData: complaintData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete("/complaint/:id", async (req, res) => {
    try {
        const deleted = await Complaint.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        res.json({ message: "Complaint deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/complaint/:id", async (req, res) => {
    try {
        const { complaintTitle, complaintContent } = req.body;

        if (!complaintTitle || !complaintContent) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const updated = await Complaint.findByIdAndUpdate(
            req.params.id,
            {
                complaintTitle,
                complaintContent
            },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        res.json({ message: "Complaint updated successfully", data: updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/admin/complaints", async (req, res) => {
    try {
        const data = await Complaint.aggregate([
            {
                $addFields: {
                    userObjectId: { $toObjectId: "$userId" }
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "userObjectId",
                    foreignField: "_id",
                    as: "user"
                }
            },
            {
                $unwind: {
                    path: "$user",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    _id: 1,
                    complaintTitle: 1,
                    complaintContent: 1,
                    complaintReply: 1,
                    userId: 1,
                    userName: "$user.userName",
                    userEmail: "$user.userEmail",
                    createdAt: 1
                }
            },
            {
                $sort: { createdAt: -1 }
            }
        ]);

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/admin/complaints/reply/:id", async (req, res) => {
    try {
        const { complaintReply } = req.body;

        if (!complaintReply || !complaintReply.trim()) {
            return res.status(400).json({ message: "Reply is required" });
        }

        const updated = await Complaint.findByIdAndUpdate(
            req.params.id,
            { complaintReply },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        res.json({ message: "Reply updated successfully", data: updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/complaint/user/:userId", async (req, res) => {
    try {
        const data = await Complaint.find({
            userId: req.params.userId
        }).sort({ createdAt: -1 });

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.post("/place", async (req, res) => {
    try {
        const { placeName, districtId } = req.body;

        const data = await Place.create({ placeName, districtId });

        res.json({ msg: "Inserted Success", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/place", async (req, res) => {
    try {
        const placeData = await Place.find()
            .populate("districtId", "districtName");
        res.json({ placeData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/placeByDistrict/:id", async (req, res) => {
    try {
        const placeData = await Place.find({ districtId: req.params.id })

        res.json({ placeData: placeData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/placeById/:id", async (req, res) => {
    try {
        const placeData = await Place.findById(req.params.id)

        res.json({ placeData: placeData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete("/place/:id", async (req, res) => {
    try {
        await Place.findByIdAndDelete(req.params.id);

        const placeData = await Place.find().populate("districtId", "districtName");

        res.json({ data: placeData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/place/:id", async (req, res) => {
    try {
        const { placeName, districtId } = req.body;

        await Place.findByIdAndUpdate(req.params.id, { placeName, districtId });

        const placeData = await Place.find().populate("districtId", "districtName");

        res.json({ data: placeData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//addslot
app.post("/addslot", async (req, res) => {
    try {
        console.log("BODY:", req.body);
        const { slotAmount, slotDetails, chargertypeId, chargingstationId } = req.body;

        const slot = await Slot.create({
            slotAmount: slotAmount,
            slotDetails: slotDetails,
            chargertypeId: chargertypeId,
            chargingstationId: chargingstationId
        });

        res.json({ msg: "Inserted Success", slot });
    } catch (err) {
        console.error("ADD SLOT ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
});


app.get("/addslot", async (req, res) => {
    try {
        const slotData = await Slot.find()

        res.json({ slotData: slotData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/addslotById/:id", async (req, res) => {
    try {
        const slotData = await Slot.findById(req.params.id)

        res.json({ slotData: slotData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete("/addslot/:id", async (req, res) => {
    try {
        await Slot.findByIdAndDelete(req.params.id)

        res.json({ "msg": "deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



//Slot


app.get("/addslot/:id", async (req, res) => {
    try {
        const data = await Slot.aggregate([
            {
                $match: { chargingstationId: new mongoose.Types.ObjectId(req.params.id) }
            },

            {
                $lookup: {
                    from: "chargertype",
                    localField: "chargertypeId",
                    foreignField: "_id",
                    as: "chargertype"
                }
            },
            {
                $unwind: "$chargertype"
            },
            {
                $project: {
                    slotId: "$_id",
                    slotAmount: 1,
                    slotDetails: 1,

                    chargertypeId: "$chargertype._id",
                    chargertypeName: "$chargertype.chargertypeName",

                    status: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    _id: 0
                }
            }
        ]);

        if (!data.length) {
            return res.status(404).json({ message: "Slot not found" });
        }
        res.json({ data: data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/slotbookings/:slotId/:date", async (req, res) => {
    try {
        const { slotId, date } = req.params;

        const bookings = await Booking.find({
            slotId: slotId,
            bookingDate: date,
            status: { $in: [1, 2] }
        }).sort({ startTime: 1 });

        res.json({ data: bookings });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/bookslot", async (req, res) => {
    try {
        const { bookingDate, startTime, endTime, amount, userId, slotId, chargingstationId } = req.body;

        if (!bookingDate || !startTime || !endTime || !amount || !userId || !slotId || !chargingstationId) {
            return res.status(400).json({ msg: "All fields are required" });
        }

        if (startTime >= endTime) {
            return res.status(400).json({ msg: "End time must be greater than start time" });
        }

        const clash = await Booking.findOne({
            slotId: slotId,
            bookingDate: bookingDate,
            status: { $in: [1, 2] },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime }
        });

        if (clash) {
            return res.status(409).json({
                msg: "This slot is already booked for the selected date & time"
            });
        }

        const booking = await Booking.create({
            bookingDate,
            bookingTime: new Date().toLocaleTimeString(),
            startTime,
            endTime,
            amount,
            userId,
            slotId,
            chargingstationId,
            status: 1
        });

        res.json({ msg: "Slot booked successfully", booking });
    } catch (err) {
        console.error("BOOK SLOT ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});

app.put("/payment/:id", async (req, res) => {
    try {
        await Booking.findByIdAndUpdate(req.params.id, { status: 2 });

        res.json({ msg: "Payment completed successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});






app.get("/mybookedslots/:id", async (req, res) => {
    try {

        const { id } = req.params;

        const data = await Booking.find({
            userId: id
        }).populate("chargingstationId").populate("slotId");

        res.json({ data });

    } catch (err) {

        console.error(err);
        res.status(500).json({ error: err.message });

    }
});
// station

app.post("/stationregistration", upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "proof", maxCount: 1 }
]), async (req, res) => {
    try {
        console.log(req.body);
        console.log("REQ FILES:", req.files);

        const { stationName, email, password, contact, address, latitude, longitude, owner, ownerContact, placeId } = req.body;
        const photo = req.files?.photo ? `/uploads/${req.files.photo[0].filename}` : "";
        const proof = req.files?.proof ? `/uploads/${req.files.proof[0].filename}` : "";

        await Chargingstation.create({
            chargingstationName: stationName,
            chargingstationEmail: email,
            chargingstationPassword: password,
            chargingstationContact: contact,
            chargingstationAddress: address,
            chargingstationPhoto: photo,
            chargingstationProof: proof,
            chargingstationLatitude: latitude,
            chargingstationLongitude: longitude,
            chargingstationOwner: owner,
            chargingstationownerContact: ownerContact,
            placeId: placeId,
            stationStatus: 0
        });

        res.json({ msg: "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/chargingstation/search-radius", async (req, res) => {
    try {
        const { latitude, longitude, radius, name } = req.body;

        if (!latitude || !longitude || !radius) {
            return res.status(400).json({ message: "latitude, longitude and radius are required" });
        }

        const userLat = parseFloat(latitude);
        const userLon = parseFloat(longitude);
        const maxRadius = parseFloat(radius);

        const stations = await Chargingstation.find()
            .populate({
                path: "placeId",
                populate: {
                    path: "districtId",
                    model: "District"
                }
            });

        const toRad = (value) => (value * Math.PI) / 180;

        const getDistanceKm = (lat1, lon1, lat2, lon2) => {
            const R = 6371;
            const dLat = toRad(lat2 - lat1);
            const dLon = toRad(lon2 - lon1);

            const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(toRad(lat1)) *
                Math.cos(toRad(lat2)) *
                Math.sin(dLon / 2) *
                Math.sin(dLon / 2);

            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return R * c;
        };

        let filteredStations = stations.map((station) => {
            const stationLat = parseFloat(station.chargingstationLatitude);
            const stationLon = parseFloat(station.chargingstationLongitude);
            const distance = getDistanceKm(userLat, userLon, stationLat, stationLon);

            return {
                ...station.toObject(),
                distance: distance.toFixed(2)
            };
        });

        filteredStations = filteredStations.filter(
            (station) => parseFloat(station.distance) <= maxRadius
        );

        if (name && name.trim() !== "") {
            filteredStations = filteredStations.filter((station) =>
                station.chargingstationName.toLowerCase().includes(name.toLowerCase())
            );
        }

        filteredStations.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

        res.json({ chargingstationData: filteredStations });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});


app.get("/admin/verify-station", async (req, res) => {
    try {

        const data = await Chargingstation.aggregate([
            {
                $lookup: {
                    from: "place",
                    localField: "placeId",
                    foreignField: "_id",
                    as: "place"
                }
            },
            { $unwind: "$place" },
            {
                $lookup: {
                    from: "districts",
                    localField: "place.districtId",
                    foreignField: "_id",
                    as: "district"
                }
            },
            { $unwind: "$district" },
            {
                $project: {
                    _id: 1,
                    chargingstationName: 1,
                    chargingstationEmail: 1,
                    chargingstationContact: 1,
                    chargingstationOwner: 1,
                    chargingstationownerContact: 1,
                    chargingstationPhoto: 1,
                    chargingstationProof: 1,
                    stationStatus: 1,
                    placeName: "$place.placeName",
                    districtName: "$district.districtName"
                }
            }
        ]);

        res.json({ data });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.put("/admin/verify-station/accept/:id", async (req, res) => {
    try {

        await Chargingstation.findByIdAndUpdate(
            req.params.id,
            { stationStatus: 1 }
        );

        res.json({ message: "Station Accepted" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.put("/admin/verify-station/reject/:id", async (req, res) => {
    try {

        await Chargingstation.findByIdAndUpdate(
            req.params.id,
            { stationStatus: 2 }
        );

        res.json({ message: "Station Rejected" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/chargingstation/search-place", async (req, res) => {
    try {
        const { districtId, placeId, name } = req.body;

        let stations = await Chargingstation.find()
            .populate({
                path: "placeId",
                populate: {
                    path: "districtId",
                    model: "District"
                }
            });

        if (name && name.trim() !== "") {
            stations = stations.filter((station) =>
                station.chargingstationName.toLowerCase().includes(name.toLowerCase())
            );
        }

        if (districtId && districtId.trim() !== "") {
            stations = stations.filter(
                (station) =>
                    station.placeId &&
                    station.placeId.districtId &&
                    station.placeId.districtId._id.toString() === districtId
            );
        }

        if (placeId && placeId.trim() !== "") {
            stations = stations.filter(
                (station) =>
                    station.placeId &&
                    station.placeId._id.toString() === placeId
            );
        }

        res.json({ chargingstationData: stations });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});

app.get("/chargingstation", async (req, res) => {
    try {
        const chargingstationData = await Chargingstation.find()
            .populate({
                path: "placeId",
                populate: {
                    path: "districtId",
                    model: "District"
                }
            });

        res.json({ chargingstationData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/chargingstationById/:id", async (req, res) => {
    try {
        const chargingstationData = await Chargingstation.findById(req.params.id)

        res.json({ chargingstationData: chargingstationData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


//booking


app.get("/booking-by-station/:stationId", async (req, res) => {
    try {
        const { stationId } = req.params;

        const data = await Booking.aggregate([
            {
                $lookup: {
                    from: "slot",
                    localField: "slotId",
                    foreignField: "_id",
                    as: "slot"
                }
            },
            { $unwind: "$slot" },

            {
                $lookup: {
                    from: "users",
                    localField: "userId",
                    foreignField: "_id",
                    as: "user"
                }
            },
            { $unwind: "$user" },

            {
                $match: {
                    "slot.chargingstationId": new mongoose.Types.ObjectId(stationId)
                }
            },

            {
                $project: {
                    bookingDate: 1,
                    bookingTime: 1,
                    startTime: 1,
                    endTime: 1,
                    userName: "$user.userName"
                }
            }
        ]);

        res.json({ data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// user
app.post("/userregistration", upload.single("photo"), async (req, res) => {
    try {
        console.log(req.body);

        const { fullName, email, password, contact, address, placeId } = req.body;
        const photo = req.file ? `/uploads/${req.file.filename}` : "";
        await User.create({
            userName: fullName, userEmail: email, userPassword: password, userContact: contact,
            userAddress: address, userPhoto: photo, placeId: placeId
        });
        res.json({ msg: "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});




// PARTS

app.post("/parts", upload.single("photo"), async (req, res) => {
    try {
        const { name, details, price, shopId } = req.body;
        const photo = req.file ? `/uploads/${req.file.filename}` : "";

        await Parts.create({
            partsName: name,
            partsDetails: details,
            partsPrice: price,
            partsPhoto: photo,
            shopId: shopId
        });

        res.json({ msg: "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/parts/:shopId", async (req, res) => {
    try {
        const partsData = await Parts.find({ shopId: req.params.shopId });
        res.json({ partsData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/partsUser/:shopId", async (req, res) => {
    try {
        const shopId = req.params.shopId;

        const partsData = await Parts.find({ shopId });

        const finalData = [];

        for (const part of partsData) {
            const stockAgg = await PartsStock.aggregate([
                {
                    $match: {
                        partsId: part._id
                    }
                },
                {
                    $group: {
                        _id: "$partsId",
                        totalStock: { $sum: "$stockQuantity" }
                    }
                }
            ]);

            const bookedAgg = await PartsCart.aggregate([
                {
                    $match: {
                        partsId: part._id,
                        cartStatus: { $in: [1, 2] }
                    }
                },
                {
                    $group: {
                        _id: "$partsId",
                        totalBooked: { $sum: "$cartQuantity" }
                    }
                }
            ]);

            const totalStock = stockAgg.length > 0 ? stockAgg[0].totalStock : 0;
            const totalBooked = bookedAgg.length > 0 ? bookedAgg[0].totalBooked : 0;
            const availableStock = totalStock - totalBooked;

            finalData.push({
                ...part.toObject(),
                availableStock
            });
        }

        res.json({ partsData: finalData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});





app.delete("/parts/:id/:shopId", async (req, res) => {
    try {
        const { id, shopId } = req.params;

        const part = await Parts.findOneAndDelete({
            _id: id,
            shopId: shopId
        });

        if (!part) return res.status(403).json({ msg: "Not allowed" });

        res.json({ msg: "Deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/allparts", async (req, res) => {
    try {

        const parts = await Parts.find();

        res.json({ parts });

    } catch (err) {
        console.error("ALL PARTS ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});
// admin
app.post("/admin", async (req, res) => {
    try {
        console.log(req.body);

        const { name, email, password } = req.body;
        await Admin.create({ adminName: name, adminEmail: email, adminPassword: password });

        res.json({ msg: "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



// shopp
app.post("/shopregistration", upload.single("proof"), async (req, res) => {
    try {
        const { name, email, password, contact, address, placeId } = req.body;
        const proof = req.file ? `/uploads/${req.file.filename}` : "";

        await Shop.create({
            shopName: name,
            shopEmail: email,
            shopPassword: password,
            shopContact: contact,
            shopAddress: address,
            shopProof: proof,
            placeId: placeId,
            shopStatus: 0
        });

        res.json({ msg: "Inserted Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/admin/verify-partshop", async (req, res) => {
    try {
        const data = await Shop.aggregate([
            {
                $lookup: {
                    from: "place",
                    localField: "placeId",
                    foreignField: "_id",
                    as: "place"
                }
            },
            { $unwind: "$place" },
            {
                $lookup: {
                    from: "districts",
                    localField: "place.districtId",
                    foreignField: "_id",
                    as: "district"
                }
            },
            { $unwind: "$district" },
            {
                $project: {
                    _id: 1,
                    shopName: 1,
                    shopEmail: 1,
                    shopContact: 1,
                    shopAddress: 1,
                    shopProof: 1,
                    shopStatus: 1,
                    placeName: "$place.placeName",
                    districtName: "$district.districtName",
                    createdAt: 1
                }
            },
            {
                $sort: { createdAt: -1 }
            }
        ]);

        res.json({ data });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});




app.put("/admin/verify-partshop/accept/:id", async (req, res) => {
    try {
        const shop = await Shop.findByIdAndUpdate(
            req.params.id,
            { shopStatus: 1 },
            { new: true }
        );

        if (!shop) {
            return res.status(404).json({ message: "Shop not found" });
        }

        res.json({ message: "Shop accepted successfully", data: shop });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});


app.put("/admin/verify-partshop/reject/:id", async (req, res) => {
    try {
        const shop = await Shop.findByIdAndUpdate(
            req.params.id,
            { shopStatus: 2 },
            { new: true }
        );

        if (!shop) {
            return res.status(404).json({ message: "Shop not found" });
        }

        res.json({ message: "Shop rejected successfully", data: shop });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});

app.get("/partsshop", async (req, res) => {
    try {

        const data = await Shop.aggregate([
            {
                $lookup: {
                    from: "place",
                    localField: "placeId",
                    foreignField: "_id",
                    as: "place"
                }
            },
            {
                $unwind: "$place"
            },
            {
                $lookup: {
                    from: "districts",
                    localField: "place.districtId",
                    foreignField: "_id",
                    as: "district"
                }
            },
            {
                $unwind: "$district"
            },
            {
                $project: {
                    shopId: "$_id",
                    shopName: 1,
                    shopEmail: 1,
                    shopProof: 1,
                    placeName: "$place.placeName",
                    districtName: "$district.districtName",
                    _id: 0
                }
            }
        ])

        res.json({ data })

    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})



app.post("/partsshop/search", async (req, res) => {
    try {
        const { name, districtId, placeId } = req.body;

        let matchStage = {};

        if (placeId) {
            matchStage.placeId = new mongoose.Types.ObjectId(placeId);
        }

        const data = await Shop.aggregate([
            {
                $match: matchStage
            },
            {
                $lookup: {
                    from: "place",
                    localField: "placeId",
                    foreignField: "_id",
                    as: "place"
                }
            },
            {
                $unwind: "$place"
            },
            {
                $lookup: {
                    from: "districts",
                    localField: "place.districtId",
                    foreignField: "_id",
                    as: "district"
                }
            },
            {
                $unwind: "$district"
            },
            {
                $match: {
                    ...(name
                        ? {
                            shopName: {
                                $regex: name,
                                $options: "i"
                            }
                        }
                        : {}),
                    ...(districtId
                        ? {
                            "district._id": new mongoose.Types.ObjectId(districtId)
                        }
                        : {})
                }
            },
            {
                $project: {
                    shopId: "$_id",
                    shopName: 1,
                    shopEmail: 1,
                    shopProof: 1,
                    placeName: "$place.placeName",
                    districtName: "$district.districtName",
                    _id: 0
                }
            }
        ]);

        res.json({ data });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});
// -------------------- SHOP DETAIL --------------------



app.get("/partsshop/:id", async (req, res) => {
    try {
        const data = await Shop.aggregate([
            {
                $match: { _id: new mongoose.Types.ObjectId(req.params.id) }
            },
            {
                $lookup: {
                    from: "place",
                    localField: "placeId",
                    foreignField: "_id",
                    as: "place"
                }
            },
            {
                $unwind: "$place"
            },
            {
                $lookup: {
                    from: "districts",
                    localField: "place.districtId",
                    foreignField: "_id",
                    as: "district"
                }
            },
            {
                $unwind: "$district"
            },
            {
                $project: {
                    shopId: "$_id",
                    shopName: 1,
                    shopEmail: 1,
                    shopProof: 1,
                    placeId: "$place._id",
                    placeName: "$place.placeName",
                    districtId: "$district._id",
                    districtName: "$district.districtName",
                    status: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    _id: 0
                }
            }
        ]);

        if (!data.length) {
            return res.status(404).json({ message: "Shop not found" });
        }
        res.json({ data: data[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});










// -------------------- LOGIN --------------------
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ adminEmail: email, adminPassword: password });


    if (admin) {
        return res.send({
            role: "admin",
            id: admin._id,
            name: admin.adminName,
            message: "Login successful",
        });
    }



    const user = await User.findOne({ userEmail: email, userPassword: password });

    if (user) {
        return res.send({
            role: "user",
            id: user._id,
            name: user.adminName,
            message: "Login successful",
        });
    }


    const chargingstation = await Chargingstation.findOne({
        chargingstationEmail: email,
        chargingstationPassword: password
    });

    if (chargingstation) {

        if (chargingstation.stationStatus == 0) {
            return res.status(403).json({ message: "Station waiting for admin approval" });
        }

        if (chargingstation.stationStatus == 2) {
            return res.status(403).json({ message: "Station rejected by admin" });
        }

        return res.send({
            role: "chargingstation",
            id: chargingstation._id,
            name: chargingstation.chargingstationName,
            message: "Login successful"
        });
    }


    const partsshop = await Shop.findOne({
        shopEmail: email,
        shopPassword: password
    });

    if (partsshop) {
        if (partsshop.shopStatus === 0) {
            return res.status(403).json({ message: "Your shop account is still pending admin approval" });
        }

        if (partsshop.shopStatus === 2) {
            return res.status(403).json({ message: "Your shop account was rejected by admin" });
        }

        return res.send({
            role: "partsshop",
            id: partsshop._id,
            name: partsshop.shopName,
            message: "Login successful"
        });
    }
    return res.status(401).json({ message: "Invalid email or password" });
});


// -------------------- USER DETAIL --------------------



app.get("/user/:id", async (req, res) => {
    try {
        const data = await User.aggregate([
            {
                $match: { _id: new mongoose.Types.ObjectId(req.params.id) }
            },
            {
                $lookup: {
                    from: "place",
                    localField: "placeId",
                    foreignField: "_id",
                    as: "place"
                }
            },
            {
                $unwind: "$place"
            },
            {
                $lookup: {
                    from: "districts",
                    localField: "place.districtId",
                    foreignField: "_id",
                    as: "district"
                }
            },
            {
                $unwind: "$district"
            },
            {
                $project: {
                    userId: "$_id",
                    userName: 1,
                    userEmail: 1,
                    userPhoto: 1,
                    placeId: "$place._id",
                    placeName: "$place.placeName",
                    districtId: "$district._id",
                    districtName: "$district.districtName",
                    status: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    _id: 0
                }
            }
        ]);

        if (!data.length) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ data: data[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});









// -------------------- CHARGINGSTATION --------------------



app.get("/chargingstation/:id", async (req, res) => {
    try {
        const data = await Chargingstation.aggregate([
            {
                $match: { _id: new mongoose.Types.ObjectId(req.params.id) }
            },
            {
                $lookup: {
                    from: "place",
                    localField: "placeId",
                    foreignField: "_id",
                    as: "place"
                }
            },
            {
                $unwind: "$place"
            },
            {
                $lookup: {
                    from: "districts",
                    localField: "place.districtId",
                    foreignField: "_id",
                    as: "district"
                }
            },
            {
                $unwind: "$district"
            },
            {
                $project: {
                    chargingstationId: "$_id",
                    chargingstationName: 1,
                    chargingstationEmail: 1,
                    chargingstationPhoto: 1,
                    placeId: "$place._id",
                    placeName: "$place.placeName",
                    districtId: "$district._id",
                    districtName: "$district.districtName",
                    status: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    _id: 0
                }
            }
        ]);

        if (!data.length) {
            return res.status(404).json({ message: "ChargingStation not found" });
        }
        res.json({ data: data[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// -------------------- USER UPDATE --------------------
app.put("/user/:id", async (req, res) => {
    const { fullName, email } = req.body;
    await User.findByIdAndUpdate(req.params.id, { userName: fullName, userEmail: email });
    res.json({ message: "Updated" });
});



// VIEW ALL USERS
app.get("/admin/users", async (req, res) => {
    try {

        const data = await User.aggregate([
            {
                $lookup: {
                    from: "place",
                    localField: "placeId",
                    foreignField: "_id",
                    as: "place"
                }
            },
            { $unwind: "$place" },

            {
                $lookup: {
                    from: "districts",
                    localField: "place.districtId",
                    foreignField: "_id",
                    as: "district"
                }
            },
            { $unwind: "$district" },

            {
                $project: {
                    userId: "$_id",
                    userName: 1,
                    userEmail: 1,
                    userContact: 1,
                    userAddress: 1,
                    userPhoto: 1,
                    placeName: "$place.placeName",
                    districtName: "$district.districtName",
                    createdAt: 1,
                    _id: 0
                }
            },

            {
                $sort: { createdAt: -1 }
            }

        ]);

        res.json({ data });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});
//
app.put("/chargingstation/:id", async (req, res) => {
    const { stationName, email } = req.body;
    await Chargingstation.findByIdAndUpdate(req.params.id, { chargingstationName: stationName, chargingstationEmail: email });
    res.json({ message: "Updated" });
});


app.put("/partsshop/:id", async (req, res) => {
    const { name, email } = req.body;
    await Shop.findByIdAndUpdate(req.params.id, { shopName: name, shopEmail: email });
    res.json({ message: "Updated" });
});



// -------------------- CHANGE PASSWORD --------------------
app.put("/userPassword/:id", async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findOne({ _id: req.params.id, userPassword: oldPassword });
    if (!user)
        return res.json({ message: "Old password is incorrect" });

    user.userPassword = newPassword;
    await user.save();
    res.json({ message: "Password changed successfully" });
});



app.put("/stationPassword/:id", async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    const chargingstation = await Chargingstation.findOne({ _id: req.params.id, chargingstationPassword: oldPassword });
    if (!chargingstation)
        return res.json({ message: "Old password is incorrect" });

    chargingstation.chargingstationPassword = newPassword;
    await chargingstation.save();
    res.json({ message: "Password changed successfully" });
});


app.put("/partsshop/:id", async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    const partsshop = await Shop.findOne({ _id: req.params.id, shopPassword: oldPassword });
    if (!partsshop)
        return res.json({ message: "Old password is incorrect" });

    partsshop.shopPassword = newPassword;
    await partsshop.save();
    res.json({ message: "Password changed successfully" });
});




app.post("/partsstock", async (req, res) => {
    try {
        const { partsId, shopId, stockQuantity } = req.body;

        const data = await PartsStock.create({
            partsId,
            shopId,
            stockQuantity
        });

        res.json({ message: "Stock added successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/parts/:shopId", async (req, res) => {
    try {
        const shopId = req.params.shopId;

        const partsData = await Parts.find({ shopId });

        const finalData = [];

        for (const part of partsData) {
            const stockData = await PartsStock.aggregate([
                {
                    $match: {
                        partsId: part._id
                    }
                },
                {
                    $group: {
                        _id: "$partsId",
                        totalStock: { $sum: "$stockQuantity" }
                    }
                }
            ]);

            const totalStock = stockData.length > 0 ? stockData[0].totalStock : 0;

            finalData.push({
                ...part.toObject(),
                totalStock
            });
        }

        res.json({ partsData: finalData });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.post("/parts/cart/add/:partsId", async (req, res) => {
    try {
        const { userId } = req.body;
        const partsId = req.params.partsId;

        let booking = await PartsBooking.findOne({
            userId,
            bookingStatus: 0
        });

        if (!booking) {
            booking = await PartsBooking.create({
                userId
            });
        }

        const existingCart = await PartsCart.findOne({
            bookingId: booking._id,
            partsId
        });

        if (existingCart) {
            return res.status(400).json({ message: "Already added to cart" });
        }

        const cart = await PartsCart.create({
            bookingId: booking._id,
            partsId,
            cartQuantity: 1
        });

        res.json({ message: "Added to cart", cart });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/parts/cart/:userId", async (req, res) => {
    try {
        const { userId } = req.params;

        const booking = await PartsBooking.findOne({
            userId,
            bookingStatus: 0
        });

        if (!booking) {
            return res.json({ cartData: [], booking: null });
        }

        const cartData = await PartsCart.find({
            bookingId: booking._id
        }).populate("partsId");

        const result = [];

        for (const item of cartData) {
            const stockAgg = await PartsStock.aggregate([
                {
                    $match: {
                        partsId: item.partsId._id
                    }
                },
                {
                    $group: {
                        _id: "$partsId",
                        totalStock: { $sum: "$stockQuantity" }
                    }
                }
            ]);

            const bookedAgg = await PartsCart.aggregate([
                {
                    $match: {
                        partsId: item.partsId._id,
                        cartStatus: { $in: [1, 2] }
                    }
                },
                {
                    $group: {
                        _id: "$partsId",
                        totalBooked: { $sum: "$cartQuantity" }
                    }
                }
            ]);

            const totalStock = stockAgg.length > 0 ? stockAgg[0].totalStock : 0;
            const totalBooked = bookedAgg.length > 0 ? bookedAgg[0].totalBooked : 0;
            const availableStock = totalStock - totalBooked;

            result.push({
                ...item.toObject(),
                totalStock: availableStock
            });
        }

        res.json({
            booking,
            cartData: result
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.put("/parts/cart/update-qty/:cartId", async (req, res) => {
    try {
        const { quantity } = req.body;
        const { cartId } = req.params;

        const cart = await PartsCart.findById(cartId).populate("partsId");

        if (!cart) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        const stockAgg = await PartsStock.aggregate([
            {
                $match: {
                    partsId: cart.partsId._id
                }
            },
            {
                $group: {
                    _id: "$partsId",
                    totalStock: { $sum: "$stockQuantity" }
                }
            }
        ]);

        const bookedAgg = await PartsCart.aggregate([
            {
                $match: {
                    partsId: cart.partsId._id,
                    cartStatus: { $in: [1, 2] },
                    _id: { $ne: cart._id }
                }
            },
            {
                $group: {
                    _id: "$partsId",
                    totalBooked: { $sum: "$cartQuantity" }
                }
            }
        ]);

        const totalStock = stockAgg.length > 0 ? stockAgg[0].totalStock : 0;
        const totalBooked = bookedAgg.length > 0 ? bookedAgg[0].totalBooked : 0;
        const availableStock = totalStock - totalBooked;

        if (Number(quantity) > availableStock) {
            return res.status(400).json({ message: "Not enough stock" });
        }

        cart.cartQuantity = quantity;
        await cart.save();

        res.json({ message: "Quantity updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.delete("/parts/cart/:cartId", async (req, res) => {
    try {
        await PartsCart.findByIdAndDelete(req.params.cartId);
        res.json({ message: "Cart item removed" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.post("/parts/cart/checkout/:userId", async (req, res) => {
    try {
        const { totalAmount } = req.body;
        const { userId } = req.params;

        const booking = await PartsBooking.findOne({
            userId,
            bookingStatus: 0
        });

        if (!booking) {
            return res.status(404).json({ message: "No active booking found" });
        }

        booking.bookingAmount = totalAmount;
        booking.bookingStatus = 1;
        await booking.save();

        await PartsCart.updateMany(
            { bookingId: booking._id },
            { $set: { cartStatus: 1 } }
        );

        res.json({ message: "Checkout completed", bookingId: booking._id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.post("/parts/cart/payment/:bookingId", async (req, res) => {
    try {
        const { bookingId } = req.params;

        await PartsBooking.findByIdAndUpdate(bookingId, {
            bookingStatus: 2
        });

        await PartsCart.updateMany(
            { bookingId },
            { $set: { cartStatus: 2 } }
        );

        res.json({ message: "Payment successful" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



app.get("/user/partsbookings/:userId", async (req, res) => {
    try {
        const { userId } = req.params;

        const bookings = await PartsBooking.find({
            userId,
            bookingStatus: { $gte: 1 }
        }).sort({ createdAt: -1 });

        const finalData = [];

        for (const booking of bookings) {
            const cartItems = await PartsCart.find({
                bookingId: booking._id
            }).populate("partsId");

            finalData.push({
                ...booking.toObject(),
                cartItems
            });
        }

        res.json({ bookingData: finalData });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});


app.get("/partsshop/bookings/:shopId", async (req, res) => {
    try {
        const { shopId } = req.params;

        const bookings = await PartsBooking.find({
            bookingStatus: { $gte: 1 }
        })
            .populate("userId")
            .sort({ createdAt: -1 });

        const finalData = [];

        for (const booking of bookings) {
            const cartItems = await PartsCart.find({
                bookingId: booking._id
            }).populate("partsId");

            const filteredItems = cartItems.filter(
                (item) =>
                    item.partsId &&
                    item.partsId.shopId &&
                    item.partsId.shopId.toString() === shopId
            );

            if (filteredItems.length > 0) {
                finalData.push({
                    ...booking.toObject(),
                    cartItems: filteredItems
                });
            }
        }

        res.json({ bookingData: finalData });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});



app.put("/partsshop/cartstatus/:cartId", async (req, res) => {
    try {
        const { cartId } = req.params;
        const { status } = req.body;

        const cart = await PartsCart.findById(cartId);

        if (!cart) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        cart.cartStatus = status;
        await cart.save();

        const bookingId = cart.bookingId;

        const totalItems = await PartsCart.countDocuments({
            bookingId
        });

        const deliveredItems = await PartsCart.countDocuments({
            bookingId,
            cartStatus: 6
        });

        if (totalItems === deliveredItems) {
            await PartsBooking.findByIdAndUpdate(bookingId, {
                bookingStatus: 3
            });
        }

        res.json({ message: "Cart status updated successfully" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});


// ADMIN DASHBOARD STATS
app.get("/admin/dashboard", async (req, res) => {
    try {

        const totalUsers = await User.countDocuments();
        const totalStations = await Chargingstation.countDocuments();
        const totalShops = await Shop.countDocuments();
        const totalComplaints = await Complaint.countDocuments();
        const totalBookings = await Booking.countDocuments();
        const totalParts = await Parts.countDocuments();

        res.json({
            totalUsers,
            totalStations,
            totalShops,
            totalComplaints,
            totalBookings,
            totalParts
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// -------------------- Start Server --------------------
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

