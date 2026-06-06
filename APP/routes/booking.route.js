const booking = require("../controllers/booking.controller");

module.exports = app => {

    app.post(
        "/api/bookings",
        booking.create
    );

    app.get(
        "/api/bookings",
        booking.findAll
    );

    app.get(
        "/api/bookings/count",
        booking.count
    );

    app.get(
        "/api/bookings/:id",
        booking.findOne
    );

    app.put(
        "/api/bookings/:id",
        booking.update
    );

    app.patch(
        "/api/bookings/:id/status",
        booking.updateStatus
    );

    app.delete(
        "/api/bookings/:id",
        booking.delete
    );
};