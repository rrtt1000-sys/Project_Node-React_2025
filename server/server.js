require("dotenv").config()
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
console.log("MONGO_URI =", process.env.MONGO_URI);
const corsOption = require("./config/corsOption")
const conecctDB = require("./config/dbconn")
const PORT = process.env.PORT || 5004
const app = express()
conecctDB()
app.use(cors(corsOption))
app.use(express.json())
app.use(express.static("public"))

app.get('/', (req, res) => {
    res.send("Home page")
})
app.use('/api/user', require("./routes/userRoute"))
app.use('/api/apart', require("./routes/apartRoute"))
app.use('/api/auth', require("./routes/authRoute"))
mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server runing on port ${PORT}`))
})
mongoose.connection.on('error', err =>{
    console.log(err)
})

