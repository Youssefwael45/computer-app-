const connection = require('../db');

// TRIAGE CRUD OPERATIONS

// GET - Retrieve triage record(s)
exports.getTriage = (req, res) => {
    var triage_id = req.query.id;
    if (!triage_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }

    if (triage_id == '%') {
        // Get all triage records when wildcard is used
        connection.query("SELECT * FROM triage WHERE triage_id LIKE ?", [triage_id], (err, result, fields) => {
            if (err) throw err;
            res.json(result);
            console.log(result);
        });
    } else {
        // Get specific triage record by ID
        connection.query("SELECT * FROM triage WHERE triage_id = ?", [triage_id], (err, result, fields) => {
            if (!result || result.length === 0) {
                return res.status(400).json({ message: "Oops! That ID number doesn’t seem right. Please double-check and try again." });
            }
            if (err) throw err;
            res.json(result);
            console.log(result);
        });
    }
};

// POST - Create new triage record
exports.createTriage = (req, res) => {
    console.log("Triage POST Request Received");
    connection.query(
        "INSERT INTO triage (`report_id`, `reviewer_id`, `status`, `severity_assessed`, `cvss_score_assessed`, `summary`, `recommendation`) VALUES (?,?,?,?,?,?,?)",
        [
            req.body.report_id, req.body.reviewer_id, req.body.status, req.body.severity_assessed,
            req.body.cvss_score_assessed, req.body.summary, req.body.recommendation
        ],
        (err, result, fields) => {
            if (err) throw err;
            res.json({
                "Status": "OK",
                "Message": "Triage record Added Successfully with Id: " + result.insertId
            });
            console.log("Triage record Added id: " + result.insertId)
        });
};

// DELETE - Remove triage record
exports.deleteTriage = (req, res) => {
    var triage_id = req.query.id;
    if (!triage_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    connection.query("DELETE FROM triage WHERE triage_id = ?", [triage_id], (err, result, fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        if (err) throw err;
        res.json({
            "Status": "OK",
            "Message": "Triage record Id [" + triage_id + "] deleted Successfully"
        });
        console.log("Delete Request Received for Triage record [" + triage_id + "]");
    })
};

// PUT - Update triage record
exports.updateTriage = (req, res) => {
    console.log("Triage PUT Request Received")
    var triage_id = req.query.id;
    connection.query(
        "UPDATE triage SET `report_id`=?, `reviewer_id`=?, `status`=?, `severity_assessed`=?, `cvss_score_assessed`=?, `summary`=?, `recommendation`=? WHERE triage_id = ?",
        [
            req.body.report_id, req.body.reviewer_id, req.body.status, req.body.severity_assessed,
            req.body.cvss_score_assessed, req.body.summary, req.body.recommendation, triage_id
        ],
        (err, result, fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
            if (err) throw err;
            res.json({
                "Status": "OK",
                "Message": "Triage record Id [" + triage_id + "] is Updated Successfully"
            });
            console.log("Triage record Id [" + triage_id + "] is Updated Successfully");
        });
};