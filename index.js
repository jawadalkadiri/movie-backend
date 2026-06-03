const express = require('express');
const cors = require ('cors');

let app = express();
app.use(cors());

let port = 3000;

app.get('/movies' , function(req,res){
    let array = [{
        "original_title" : "first",
        "vote_average" : 6,
        "release_date" : 2001
    },{
        "original_title" : "second",
        "vote_average" : 7,
        "release_date" : 2007
    },{"original_title" : "third",
        "vote_average" : 8,
        "release_date" : 2009}]

    res.json(array);
})

app.listen(port, function(){
    console.log("Project is Running On:" + port);
})