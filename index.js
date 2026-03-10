const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const con = mysql.createConnection({
    host: "sql12.freesqldatabase.com",
    user: "sql12819193",
    password: "QUgYm83XAt",
    database: "sql12819193"
});

app.get("/get", (req,res)=>{

    let data = [req.query.shortform];

    let sql = "select fullform from acronym where shortform = ?";

    con.query(sql,data,(error,response)=>{
        if(error)
            res.send(error);
        else
            res.send(response);
    });

});

app.listen(9000,()=>{console.log("ready @ 9000");});