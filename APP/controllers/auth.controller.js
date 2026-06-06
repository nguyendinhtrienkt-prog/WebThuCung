const User = require("../models/user.model");

exports.register = (req,res)=>{

    User.create(req.body,(err,data)=>{

        if(err){
            return res.status(500).json({
                success:false
            });
        }

        res.json({
            success:true
        });
    });
};

exports.login = (req,res)=>{

    const {
        usernameOrEmail,
        password
    } = req.body;

    User.login(
        usernameOrEmail,
        (err,data)=>{

            if(err){
                return res.status(500).json({
                    success:false
                });
            }

            if(data.length===0){

                return res.json({
                    success:false
                });
            }

            if(data[0].password!==password){

                return res.json({
                    success:false
                });
            }

            req.session.user=data[0];

            res.json({
                success:true,
                data:data[0]
            });
        }
    );
};

exports.forgotPassword = (req, res) => {
    const { usernameOrEmail } = req.body;

    User.login(usernameOrEmail, (err, data) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Có lỗi xảy ra, vui lòng thử lại sau.'
            });
        }

        if (!data || data.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy tài khoản với email hoặc tên đăng nhập này.'
            });
        }

        res.json({
            success: true,
            password: data[0].password
        });
    });
};

// New: return public-facing user info by username (no password)
exports.getUser = (req, res) => {
    const username = req.params.username;
    if (!username) {
        return res.status(400).json({ success: false, message: 'Missing username' });
    }

    User.login(username, (err, data) => {
        if (err) {
            return res.status(500).json({ success: false });
        }
        if (!data || data.length === 0) {
            return res.status(404).json({ success: false });
        }
        const user = data[0];
        // remove sensitive fields
        delete user.password;
        res.json({ success: true, data: user });
    });
};

exports.updateUser = (req, res) => {
    const username = req.params.username;
    if (!username) {
        return res.status(400).json({ success: false, message: 'Missing username' });
    }

    const { email, password } = req.body;
    const update = {};

    if (email !== undefined) update.email = email;
    if (password !== undefined && password !== "") update.password = password;

    if (Object.keys(update).length === 0) {
        return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    User.updateByUsername(username, update, (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Cập nhật thất bại' });
        }
        res.json({ success: true, data: update });
    });
};