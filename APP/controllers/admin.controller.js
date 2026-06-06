const User = require("../models/user.model");
const Booking = require("../models/booking.model");
const Contact = require("../models/contact.model");

// Middleware kiểm tra đăng nhập admin
exports.checkAdmin = (req, res, next) => {

    if (!req.session.user) {
        return res.redirect("/admin/login");
    }

    next();
};

// Trang đăng nhập Admin
exports.loginPage = (req, res) => {
    res.render("admin/login");
};

// Xử lý đăng nhập Admin
exports.login = (req, res) => {

    const { username, password } = req.body;

    User.login(
        username,
        (err, data) => {

            if (err || data.length === 0) {
                return res.render(
                    "admin/login",
                    {
                        error: "Sai tài khoản hoặc mật khẩu"
                    }
                );
            }

            const user = data[0];

            if (
                user.password !== password ||
                user.role !== "admin"
            ) {
                return res.render(
                    "admin/login",
                    {
                        error: "Không có quyền truy cập"
                    }
                );
            }

            req.session.user = user;

            res.redirect("/admin");
        }
    );
};

// Đăng xuất
exports.logout = (req, res) => {

    req.session.destroy(() => {
        res.redirect("/admin/login");
    });
};

// Dashboard
exports.dashboard = (req, res) => {
    User.getAll((err1, users) => {
        Booking.getAll((err2, bookings) => {
            Contact.getAll((err3, contacts) => {
                // Đảm bảo truyền totalContacts ở đây
                res.render("admin/dashboard", {
                    totalUsers: users ? users.length : 0,
                    totalBookings: bookings ? bookings.length : 0,
                    totalContacts: contacts ? contacts.length : 0, // Dòng này quan trọng
                    user: req.session.user,
                    recentBookings: bookings ? bookings.slice(0, 5) : []
                });
            });
        });
    });
};




// Duyệt lịch đặt
exports.approveBooking = (req, res) => {

    Booking.updateStatus(
        req.params.id,
        "Đã duyệt",
        (err, data) => {

            res.redirect("/admin/bookings");
        }
    );
};

// Hủy lịch đặt
exports.cancelBooking = (req, res) => {

    Booking.updateStatus(
        req.params.id,
        "Đã hủy",
        (err, data) => {

            res.redirect("/admin/bookings");
        }
    );
};

// Xóa booking
exports.deleteBooking = (req, res) => {

    Booking.remove(
        req.params.id,
        (err, data) => {

            res.redirect("/admin/bookings");
        }
    );
};

// Xóa contact
exports.deleteContact = (req, res) => {

    Contact.remove(
        req.params.id,
        (err, data) => {

            res.redirect("/admin/contacts");
        }
    );
};

exports.users = (req, res) => {

    User.getAll((err, data) => {

        if(err){
            return res.redirect("/admin");
        }

        res.render(
            "admin/users",
            {
                users: data,
                user: req.session.user
            }
        );

    });

};

exports.bookings = (req, res) => {

    Booking.getAll((err, data) => {

        if(err){
            return res.redirect("/admin");
        }

        res.render(
            "admin/bookings",
            {
                bookings: data,
                user: req.session.user
            }
        );

    });

};

exports.contacts = (req, res) => {

    Contact.getAll((err, data) => {

        if(err){
            return res.redirect("/admin");
        }

        res.render(
            "admin/contacts",
            {
                contacts: data,
                user: req.session.user
            }
        );

    });

};

// Xóa user
exports.deleteUser = (req, res) => {

    User.remove(
        req.params.id,
        (err, data) => {
            res.redirect("/admin/users");
        }
    );
};

// Trang sửa user
exports.editUserPage = (req, res) => {

    User.getById(
        req.params.id,
        (err, data) => {
            if (err || !data || data.length === 0) {
                return res.redirect("/admin/users");
            }

            res.render(
                "admin/edit-user",
                {
                    userData: data[0],
                    user: req.session.user
                }
            );
        }
    );
};

// Cập nhật user
exports.updateUser = (req, res) => {

    const { username, email, role } = req.body;

    User.update(
        req.params.id,
        { username, email, role },
        (err, data) => {
            res.redirect("/admin/users");
        }
    );
};

exports.deleteContact = (req, res) => {

    Contact.remove(
        req.params.id,
        (err, data) => {

            res.redirect("/admin/contacts");

        }
    );

};

// Trang tạo user
exports.createUserPage = (req, res) => {

    res.render(
        "admin/create-user",
        {
            user: req.session.user
        }
    );
};

// Xử lý tạo user
exports.createUser = (req, res) => {

    const { username, email, password, role } = req.body;

    const data = {
        username,
        email,
        password,
        role
    };

    User.create(data, (err, dbRes) => {
        res.redirect('/admin/users');
    });
};