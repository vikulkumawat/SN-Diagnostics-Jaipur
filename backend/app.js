const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// ================= CONTACT FORM SAVE =================
app.post("/save", (req, res) => {
    console.log("DATA RECEIVED:", req.body);

    const filePath = __dirname + "/data.json";
    let data = [];

    if (fs.existsSync(filePath)) {
        try {
            const file = fs.readFileSync(filePath, "utf-8");
            data = file ? JSON.parse(file) : [];
        } catch {
            data = [];
        }
    }

    data.push(req.body);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    res.send("Saved ✅");
});

// ================= GET CONTACT DATA =================
app.get("/data", (req, res) => {
    const filePath = __dirname + "/data.json";

    if (fs.existsSync(filePath)) {
        try {
            const file = fs.readFileSync(filePath, "utf-8");
            res.json(file ? JSON.parse(file) : []);
        } catch (err) {
            console.log("JSON ERROR:", err);
            res.json([]);
        }
    } else {
        res.json([]);
    }
});

// ================= BOOKING SAVE =================
app.post("/booking", (req, res) => {
    console.log("🔥 BOOKING HIT");

    const filePath = __dirname + "/booking.json";
    let data = [];

    try {
        if (fs.existsSync(filePath)) {
            const file = fs.readFileSync(filePath, "utf-8");
            if (file) data = JSON.parse(file);
        }
    } catch {
        data = [];
    }

    data.push(req.body);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    res.send("Booking Saved ✅");
});

// ================= GET BOOKINGS =================
app.get("/booking", (req, res) => {
    const filePath = __dirname + "/booking.json";

    try {
        if (fs.existsSync(filePath)) {
            const file = fs.readFileSync(filePath, "utf-8");
            res.json(file ? JSON.parse(file) : []);
        } else {
            res.json([]);
        }
    } catch (err) {
        console.log("ERROR:", err);
        res.json([]);
    }
});

// ================= DELETE BOOKING =================
app.delete("/delete-booking/:index", (req, res) => {
    const filePath = __dirname + "/booking.json";
    let data = [];

    if (fs.existsSync(filePath)) {
        data = JSON.parse(fs.readFileSync(filePath));
    }

    data.splice(req.params.index, 1);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    res.send("Booking Deleted ✅");
});

// ================= FEEDBACK SAVE =================
app.post("/feedback", (req, res) => {
    console.log("🔥 FEEDBACK HIT");

    const filePath = __dirname + "/feedback.json";
    let data = [];

    try {
        if (fs.existsSync(filePath)) {
            const file = fs.readFileSync(filePath, "utf-8");
            if (file) data = JSON.parse(file);
        }
    } catch {
        data = [];
    }

    data.push(req.body);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    res.send("Feedback Saved ✅");
});

// ================= GET FEEDBACK =================
app.get("/feedback", (req, res) => {
    const filePath = __dirname + "/feedback.json";

    if (fs.existsSync(filePath)) {
        try {
            const file = fs.readFileSync(filePath, "utf-8");
            res.json(file ? JSON.parse(file) : []);
        } catch {
            res.json([]);
        }
    } else {
        res.json([]);
    }
});

// ================= DELETE FEEDBACK =================
app.delete("/delete-feedback/:index", (req, res) => {
    const filePath = __dirname + "/feedback.json";
    let data = [];

    if (fs.existsSync(filePath)) {
        data = JSON.parse(fs.readFileSync(filePath));
    }

    data.splice(req.params.index, 1);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    res.send("Feedback Deleted ✅");
});

// ================= TEST =================
app.get("/test", (req, res) => {
    res.send("SERVER OK ✅");
});

// ================= START =================
app.listen(7000, () => console.log("🔥 SERVER RUNNING ON PORT 7000"));