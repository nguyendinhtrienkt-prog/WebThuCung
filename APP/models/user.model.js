const db = require("../config/db");

const User = {};

User.create = (data,result)=>{

    db.query(
        "INSERT INTO users SET ?",
        data,
        result
    );
};

User.login = (username,result)=>{

    db.query(
        "SELECT * FROM users WHERE username=? OR email=?",
        [username,username],
        result
    );
};

User.getAll = (result) => {

    db.query(
        "SELECT * FROM users ORDER BY id DESC",
        (err, res) => {

            if (err) {
                result(err, null);
                return;
            }

            result(null, res);
        }
    );
};

User.getById = (id, result) => {

    db.query(
        "SELECT * FROM users WHERE id = ?",
        [id],
        (err, res) => {
            if (err) {
                result(err, null);
                return;
            }

            result(null, res);
        }
    );
};

User.remove = (id, result) => {
    db.query(
        "DELETE FROM users WHERE id = ?",
        [id],
        result
    );
};

User.update = (id, data, result) => {
    db.query(
        "UPDATE users SET ? WHERE id = ?",
        [data, id],
        result
    );
};

User.updateByUsername = (username, data, result) => {
    db.query(
        "UPDATE users SET ? WHERE username = ?",
        [data, username],
        result
    );
};

module.exports = User;