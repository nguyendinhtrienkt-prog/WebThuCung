console.log("admin.route loaded");

const admin = require("../controllers/admin.controller");

module.exports = app => {

    // Login
    app.get(
        "/admin/login",
        admin.loginPage
    );

    app.post(
        "/admin/login",
        admin.login
    );

    // Logout
    app.get(
        "/admin/logout",
        admin.logout
    );

    // Dashboard
    app.get(
        "/admin",
        admin.checkAdmin,
        admin.dashboard
    );

    // Users
    app.get(
        "/admin/users",
        admin.checkAdmin,
        admin.users
    );

    // Create User
    app.get(
        "/admin/users/create",
        admin.checkAdmin,
        admin.createUserPage
    );

    app.post(
        "/admin/users/create",
        admin.checkAdmin,
        admin.createUser
    );

    // Edit User
    app.get(
        "/admin/users/edit/:id",
        admin.checkAdmin,
        admin.editUserPage
    );

    app.post(
        "/admin/users/edit/:id",
        admin.checkAdmin,
        admin.updateUser
    );

    // Delete User
    app.get(
        "/admin/users/delete/:id",
        admin.checkAdmin,
        admin.deleteUser
    );

    // Bookings
    app.get(
        "/admin/bookings",
        admin.checkAdmin,
        admin.bookings
    );

    // Approve Booking
    app.get(
        "/admin/bookings/approve/:id",
        admin.checkAdmin,
        admin.approveBooking
    );

    // Cancel Booking
    app.get(
        "/admin/bookings/cancel/:id",
        admin.checkAdmin,
        admin.cancelBooking
    );

    // Delete Booking
    app.get(
        "/admin/bookings/delete/:id",
        admin.checkAdmin,
        admin.deleteBooking
    );

    // Contacts
    app.get(
        "/admin/contacts",
        admin.checkAdmin,
        admin.contacts
    );

    // Delete Contact
    app.get(
        "/admin/contacts/delete/:id",
        admin.checkAdmin,
        admin.deleteContact
    );

};