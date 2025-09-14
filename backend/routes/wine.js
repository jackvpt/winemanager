/** Imports */
const express = require("express")
const router = express.Router()
const auth = require("../middleware/auth")
const multer = require("multer")
const winesCtrl = require("../controllers/wines")

/** Set routes */
router.get("/categories", winesCtrl.getCategories)
router.post("/categories",multer().none(), winesCtrl.createCategory)

router.get("/", winesCtrl.getAllWines)
router.post("/",multer().none(), winesCtrl.createWine)
router.put("/:id",multer().none(), winesCtrl.updateWine)
router.delete("/:id", winesCtrl.deleteWine)

module.exports = router