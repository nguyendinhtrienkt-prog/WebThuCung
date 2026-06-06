module.exports = app => {
    require('./auth.route')(app);
    require('./contact.route')(app);
    require('./booking.route')(app);
    require('./admin.route')(app);
    require('./web.route')(app);
}