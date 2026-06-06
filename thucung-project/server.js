import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Backend Express đang chạy...");
});

app.listen(3000, () => {
    console.log("Server chạy tại http://localhost:3000");
});