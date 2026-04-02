const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true},
        Isbn:{type: String, unique: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author',
        required: true
    },
    status:{type:String,
      enum:["in","out"],
      default:"in"
    },
    borrowedBy:{type: mongoose.Schema.Types.ObjectId, ref: 'student'},
    issuedBy:{type: mongoose.Schema.Types.ObjectId, ref: 'librarian'}, 

    returnDate: {type: Date,default: null},

}, {timestamps: true});

