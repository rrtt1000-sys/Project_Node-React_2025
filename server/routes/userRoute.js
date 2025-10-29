const express = require("express")
const router = express.Router()
const userController = require("../controllers/userController")

router.get('/:id', userController.getFav)
router.put('/:id', userController.updateFav)
router.delete('/:id', userController.deleteFav)


module.exports = router
