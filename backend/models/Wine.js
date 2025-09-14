/** Import mongoose */
const mongoose = require("mongoose")

/** Create a mongoose Schema */
const wineSchema = mongoose.Schema({
    name: { type: String, required: true },
    appellation: { type: String, required: true },
    category: { type: String, required: true },
    quantity: { type: Number, required: false },
    year: { type: Number, required: false },
    meal: { type: String, required: false },
})

/** Model methods converts Schema in usable model */
module.exports = mongoose.model("Wine", wineSchema) /** 'Wine' is the collection name which becomes 'Wines' */

