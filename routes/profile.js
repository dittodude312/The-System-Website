const express = require("express");
const path = require("path");
const fs = require("fs/promises");
const router = express.Router();


router.get("/:username", (req, res) => {
    const username = req.params.username;
    const date = new Date();
    const month = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"][date.getMonth()];

    const baseData = new Promise((resolve, reject) => {
        fs.readFile(path.join(__dirname, "..", "data", "xmans", "profiles", username), "utf-8").then(data => {
            resolve(JSON.parse(data))
        })
    })

    const monthTable = new Promise((resolve, reject) => {
        fs.readFile(path.join(__dirname, "..", "data", "xmans", "missionLogs", `${date.getFullYear()}`, `${month}`.slice(0, 3) + ".csv"), "utf-8").then(data => {
            const table = [];
            const tmp = data.split("\r\n");
            for(let row of tmp){
                table.push(row.split(","))
            }
            resolve(table)
        })
    })

    Promise.all([baseData, monthTable]).then(results => {
        const [profile, table] = results
        const name = profile.first;
        
        for(let row of table){
            if(row[0] === name){
                profile.missions = Number.parseInt(row[2]);
                profile.hours = Number.parseInt(row[3]);
            }
        }
        return profile;
    }).then(response => {
        res.send(response)
    })
})


module.exports = router;