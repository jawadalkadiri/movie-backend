const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    original_title: String,
    vote_average: Number,
    release_date: Number
})

const Movie = mongoose.model('Movie',schema);

module.exports = Movie;