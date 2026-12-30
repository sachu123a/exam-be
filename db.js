const mongoose = require('mongoose')

mongoose.connect(process.env.MONGO_CONNECTION)
.then(() => {
    console.log('MongoDB connected successfully')
})
.catch((error) => {
    console.log(error)
})