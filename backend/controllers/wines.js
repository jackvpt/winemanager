/** Imports */
const User = require("../models/User")
const Wine = require("../models/Wine")
const Category = require("../models/Category")

const fs = require("fs")

/** GET All Wines */
exports.getAllWines = async (req, res) => {
  try {
    const allWines = await Wine.find()
    res.status(200).json(allWines)
  } catch (error) {
    res.status(400).json({ error: error.message || "Error retrieving wines." })
  }
}

/** GET Categories */
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ rank: 1 })
    res.status(200).json(categories)
  } catch (error) {
    res
      .status(400)
      .json({ error: error.message || "Error retrieving categories." })
  }
}

/** POST New Category */
exports.createCategory = async (req, res) => {
  const categoryObject = req.body

  try {
    const category = new Category({
      ...categoryObject,
    })

    await category.save()
    res.status(201).json({ message: "New category added successfully !" })
  } catch (error) {
    res.status(400).json({ error: error.message || "Error adding category!" })
  }
}

/** POST New Wine */
exports.createWine = async (req, res) => {
  const wineObject = req.body

  try {
    const wine = new Wine({
      ...wineObject,
    })

    await wine.save()
    res.status(201).json(wine)
  } catch (error) {
    res.status(400).json({ error: error.message || "Error adding wine!" })
  }
}

/** PUT Update Wine */
exports.updateWine = async (req, res) => {
  const wineObject = req.body

  try {
    const wine = await Wine.findOne({ _id: req.params.id })

    const updatedWine = await Wine.findByIdAndUpdate(
      req.params.id,
      { ...wineObject, _id: req.params.id },
      { new: true }
    )
    res.status(200).json(updatedWine)
  } catch (error) {
    res.status(401).json({ error })
  }
}

/** DELETE One Wine */
exports.deleteWine = async (req, res) => {
  try {
    await Wine.deleteOne({ _id: req.params.id })
    res.status(200).json({ message: "Wine deleted successfully!" })
  } catch (error) {
    res.status(500).json({ error: error.message || "Error deleting wine!" })
  }
}
