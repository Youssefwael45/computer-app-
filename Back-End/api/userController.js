const connection = require('../db');
// * GET - Retrieve user(s)
exports.getUser = (req, res) => {
    var user_id = req.query.id;
    if (!user_id) {
        return res.status(400).json({ message: "Please enter ID" });
    }
    if (user_id == '%') {
        connection.query("SELECT * FROM user WHERE user_id LIKE ?", [user_id], (err, result, fields) => {
            if (err) {
                console.error("Database Error:", err);
                return res.status(500).json({ message: "Internal Server Error" });
            }
            res.json(result);
            console.log(result);
        });
    }
    else {
        connection.query("SELECT * FROM user WHERE user_id = ?", [user_id], (err, result, fields) => {
            if (err) {
                console.error("Database Error:", err);
                return res.status(500).json({ message: "Internal Server Error" });
            }
            if (!result || result.length === 0) {
                return res.status(400).json({ message: "Oops! That ID number doesn’t seem right. Please double-check and try again." });
            }
            res.json(result);
            console.log(result);
        });
    }
};

// * POST - Create new user
exports.createUser = (req,res) =>{
    console.log("User Post Request Received");
    connection.query("INSERT INTO user (`email`, `password_hash`, `user_type`, `account_status`, `email_verified`, `two_factor_enabled`, `last_login_at`, `last_password_change`, `ip_last_login`, `preferred_language`, `notification_preferences`) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
    [req.body.email, req.body.password_hash, req.body.user_type, req.body.account_status, req.body.email_verified, req.body.two_factor_enabled, req.body.last_login_at, req.body.last_password_change, req.body.ip_last_login, req.body.preferred_language, req.body.notification_preferences],
    (err,result,fields) => {
        if(err) throw err;
        res.json({
            "Status": "OK",
            "Message": "User Added Successfully with Id: " + result.insertId
        });
        console.log("User Added id: "+ result.insertId)
    });
};


// * DELETE - Remove user
exports.deleteUser = (req, res) => {
    var user_id = req.query.id;
    if (!user_id) {
        return res.status(400).json({ message: "Please enter ID" });
    }
    connection.query("DELETE FROM user WHERE user_id = ?", [user_id], (err, result, fields) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({ message: "Internal Server Error" });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        res.json({
            "Status": "OK",
            "Message": "User Id [" + req.query.id + "] deleted successfully"
        });
        console.log("Delete Request Received for User [" + req.query.id + "]");
    })
};

// * PUT - Update user
exports.updateUser = (req, res) => {
    console.log("User PUT Request Received")
    var user_id = req.query.id;
    connection.query("UPDATE user SET `email`= ?, `password_hash`= ?, `user_type`= ?, `account_status`= ?, `email_verified`= ?, `two_factor_enabled`= ?, `last_login_at`= ?, `last_password_change`= ?, `ip_last_login`= ?, `preferred_language`= ?, `notification_preferences`= ? WHERE user_id = ? ",
        [req.body.email, req.body.password_hash, req.body.user_type, req.body.account_status, req.body.email_verified, req.body.two_factor_enabled, req.body.last_login_at, req.body.last_password_change, req.body.ip_last_login, req.body.preferred_language, req.body.notification_preferences, user_id],
        (err, result, fields) => {
            if (err) {
                console.error("Database Error:", err);
                return res.status(500).json({ message: "Internal Server Error" });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
            }
            res.json({
                "Status": "OK",
                "Message": "User Id [" + user_id + "] is Updated Successfully"
            });
            console.log("User Id [" + user_id + "] is Updated Successfully");
        });
};


