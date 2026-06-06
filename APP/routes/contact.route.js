const contact = require("../controllers/contact.controller");

module.exports = app => {

    app.post(
        "/api/contact",
        contact.create
    );

    app.get(
        "/api/contacts",
        contact.findAll
    );

    app.get(
        "/api/contacts/count",
        contact.count
    );

    app.get(
        "/api/contacts/:id",
        contact.findOne
    );

    app.put(
        "/api/contacts/:id",
        contact.update
    );

    app.delete(
        "/api/contacts/:id",
        contact.delete
    );

    app.delete(
        "/api/contacts",
        contact.deleteAll
    );
};