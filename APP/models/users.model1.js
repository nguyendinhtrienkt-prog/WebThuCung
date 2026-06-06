const sql = require("./db");

const User = function(user){
    this.name = user.name;
    this.password = user.password;
    this.email = user.username;
};

User.create = (newUser, result) => {
    sql.query("INSERT INTO users SET ?", newUser, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }
        console.log("created user: ", { id: res.insertId, ...newUser });
        result(null, { id: res.insertId, ...newUser });
    });
};

User.findByEmail = (username, result) => {
    sql.query(`SELECT * from users WHERE username = '${username}'`, (err, res) => {
        if (err) {
            result(err, null);
            return;
        }
        if (res.length) {
            result(null, res[0])
            return;
        }
        result(null, null);
    });
}

User.verify = (username, result) => {
    sql.query(
        "UPDATE users SET username = ? WHERE username = ?",
        [new Date(), username],
        (err, res) => {
            if (err) {
                console.log("error: ", err);
                result(null, err);
                return;
            }
            if (res.affectedRows == 0) {
                result({ kind: "not_found" }, null);
                return;
            }
            result(null, { username: username });
        }
    );
}

User.resetPassword = (username, password, result) => {
    sql.query(
        "UPDATE users SET password = ? WHERE username = ?",
        [password, username],
        (err, res) => {
            if (err) {
                console.log("error: ", err);
                result(null, err);
                return;
            }
            if (res.affectedRows == 0) {
                result({ kind: "not_found" }, null);
                return;
            }
            result(null, { username: username });
        }
    );
};

module.exports = User;