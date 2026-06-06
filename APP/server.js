const express = require("express");
const app = express();
const path = require("path");

const bodyParser = require("body-parser");
const session = require("express-session");
const cors = require("cors");
const db = require("./config/db");

app.use(cors());

app.use(bodyParser.urlencoded({
    extended: true
}));

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(
    "/public",
    express.static(path.join(__dirname, "public"))
);

app.use(session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: true
}));

function ensureUserProfileColumns() {
    const baseQuery = `SELECT COLUMN_NAME FROM information_schema.COLUMNS
        WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users'
        AND COLUMN_NAME IN ('name', 'phone')`;

    db.query(baseQuery, (err, results) => {
        if (err) {
            return;
        }

        const existingColumns = results.map(row => row.COLUMN_NAME);
        const queries = [];

        if (!existingColumns.includes('name')) {
            queries.push("ALTER TABLE users ADD COLUMN name VARCHAR(255) DEFAULT ''");
        }
        if (!existingColumns.includes('phone')) {
            queries.push("ALTER TABLE users ADD COLUMN phone VARCHAR(50) DEFAULT ''");
        }

        if (queries.length === 0) {
            return;
        }

        db.query(queries.join('; '), () => {});
    });
}

ensureUserProfileColumns();

app.get('/', (req, res) => {
    res.redirect('/admin/login');
});

// Routes
require("./routes/auth.route")(app);
require("./routes/contact.route")(app);
require("./routes/booking.route")(app);
require("./routes/admin.route")(app);

app.listen(3000, () => {
    console.log("Server running at: http://localhost:3000");
});

console.log("Server loaded completely");