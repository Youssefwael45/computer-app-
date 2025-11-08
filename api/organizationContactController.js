const connection = require('../db');
// ORGANIZATION CONTACT CRUD OPERATIONS


// GET - Retrieve organization contact(s)
exports.getOrgContact = (req, res) => {
    // Use contact_id from the new table structure
    var contact_id = req.query.id; 
    if (!contact_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    
    if (contact_id == '%') {
        // Get all contacts when wildcard is used
        connection.query("SELECT * FROM organization_contact WHERE contact_id LIKE ?", [contact_id], (err, result, fields) => {
            if (err) throw err;
            res.json(result);
            console.log(result);
        });
    } else {
        // Get specific contact by ID
        connection.query("SELECT * FROM organization_contact WHERE contact_id = ?", [contact_id], (err, result, fields) => {
            if (!result || result.length === 0) {
                return res.status(400).json({ message: "Oops! That ID number doesn’t seem right. Please double-check and try again." });
            }
            if (err) throw err;
            res.json(result);
            console.log(result);
        });
    }
};

// POST - Create new organization contact
exports.createOrgContact = (req, res) => {
    console.log("Organization Contact POST Request Received");
    connection.query("INSERT INTO organization_contact (`organization_id`, `contact_type`, `value`, `contact_person`, `contact_role`) VALUES (?,?,?,?,?)",
        [req.body.organization_id, req.body.contact_type, req.body.value, req.body.contact_person, req.body.contact_role],
        (err, result, fields) => {
            if (err) throw err;
            res.json({
                "Status": "OK",
                "Message": "Organization Contact Added Successfully with Id: " + result.insertId
            });
            console.log("Organization Contact Added id: " + result.insertId)
        });
};

// DELETE - Remove organization contact
exports.deleteOrgContact = (req, res) => {
    var contact_id = req.query.id;
    if (!contact_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    connection.query("DELETE FROM organization_contact WHERE contact_id = ?", [contact_id], (err, result, fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        if (err) throw err;
        res.json({
            "Status": "OK",
            "Message": "Organization Contact Id [" + contact_id + "] deleted Successfully"
        });
        console.log("Delete Request Received for Organization Contact [" + contact_id + "]");
    })
};

// PUT - Update organization contact
exports.updateOrgContact = (req, res) => {
    console.log("Organization Contact PUT Request Received")
    var contact_id = req.query.id;
    connection.query("UPDATE organization_contact SET `organization_id`= ?, `contact_type`= ?, `value`= ?, `contact_person`= ?, `contact_role`= ? WHERE contact_id = ? ",
        [req.body.organization_id, req.body.contact_type, req.body.value, req.body.contact_person, req.body.contact_role, contact_id],
        (err, result, fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
            if (err) throw err;
            res.json({
                "Status": "OK",
                "Message": "Organization Contact Id [" + contact_id + "] is Updated Successfully"
            });
            console.log("Organization Contact Id [" + contact_id + "] is Updated Successfully");
        });
};