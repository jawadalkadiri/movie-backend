const express = require('express');

let app = express();

let port = 3000;

app.get('/movies' , function(req,res){
    let array = [{
        "title" : "first",
        "rating" : 6,
        "year" : 2001
    },{
        "title" : "second",
        "rating" : 7,
        "year" : 2007
    },{"title" : "third",
        "rating" : 8,
        "year" : 2009}]

    res.json(array);
})

app.listen(port, function(){
    console.log("Project is Running On:" + port);
})