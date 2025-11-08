const connection = require('../db');

// * GET - Retrieve payment(s)
exports.getPayment  =(req,res) =>{
    var payout_id = req.query.id;
    if (!payout_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    if(payout_id == '%'){
        // Get all payment 
        connection.query("SELECT * FROM payment_payout WHERE payout_id LIKE ?", [payout_id], (err, result, fields) =>{
            if(err) throw err;
            res.json(result);
            console.log(result);
        });       
    }
    else{
        // Get specific payment by ID
        connection.query("SELECT * FROM payment_payout WHERE payout_id = ?", [payout_id], (err, result, fields) =>{
            if (!result || result.length === 0) {
                return res.status(400).json({ message: "Oops! That ID number doesn’t seem right. Please double-check and try again." });
            }
            if(err) throw err;
            res.json(result);
            console.log(result);
        });
    }
};

// * POST - Create new payment
exports.createPayment = (req,res) =>{
    console.log("payment post Request Received");
    if (!req.body.bounty_id || !req.body.amount) {
        return res.status(400).json({
            Status: "Error",
            Message: "Missing required fields: bounty_id or amount"
        });
    }
    connection.query("INSERT INTO payment_payout (`bounty_id`, `researcher_id`, `organization_id`, `amount`, `currency`, `method_id`, `account_details`, `transaction_reference`, `payment_status`, `initiated_by`, `verified_by`, `verified_at`, `notes`, `receipt_file`) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
    [req.body.bounty_id, req.body.researcher_id, req.body.organization_id, req.body.amount, req.body.currency, req.body.method_id, req.body.account_details, req.body.transaction_reference, req.body.payment_status, req.body.initiated_by, req.body.verified_by, req.body.verified_at, req.body.notes, req.body.receipt_file], 
    (err,result,fields) => {
        if(err) throw err;
        res.json({
            "Status": "OK",
            "Message": "Payment Added Successfully with Id: " + result.insertId
        });
        console.log("Payment Added id: "+ result.insertId);
    });
};

// * DELETE - Remove payment
exports.deletePayment = (req,res) => {
    var payout_id = req.query.id;
    if (!payout_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    connection.query("DELETE FROM payment_payout WHERE payout_id = ?",[payout_id], (err,result,fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
         if (err) throw err;
        res.json({
            "Status": "OK",
            "Message": "payment Id ["+req.query.id+"] deleted Successfully"
        });
        console.log("Delete Request Received for payment ["+req.query.id+"] received");
    });
};

// * PUT - Update payment
exports.updatePayment = (req,res) => {
    console.log("Payment PUT Request Received");
    var payout_id = req.query.id;
    connection.query("UPDATE payment_payout SET `bounty_id`= ?, `researcher_id`= ?, `organization_id`= ?, `amount`= ?, `currency`= ?, `method_id`= ?, `account_details`= ?, `transaction_reference`= ?, `payment_status`= ?, `initiated_by`= ?, `verified_by`= ?, `verified_at`= ?, `notes`= ?, `receipt_file`= ? WHERE payout_id = ?", 
    [req.body.bounty_id, req.body.researcher_id, req.body.organization_id, req.body.amount, req.body.currency, req.body.method_id, req.body.account_details, req.body.transaction_reference, req.body.payment_status, req.body.initiated_by, req.body.verified_by, req.body.verified_at, req.body.notes, req.body.receipt_file, payout_id], 
    (err,result,fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        if(err) throw err;
        res.json({
            "Status":"OK", 
            "Message":"Payment Id ["+payout_id + "] is Updated Successfully"
            });
        console.log("Payment Id ["+ payout_id + "] is Updated Successfully");
    });
};
