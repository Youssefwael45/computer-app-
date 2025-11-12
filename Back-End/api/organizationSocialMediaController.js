const connection = require('../db');

// ORGANIZATION SOCIAL MEDIA CRUD OPERATIONS

// GET - Retrieve organization social media link(s)
exports.getOrgSocialMedia = (req, res) => {
    var social_id = req.query.id;
        if (!social_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    if (social_id == '%') {
        // Get all social media links when wildcard is used
        connection.query("SELECT * FROM organization_social_media WHERE social_id LIKE ?", [social_id], (err, result, fields) => {
            if (err) throw err;
            res.json(result);
            console.log(result);
        });
    } else {
        // Get specific social media link by ID
        connection.query("SELECT * FROM organization_social_media WHERE social_id = ?", [social_id], (err, result, fields) => {
            if (!result || result.length === 0) {
                return res.status(400).json({ message: "Oops! That ID number doesn’t seem right. Please double-check and try again." });
            }
            if (err) throw err;
            res.json(result);
            console.log(result);
        });
    }
};

// POST - Create new organization social media link
exports.createOrgSocialMedia = (req, res) => {
    console.log("Organization Social Media POST Request Received");
    connection.query("INSERT INTO organization_social_media (`organization_id`, `platform_name`, `url`) VALUES (?,?,?)",
        [req.body.organization_id, req.body.platform_name, req.body.url],
        (err, result, fields) => {
            if (err) throw err;
            res.json({
                "Status": "OK",
                "Message": "Organization Social Media Added Successfully with Id: " + result.insertId
            });
            console.log("Organization Social Media Added id: " + result.insertId)
        });
};

// DELETE - Remove organization social media link
exports.deleteOrgSocialMedia = (req, res) => {
    var social_id = req.query.id;
    if (!social_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    connection.query("DELETE FROM organization_social_media WHERE social_id = ?", [social_id], (err, result, fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        if (err) throw err;
        res.json({
            "Status": "OK",
            "Message": "Organization Social Media Id [" + social_id + "] deleted Successfully"
        });
        console.log("Delete Request Received for Organization Social Media [" + social_id + "]");
    })
};

// PUT - Update organization social media link
exports.updateOrgSocialMedia = (req, res) => {
    console.log("Organization Social Media PUT Request Received")
    var social_id = req.query.id;
    connection.query("UPDATE organization_social_media SET `organization_id`= ?, `platform_name`= ?, `url`= ? WHERE social_id = ? ",
        [req.body.organization_id, req.body.platform_name, req.body.url, social_id],
        (err, result, fields) => {
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
            if (err) throw err;
            res.json({
                "Status": "OK",
                "Message": "Organization Social Media Id [" + social_id + "] is Updated Successfully"
            });
            console.log("Organization Social Media Id [" + social_id + "] is Updated Successfully");
        });
};