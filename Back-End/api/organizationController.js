const connection = require('../db');

// ORGANIZATION CRUD OPERATIONS

// * GET - Retrieve organization(s)
exports.getorganization = (req,res) =>{
    var organization_id = req.query.id;
    if (!organization_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    
    if(organization_id == '%'){
        // Get all organizations when wildcard is used
        connection.query("SELECT * FROM organization WHERE organization_id LIKE ?", [organization_id], (err, result, fields) =>{
            if(err) throw err;
            res.json(result);
            console.log(result);
        });       
    }
    else{
        // Get specific organization by ID
        connection.query("SELECT * FROM organization WHERE organization_id = ?", [organization_id], (err, result, fields) =>{
            if (!result || result.length === 0) {
                return res.status(400).json({ message: "Oops! That ID number doesn’t seem right. Please double-check and try again." });
            }
            if(err) throw err;
            res.json(result);
            console.log(result);
        });
    }
};

// * POST - Create new organization
exports.createorganization = (req,res) =>{
    console.log("Organization POST Request Received");
    connection.query("INSERT INTO organization (`owner_user_id`, `name`, `legal_name`, `industry`, `description`, `mission_statement`, `website_url`, `logo`, `country`, `city`, `address`, `tax_id`, `verification_status`, `verification_date`, `is_active`, `reputation_score`, `avg_response_time`, `avg_resolution_time`, `total_reports_received`, `total_reports_resolved`, `total_paid_bounties`, `currency_preference`, `ndas_required`, `public_visibility`, `notes`) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
    [
        req.body.owner_user_id, req.body.name, req.body.legal_name, req.body.industry, req.body.description, req.body.mission_statement, 
        req.body.website_url, req.body.logo, req.body.country, req.body.city, req.body.address, req.body.tax_id, 
        req.body.verification_status, req.body.verification_date, req.body.is_active, req.body.reputation_score, 
        req.body.avg_response_time, req.body.avg_resolution_time, req.body.total_reports_received, req.body.total_reports_resolved, 
        req.body.total_paid_bounties, req.body.currency_preference, req.body.ndas_required, req.body.public_visibility, req.body.notes
    ], 
    (err,result,fields) => {
        if(err) throw err;
        res.json({
            "Status": "OK",
            "Message": "Organization Added Successfully with Id: " + result.insertId
        });
        console.log("Organization Added id: "+ result.insertId)
    });
};

// * DELETE - Remove organization
exports.deleteorganization = (req,res) => {
    var organization_id = req.query.id;
    if (!organization_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    connection.query("DELETE FROM organization WHERE organization_id = ?",[organization_id], (err,result,fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        if (err) throw err;
        res.json({
            "Status": "OK",
            "Message": "Organization Id ["+req.query.id+"] deleted Successfully"
        });
        console.log("Delete Request Received for Organization ["+req.query.id+"] received");
    })
};

// * PUT - Update organization
exports.updateorganization = (req,res) => {
    console.log("Organization PUT Request Received")
    var organization_id = req.query.id;
    connection.query("UPDATE organization SET `owner_user_id`=?, `name`=?, `legal_name`=?, `industry`=?, `description`=?, `mission_statement`=?, `website_url`=?, `logo`=?, `country`=?, `city`=?, `address`=?, `tax_id`=?, `verification_status`=?, `verification_date`=?, `is_active`=?, `reputation_score`=?, `avg_response_time`=?, `avg_resolution_time`=?, `total_reports_received`=?, `total_reports_resolved`=?, `total_paid_bounties`=?, `currency_preference`=?, `ndas_required`=?, `public_visibility`=?, `notes`=? WHERE organization_id = ?", 
    [
        req.body.owner_user_id, req.body.name, req.body.legal_name, req.body.industry, req.body.description, req.body.mission_statement, 
        req.body.website_url, req.body.logo, req.body.country, req.body.city, req.body.address, req.body.tax_id, 
        req.body.verification_status, req.body.verification_date, req.body.is_active, req.body.reputation_score, 
        req.body.avg_response_time, req.body.avg_resolution_time, req.body.total_reports_received, req.body.total_reports_resolved, 
        req.body.total_paid_bounties, req.body.currency_preference, req.body.ndas_required, req.body.public_visibility, 
        req.body.notes, organization_id
    ], 
    (err,result,fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        if(err) throw err;
        res.json({
            "Status":"OK", 
            "Message":"Organization Id ["+organization_id+ "] is Updated Successfully"
            });
        console.log("Organization Id ["+ organization_id+"] is Updated Successfully");
    } );
};