const db = require("../config/db");

const Booking = {};

// Tạo lịch đặt mới
Booking.create = (newBooking, result) => {
    db.query(
        "INSERT INTO bookings SET ?",
        newBooking,
        (err, res) => {
            if (err) {
                console.log("Create Booking Error:", err);
                result(err, null);
                return;
            }

            result(null, {
                id: res.insertId,
                ...newBooking
            });
        }
    );
};

// Lấy tất cả lịch đặt
Booking.getAll = (result) => {
    db.query(
        "SELECT * FROM bookings ORDER BY id DESC",
        (err, res) => {
            if (err) {
                result(err, null);
                return;
            }

            result(null, res);
        }
    );
};

// Tìm booking theo ID
Booking.findById = (id, result) => {
    db.query(
        "SELECT * FROM bookings WHERE id = ?",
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

// Cập nhật trạng thái booking
Booking.updateStatus = (
    id,
    status,
    result
) => {

    db.query(
        "UPDATE bookings SET status=? WHERE id=?",
        [status, id],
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

// Cập nhật toàn bộ booking
Booking.updateById = (
    id,
    booking,
    result
) => {

    db.query(
        `UPDATE bookings
         SET username=?,
             service=?,
             booking_date=?,
             name=?,
             phone=?,
             email=?,
             note=?,
             status=?
         WHERE id=?`,
        [
            booking.username,
            booking.service,
            booking.booking_date,
            booking.name,
            booking.phone,
            booking.email,
            booking.note,
            booking.status,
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
                ...booking
            });
        }
    );
};

// Xóa booking
Booking.remove = (
    id,
    result
) => {

    db.query(
        "DELETE FROM bookings WHERE id=?",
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

// Đếm tổng số booking
Booking.count = (result) => {

    db.query(
        "SELECT COUNT(*) AS total FROM bookings",
        (err, res) => {

            if (err) {
                result(err, null);
                return;
            }

            result(null, res[0]);
        }
    );
};

module.exports = Booking;