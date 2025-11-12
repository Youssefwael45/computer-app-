const connection = require('../db');
// * GET - Retrieve program(s)
exports.getProgram  =(req,res) =>{
    var program_id = req.query.id;
    if (!program_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    if(program_id == '%'){
        // Get all programs when wildcard is used
        connection.query("SELECT * FROM program WHERE program_id LIKE ?", [program_id], (err, result, fields) =>{
            if(err) throw err;
            res.json(result);
            console.log(result);
        });       
    }
    else{
        // Get specific program by ID
        connection.query("SELECT * FROM program WHERE program_id = ?", [program_id], (err, result, fields) =>{
            if (!result || result.length === 0) {
                return res.status(400).json({ message: "Oops! That ID number doesn’t seem right. Please double-check and try again." });
            }
            if(err) throw err;
            res.json(result);
            console.log(result);
        });
    }
};

// * POST - Create new program
exports.createProgram = (req,res) =>{
    console.log("Program Post Request Received");
    connection.query("INSERT INTO program (`organization_id`, `owner_id`, `program_name`, `program_slug`, `description`, `policy`, `reward_policy`, `min_reward`, `max_reward`, `currency`, `submission_limit_per_day`, `status`, `visibility`, `is_negotiation_enabled`, `requires_nda`, `launch_date`, `closed_at`, `tags`) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
    [req.body.organization_id, req.body.owner_id, req.body.program_name, req.body.program_slug, req.body.description, req.body.policy, req.body.reward_policy, req.body.min_reward, req.body.max_reward, req.body.currency, req.body.submission_limit_per_day, req.body.status, req.body.visibility, req.body.is_negotiation_enabled, req.body.requires_nda, req.body.launch_date, req.body.closed_at, req.body.tags], 
    (err,result,fields) => {
        if(err) throw err;
        res.json({
            "Status": "OK",
            "Message": "Program Added Successfully with Id: " + result.insertId
        });
        console.log("Program Added id: "+ result.insertId)
    });
};

// * DELETE - Remove program
exports.deleteProgram = (req,res) => {
    var program_id = req.query.id;
    if (!program_id) {
        // missing id -> treat as invalid input
        return res.status(400).json({ message: "Please enter ID" });
    }
    connection.query("DELETE FROM program WHERE program_id = ?",[program_id], (err,result,fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        res.json({
            "Status": "OK",
            "Message": "Program Id ["+req.query.id+"] deleted Successfully"
        });
        console.log("Delete Request Received for Program ["+req.query.id+"] received");
    })
};

// * PUT - Update program
exports.updateProgram = (req,res) => {
    console.log("Program PUT Request Received")
    var program_id = req.query.id;
    connection.query("UPDATE program SET `organization_id`= ?, `owner_id`= ?, `program_name`= ?, `program_slug`= ?, `description`= ?, `policy`= ?, `reward_policy`= ?, `min_reward`= ?, `max_reward`= ?, `currency`= ?, `submission_limit_per_day`= ?, `status`= ?, `visibility`= ?, `is_negotiation_enabled`= ?, `requires_nda`= ?, `launch_date`= ?, `closed_at`= ?, `tags`= ? WHERE program_id = ? ", 
    [req.body.organization_id, req.body.owner_id, req.body.program_name, req.body.program_slug, req.body.description, req.body.policy, req.body.reward_policy, req.body.min_reward, req.body.max_reward, req.body.currency, req.body.submission_limit_per_day, req.body.status, req.body.visibility, req.body.is_negotiation_enabled, req.body.requires_nda, req.body.launch_date, req.body.closed_at, req.body.tags, program_id], 
    (err,result,fields) => {
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "No record found with that ID. Please double-check and try again." });
        }
        if(err) throw err;
        res.json({
            "Status":"OK", 
            "Message":"Program Id ["+program_id+ "] is Updated Successfully"
            });
        console.log("Program Id ["+ program_id+"] is Updated Successfully");
    } );
};
