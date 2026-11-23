const express = require("express");
const path = require("path");
const router = express.Router();
const fs = require("fs/promises");


router.get("/thank-you.html", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "forms", "thank-you.html"));
})

router.get("/hour-form.html", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "forms", "hour-form.html"));
})

router.post("/requestHours", (req, res) => {
    res.redirect("thank-you.html");
    const responses = Object.values(req.body).slice(0,-1);
    
    let data = "\n";
    responses.forEach(entry => {
        entry = entry.trim();
        entry = entry[0].toUpperCase() + entry.slice(1).toLowerCase();
        data += entry + ",";
    })
    data = data.slice(0,-1);
    
    //dates are y/m/d
    fs.appendFile(path.join(__dirname, "..", "data", "submissions", "hours.csv"), data)
})



module.exports = router;