const express = require('express');
const cors = require ('cors');
const mongoose = require('mongoose');
const Movie = require('./Movie.js');




let app = express();
app.use(cors());
app.use(express.json())

mongoose.connect('mongodb+srv://Jawad:Jawadkadery2.@cluster0.n8yhxce.mongodb.net/?appName=Cluster0')
.then(()=>{console.log("Connect To MongoDb")
})
.catch((error)=>{
    console.log("Error:" + error)
})

let port = 3000;


        
app.get('/movies' , async function(req,res){
    const movies = await Movie.find();
    res.json(movies);
})

app.post('/movies',async function(req,res){
    const newMovie = new Movie(req.body);
    await newMovie.save();
    
    res.json("Movie Added");
})

app.listen(port, function(){
    console.log("Project is Running On:" + port);
})