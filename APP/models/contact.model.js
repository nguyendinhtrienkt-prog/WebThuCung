const db = require("../config/db");

const Contact = {};

// Tạo liên hệ mới
Contact.create = (newContact, result) => {

    db.query(
        "INSERT INTO contacts SET ?",
        newContact,
        (err, res) => {

            if (err) {
                console.log("Create Contact Error:", err);
                result(err, null);
                return;
            }

            result(null, {
                id: res.insertId,
                ...newContact
            });
        }
    );
};

// Lấy tất cả liên hệ
Contact.getAll = (result) => {

    db.query(
        "SELECT * FROM contacts ORDER BY id DESC",
        (err, res) => {

            if (err) {
                result(err, null);
                return;
            }

            result(null, res);
        }
    );
};

// Tìm liên hệ theo ID
Contact.findById = (id, result) => {

    db.query(
        "SELECT * FROM contacts WHERE id = ?",
        [id],
        (err, res) => {

            if (err) {
                result(err, null);
                return;
            }

            if (res.length) {
                result(null, res[0]);
                return;
            }

            result(
                { kind: "not_found" },
                null
            );
        }
    );
};

// Cập nhật liên hệ
Contact.updateById = (
    id,
    contact,
    result
) => {

    db.query(
        `UPDATE contacts
         SET name=?,
             phone=?,
             address=?,
             email=?,
             title=?,
             message=?
         WHERE id=?`,
        [
            contact.name,
            contact.phone,
            contact.address,
            contact.email,
            contact.title,
            contact.message,
            id
        ],
        (err, res) => {

            if (err) {
                result(err, null);
                return;
            }

            if (res.affectedRows == 0) {
                result(
                    { kind: "not_found" },
                    null
                );
                return;
            }

            result(null, {
                id: id,
                ...contact
            });
        }
    );
};

// Xóa liên hệ
Contact.remove = (
    id,
    result
) => {

    db.query(
        "DELETE FROM contacts WHERE id=?",
        [id],
        (err, res) => {

            if (err) {
                result(err, null);
                return;
            }

            if (res.affectedRows == 0) {
                result(
                    { kind: "not_found" },
                    null
                );
                return;
            }

            result(null, res);
        }
    );
};

// Xóa toàn bộ liên hệ
Contact.removeAll = (result) => {

    db.query(
        "DELETE FROM contacts",
        (err, res) => {

            if (err) {
                result(err, null);
                return;
            }

            result(null, res);
        }
    );
};

// Đếm tổng số liên hệ
Contact.count = (result) => {

    db.query(
        "SELECT COUNT(*) AS total FROM contacts",
        (err, res) => {

            if (err) {
                result(err, null);
                return;
            }

            result(null, res[0]);
        }
    );
};

module.exports = Contact;