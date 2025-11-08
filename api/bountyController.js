const connection = require('../db');

// BOUNTY CRUD OPERATIONS

// GET - Retrieve bounty/bounties
exports.getBounty = (req, res) => {
    var bounty_id = req.query.id;
        if (!bounty_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }

    if (bounty_id == '%') {
        // Get all bounties when wildcard is used
        connection.query("SELECT * FROM bounty WHERE bounty_id LIKE ?", [bounty_id], (err, result, fields) => {
            if (err) throw err;
            res.json(result);
            console.log(result);
        });
    } else {
        // Get specific bounty by ID
        connection.query("SELECT * FROM bounty WHERE bounty_id = ?", [bounty_id], (err, result, fields) => {
            // If no rows found, show friendly invalid-ID message instead of returning []
            if (!result || result.length === 0) {
                return res.status(400).json({ message: "Oops! That ID number doesn’t seem right. Please double-check and try again." });
            }
            if (err) throw err;
            res.json(result);
            console.log(result);
        });
    }
};

// POST - Create new bounty
exports.createBounty = (req, res) => {
    console.log("Bounty POST Request Received");
    connection.query(
        "INSERT INTO bounty (`report_id`, `researcher_id`, `program_id`, `organization_id`, `triage_id`, `negotiation_id`, `bounty_amount`, `bonus_amount`, `tax_deduction`, `currency`, `payment_status`, `issued_by`, `notes`) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [
            req.body.report_id, req.body.researcher_id, req.body.program_id, req.body.organization_id, req.body.triage_id,
            req.body.negotiation_id, req.body.bounty_amount, req.body.bonus_amount, req.body.tax_deduction, req.body.currency,
            req.body.payment_status, req.body.issued_by, req.body.notes
        ],
        (err, result, fields) => {
            if (err) throw err;
            res.json({
                "Status": "OK",
                "Message": "Bounty Added Successfully with Id: " + result.insertId
            });
            console.log("Bounty Added id: " + result.insertId)
        });
};

// DELETE - Remove bounty
exports.deleteBounty = (req, res) => {
    var bounty_id = req.query.id;
    if (!bounty_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    connection.query("DELETE FROM bounty WHERE bounty_id = ?", [bounty_id], (err, result, fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        if (err) throw err;
        res.json({
            "Status": "OK",
            "Message": "Bounty Id [" + bounty_id + "] deleted Successfully"
        });
        console.log("Delete Request Received for Bounty [" + bounty_id + "]");
    })
};

// PUT - Update bounty
exports.updateBounty = (req, res) => {
    console.log("Bounty PUT Request Received")
    var bounty_id = req.query.id;
    connection.query(
        "UPDATE bounty SET `report_id`=?, `researcher_id`=?, `program_id`=?, `organization_id`=?, `triage_id`=?, `negotiation_id`=?, `bounty_amount`=?, `bonus_amount`=?, `tax_deduction`=?, `currency`=?, `payment_status`=?, `issued_by`=?, `notes`=? WHERE bounty_id = ?",
        [
            req.body.report_id, req.body.researcher_id, req.body.program_id, req.body.organization_id, req.body.triage_id,
            req.body.negotiation_id, req.body.bounty_amount, req.body.bonus_amount, req.body.tax_deduction, req.body.currency,
            req.body.payment_status, req.body.issued_by, req.body.notes, bounty_id
        ],
        (err, result, fields) => {
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
            if (err) throw err;
            res.json({
                "Status": "OK",
                "Message": "Bounty Id [" + bounty_id + "] is Updated Successfully"
            });
            console.log("Bounty Id [" + bounty_id + "] is Updated Successfully");
        });
};