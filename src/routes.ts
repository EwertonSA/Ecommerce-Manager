import express from 'express'
import { categoriesController } from './controllers/categoriesController'
import { productController } from './controllers/productController'
import { userController } from './controllers/userController'
import { ensureAuth } from './middlewares/auth'
import { AddressController } from './controllers/addressController'
import { customerController } from './controllers/customerController'
export const router= express.Router()
//Categories
router.get('/categories',categoriesController.index)
router.get('/categories/:id',categoriesController.show)
//products
router.get('/products',ensureAuth,productController.index)
router.get('/products/selled',ensureAuth,productController.bestSelling)
router.get('/products/newest',productController.newest)
router.get('/products/search',ensureAuth,productController.search)
router.get('/products/:id',ensureAuth,productController.show)

router.get('/users/current',ensureAuth,userController.show)
router.put('/users/current',ensureAuth,userController.update)
router.put('/users/current/password',ensureAuth,userController.updatePassword)

router.get('/address',AddressController.index)
router.post('/address',ensureAuth, AddressController.create)
router.get('/address/:id',ensureAuth,AddressController.show)
router.put('/address/:id',ensureAuth,AddressController.update)

router.post('/customer/register',customerController.register)
router.post("/customer/login",customerController.login)

router.post('/auth/register',userController.register)
router.post("/auth/login",userController.login)