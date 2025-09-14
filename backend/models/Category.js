/** Import mongoose */
const mongoose = require("mongoose")

/** Create a mongoose Schema */
const categorySchema = mongoose.Schema({
    rank: { type: Number, required: true },
    name: { type: String, required: true }
})

/** Model methods converts Schema in usable model */
module.exports = mongoose.model("Wine_Categories", categorySchema)

