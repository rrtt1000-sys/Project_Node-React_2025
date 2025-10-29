const express = require("express")
const verifyJWT = require("../middleware/verifyJWT")
const router = express.Router()

const apartController = require("../controllers/apartController")


router.get('/', apartController.getAllApartments)
router.get('/:id', apartController.getApartmentById)
router.use(verifyJWT)
router.post('/', apartController.createNewApartment)
router.put('/:id', apartController.updateApartment)
router.delete('/:id', apartController.deleteApartment)

module.exports = router