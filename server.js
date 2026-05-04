const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.static("public"));

app.get("/products", (req, res) => {
    fs.readFile("products.json", "utf8", (err, data) => {
        if (err) {
            res.send("Error Loading file");
        } else {
            res.json(JSON.parse(data));
        }
    });
});

// 🔥 FIX HERE
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});