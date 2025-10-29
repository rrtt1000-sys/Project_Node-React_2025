const Apartment = require("../models/apartment")
// const users = require("../models/users")

//get
const getAllApartments = async (req, res) => {
    const apartments = await Apartment.find().lean()
    if (!apartments?.length) {
        return res.status(400).json({ message: 'No apartments found' })
    }
    res.json(apartments)

}
const getApartmentById = async (req, res) => {
    const { id } = req.params
    const apartment = await Apartment.findById(id).populate('owner').lean();
    if (!apartment) {
        return res.status(400).json({ message: 'No apartment found' })
    }
    res.json(apartment)
}
//create
const createNewApartment = async (req, res) => {
    const { cost, region, address, beds, owner, desc, details, imgurl, rating} = req.body
    if (!cost || !beds || !imgurl || !address) {
        return res.status(400).json({ message: 'Fields are required' })
    }
    const apartment = await Apartment.create({cost, region, address, beds, desc, details, owner, imgurl, rating})
    if(apartment)
        return res.status(200).json({massage: 'New apartment created'})
    else
        return res.status(201).json({massage: 'Invalid apartment'})
}
//update
const updateApartment = async (req, res) => {
    const {id} = req.params
    const {cost, region, address, beds, desc, details , imgurl, rating} = req.body
    if (!id) {
        return res.status(400).json({ message: 'id are required' })
    }

    const apartment = await Apartment.findById(id).exec()

    if (!apartment) {
        return res.status(400).json({ message: 'apartment not found' })
    }
    if(cost) apartment.cost = cost
    if(region) apartment.region = region
    if(address) apartment.address = address
    if(beds) apartment.beds = beds
    if(desc) apartment.desc = desc
    if(details.length !== 0) apartment.details = details
    if(imgurl) apartment.imgurl = imgurl
    if(rating) apartment.rating = rating
    const updatedApartment = await apartment.save()
    res.json(`'${updatedApartment.id}' updated`)

}
//delete
const deleteApartment = async (req, res) => {
    const { id } = req.params
    if(!id){
        return res.status(400).json({massage: "Filed is required"})
    }

    const apartment = await Apartment.findById(id).exec()
    if(!apartment){
        return res.status(400).json({massage: "apartment not found"})
    }

    const result = await apartment.deleteOne()
    res.json(`apartment ID ${id} deleted`)
}

module.exports = { getAllApartments, getApartmentById,updateApartment, createNewApartment, deleteApartment }