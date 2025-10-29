const mongoose = require("mongoose")
const apartment = require("./apartment")
const userschema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,

    },
    email: {
        type: String,
        required: true
    },
    favorites: [{
        type: mongoose.Types.ObjectId,
        ref: "apartment"
    }],


}, {
    timestamps: true
})
module.exports = mongoose.model("users", userschema)