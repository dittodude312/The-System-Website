const express = require("express");
const path = require("path");
const cors = require("cors");
const app = express();

const PORT = 3000;

// Logger for now
app.use("/", (req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
})

// Middleware stuff
app.use(express.json());
app.use(cors({
    origin: [`http://localhost:5500`, `http://127.0.0.1:5500`, `http://192.168.1.16:3000`, `http://localhost:3000`]
}))
app.use(express.urlencoded({ extended: true }))
app.use("/data/users.json", (req, res, next) => {
    res.send("noob");
})

// Static files
app.use("/", express.static(path.join(__dirname, "..", "public")))
app.use("/data", express.static(path.join(__dirname, "..", "data")))

// Routers
app.use("/", require("./../routes/root"))
app.use("/options", require("./../routes/options"))
app.use("/forms", require("./../routes/forms"))
app.use("/data", require("./../routes/data"))
app.use("/profile", require("./../routes/profile"))

// 404
app.get("/*e", (req, res, next) => {
    const filePath = req.path;
    const resource = req.path.slice(filePath.lastIndexOf("/"));
    const extension = filePath.includes(".") ? filePath.slice(filePath.lastIndexOf(".")) : ".";

    res.status(404);
    switch (extension){
        case ".json":
            res.send(404);
            break;
        case ".css":
            res.send(null);
            break;
        case ".png":
            res.sendFile(path.join(__dirname, "..", "public", "graphics", "doodpool.png"));
            break;
        case ".html":
            res.sendFile(path.join(__dirname, "..", "views", "404.html"));
            break;
        case ".":
            res.sendFile(path.join(__dirname, "..", "views", "404.html"));
            break;
        default:
            res.send("Resource not found");
            break;
    }
})



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}.`);
})