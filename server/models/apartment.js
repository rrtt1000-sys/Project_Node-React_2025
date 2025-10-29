const mongoose = require("mongoose")
const users = require('./users')
const apartmentschema = new mongoose.Schema({

    cost: {
        type: Number,
        required: true
    },
    region: {
        type: String
    },

    address: {
        type: String
    },
    beds: {
        type: Number,
        required: true
    },
    desc: {
        type: String
    },
    details: [{
        type: String
    }],
    owner: {
        type: mongoose.Types.ObjectId,
        ref: "users",
        required: true
    },
    imgurl: {
        type: String,
        required: true
    },
    rating: {
        type: Number
    }
}, { timestamps: true })
module.exports = mongoose.model("apartment", apartmentschema)