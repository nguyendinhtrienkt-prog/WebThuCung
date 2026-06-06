const Booking = require("../models/booking.model");

// Tạo lịch đặt mới từ Frontend React
exports.create = (req, res) => {

    const booking = {
        username: req.body.username,
        service: req.body.service,
        booking_date: req.body.booking_date,
        name: req.body.name,
        phone: req.body.phone,
        email: req.body.email,
        note: req.body.note
    };

    Booking.create(
        booking,
        (err, data) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Tạo lịch thất bại"
                });
            }

            res.json({
                success: true,
                message: "Đặt lịch thành công",
                data
            });
        }
    );
};

// Lấy tất cả lịch đặt
exports.findAll = (req, res) => {

    Booking.getAll(
        (err, data) => {

            if (err) {
                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true,
                data
            });
        }
    );
};

// Chi tiết lịch đặt
exports.findOne = (req, res) => {

    Booking.findById(
        req.params.id,
        (err, data) => {

            if (err) {

                if (err.kind === "not_found") {
                    return res.status(404).json({
                        success: false,
                        message: "Không tìm thấy lịch đặt"
                    });
                }

                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true,
                data
            });
        }
    );
};

// Cập nhật trạng thái
exports.updateStatus = (req, res) => {

    Booking.updateStatus(
        req.params.id,
        req.body.status,
        (err, data) => {

            if (err) {

                if (err.kind === "not_found") {
                    return res.status(404).json({
                        success: false
                    });
                }

                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true,
                message: "Cập nhật trạng thái thành công"
            });
        }
    );
};

// Cập nhật toàn bộ booking
exports.update = (req, res) => {

    Booking.updateById(
        req.params.id,
        req.body,
        (err, data) => {

            if (err) {

                if (err.kind === "not_found") {
                    return res.status(404).json({
                        success: false
                    });
                }

                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true,
                message: "Cập nhật thành công",
                data
            });
        }
    );
};

// Xóa booking
exports.delete = (req, res) => {

    Booking.remove(
        req.params.id,
        (err, data) => {

            if (err) {

                if (err.kind === "not_found") {
                    return res.status(404).json({
                        success: false
                    });
                }

                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true,
                message: "Xóa thành công"
            });
        }
    );
};

// Thống kê tổng booking
exports.count = (req, res) => {

    Booking.count(
        (err, data) => {

            if (err) {
                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true,
                total: data.total
            });
        }
    );
};