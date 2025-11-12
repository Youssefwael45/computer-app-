const connection = require('../db');

// * GET - Login authentication
exports.login = (req,res) => { 
    connection.query("SELECT * FROM user where email = ? and password_hash = ?", 
    [req.query.email, req.query.password_hash], function (err, result, fields) { 
        if (err) {
            res.json({"Status": "Error","Message": err});
        } 
        else{ 
            if (result.length == 0){ 
                res.json({"Status": "Error","Message": "Authentication Failed, Check email or password ...!!!"}); 
                console.log(result); 
            } 
            else{ 
                res.json({"Status": "OK","Message": "Logged In Successfully"}); 
                console.log(result); 
            } 
        }
    }); 
    console.log (`Incoming LOGIN Request`); 
};