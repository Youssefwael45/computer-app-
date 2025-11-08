const connection = require('../db');
// * GET - General search across all entities
exports.generalSearch = (req,res) => {  
    const table = req.query.table;  
    const keyword = req.query.keyword;  
    const keyvalue = req.query.keyvalue;  
    const sort = req.query.sort;  
    
    connection.query("SELECT * FROM " + table + " where " + keyword + " = ? order by " + keyword + " " + sort, [keyvalue], function (err, result, fields) {  
        if (!result || result.length === 0) {
                return res.status(400).json({ message: "NOT Found!" });
            }
        if (err) {
            res.json({"Status": "Error", "Message": err});
        }  
        else{  
            res.json(result);  
            console.log(result);  
        }  
    });
    console.log(`Incoming SEARCH Request for table: ${table}`);  
};