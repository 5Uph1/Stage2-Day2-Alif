import express from "express";
import { getProducts, getProduct, updateProduct, createProduct, deleteProduct } from '../controllers/product-controller'

export const router = express.Router()

router.get('/products', getProducts)
router.get('/product/:id', getProduct)
router.post('/product/:id', updateProduct)
router.post('/products', createProduct)
router.post('/product/delete/:id', deleteProduct)