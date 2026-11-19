const express = require("express");
const path = require("path");
const router = express.Router();


router.get("/grades.html", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "options", "grades.html"));
})

router.get("/testscores.html", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "options", "testscores.html"));
})

router.get("/supplies.html", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "options", "supplies.html"));
})

router.get("/xmans.html", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "options", "xmans.html"));
})


module.exports = router;