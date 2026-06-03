const express = require('express');
const cors = require ('cors');

let app = express();
app.use(cors());
app.use(express.json())

let port = 3000;

let movies = [{
            "original_title" : "first",
            "vote_average" : 6,
            "release_date" : 2001
        },{
            "original_title" : "second",
            "vote_average" : 7,
            "release_date" : 2007
        },{"original_title" : "third",
            "vote_average" : 8,
            "release_date" : 2009}
    ]
        
app.get('/movies' , function(req,res){
    res.json(movies);
})

app.post('/movies',function(req,res){
    movies.push(req.body);
    console.log(req.body)
    res.json("Movie Added");
})

app.listen(port, function(){
    console.log("Project is Running On:" + port);
})