import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = express.Router()

router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body

        const existingUser = await User.findOne({ email })
        
        if (existingUser) {
            return res.status(400).json({ code: 400, message: 'User already exists' })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
        name,
        email,
        password: hashedPassword
        })

        res.status(201).json({
            code: 201,
            message: 'User registered successfully'
        })

    } catch (error) {
        res.status(500).json({ code: 500, message: error.message })
    }
})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        
        if (!user) {
            return res.status(404).json({ code: 404, message: 'User not found' })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        
        if (!isMatch) {
            return res.status(401).json({ code: 401, message: 'Invalid credentials' })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {
        res.status(500).json({ code: 500, message: error.message })
    }
})

export default router