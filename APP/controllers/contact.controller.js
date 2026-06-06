const Contact = require("../models/contact.model");

// Tạo liên hệ mới từ Frontend React
exports.create = (req, res) => {

    const contact = {
        name: req.body.name,
        phone: req.body.phone,
        address: req.body.address,
        email: req.body.email,
        title: req.body.title,
        message: req.body.message
    };

    // Kiểm tra dữ liệu
    if (
        !contact.name ||
        !contact.phone ||
        !contact.email ||
        !contact.message
    ) {
        return res.status(400).json({
            success: false,
            message: "Vui lòng nhập đầy đủ thông tin"
        });
    }

    Contact.create(
        contact,
        (err, data) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Gửi liên hệ thất bại"
                });
            }

            res.json({
                success: true,
                message: "Gửi liên hệ thành công",
                data
            });
        }
    );
};

// Lấy tất cả liên hệ
exports.findAll = (req, res) => {

    Contact.getAll(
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

// Chi tiết liên hệ
exports.findOne = (req, res) => {

    Contact.findById(
        req.params.id,
        (err, data) => {

            if (err) {

                if (err.kind === "not_found") {
                    return res.status(404).json({
                        success: false,
                        message: "Không tìm thấy liên hệ"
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

// Cập nhật liên hệ
exports.update = (req, res) => {

    Contact.updateById(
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

// Xóa liên hệ
exports.delete = (req, res) => {

    Contact.remove(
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

// Xóa toàn bộ liên hệ
exports.deleteAll = (req, res) => {

    Contact.removeAll(
        (err, data) => {

            if (err) {
                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true,
                message: "Đã xóa toàn bộ liên hệ"
            });
        }
    );
};

// Thống kê số lượng liên hệ
exports.count = (req, res) => {

    Contact.count(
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