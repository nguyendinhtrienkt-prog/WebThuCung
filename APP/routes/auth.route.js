const auth = require("../controllers/auth.controller");

module.exports = app => {

    app.post(
        "/api/register",
        auth.register
    );

    app.post(
        "/api/login",
        auth.login
    );

    app.post(
        "/api/forgot-password",
        auth.forgotPassword
    );

    // Get user info by username (public-safe)
    app.get(
        "/api/user/:username",
        auth.getUser
    );

    // Update user info by username
    app.put(
        "/api/user/:username",
        auth.updateUser
    );

};