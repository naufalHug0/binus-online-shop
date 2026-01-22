import express from 'express'
import Product from '../models/Product.js'
import multer from 'multer'
import path from 'path'
import authMiddleware from '../middleware/authMiddleware.js'

const router = express.Router()

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/products/')
    },
    filename: (req, file, cb) => {
        const name = file.originalname.split('.')[0].toLowerCase().replace(/[^a-z0-9]/g, '-');
        
        const ext = path.extname(file.originalname).toLowerCase();
        
        const timestamp = Date.now();
        
        const random = Math.floor(Math.random() * 1000);

        cb(null, `${timestamp}-${random}${ext}`);
    }
})

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype = allowedTypes.test(file.mimetype)
    
    if (extname && mimetype) {
        cb(null, true)
    } else {
        cb(new Error('Only image files are allowed!'))
    }
}

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: fileFilter
})

router.get('/', authMiddleware, async (_, res) => {
    try {
        const products = await Product.find()
        res.json(products)
    } catch (err) {
        res.json({ message: err })
    }
})

router.get('/:productId', authMiddleware, async (req, res) => {
    try {
        const product = await Product.findById(req.params.productId)
        res.json(product)
    } catch (err) {
        res.json({ message: err })
    }
})

router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const product = new Product({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            image: req.file ? req.file.path : null, 
            stock: req.body.stock
        })
        
        const savedProduct = await product.save()
        res.json(savedProduct)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
})

router.patch('/:productId', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const updateData = {
            name: req.body.name,
            price: req.body.price,
            description: req.body.description,
            stock: req.body.stock
        }

        if (req.file) {
            updateData.image = req.file.path
        }
        
        const updatedProduct = await Product.updateOne(
            { _id: req.params.productId },
            { $set: updateData }
        )
        
        res.json(updatedProduct)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
})

router.delete('/:productId', authMiddleware, async (req, res) => {
    try {
        const removedProduct = await Product.deleteOne({ _id: req.params.productId })
        res.json(removedProduct)
    } catch (err) {
        res.json({ message: err })
    }
})

export default router