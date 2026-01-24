import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
import productRoute from './routes/products.js'
import authRoute from './routes/auth.js'

dotenv.config()

const app = express()

app.use('/uploads', express.static('uploads'))

app.use(cors())   

app.use(express.json())     

app.use('/api/auth', authRoute)
app.use('/api/products', productRoute)

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log('Connected to MongoDB')
    const PORT = process.env.PORT || 5001
    app.listen(PORT, () => console.log(`Server Up and Running on port ${PORT}`))
})
.catch(err => console.error('Could not connect to MongoDB', err))