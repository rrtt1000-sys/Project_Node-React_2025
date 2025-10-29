const User = require("../models/users")

const getFav = async (req, res) => {
    const { id } = req.params
    const user = await User.findById(id).populate('favorites').exec()
    res.json({ fav: user.favorites })
}

const updateFav = async (req, res) => {
    const { id } = req.params
    const { apartId } = req.body
    const user = await User.findById(id).exec()
    user.favorites.push(apartId)
    await user.save()

    const updateUser = await User.findById(id).populate('favorites').exec()
    res.json({ fav: updateUser.favorites })
}

const deleteFav = async (req, res) => {
    const { id } = req.params
    const { apartId } = req.body
    const user = await User.findById(id).exec()
    const fav = user.favorites
    const updated = fav.filter(p => p.toString() !== apartId);
    user.favorites = updated
    await user.save()
    const updateUser = await User.findById(id).populate('favorites').exec()
    res.json({ fav: updateUser.favorites })
}

module.exports = { getFav, updateFav, deleteFav }