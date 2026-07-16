use("ecommerace")
// find
// db.products.find({ name: 'Mechanical Keyboard',})
// logic operator
// db.products.find({price:{$gt:1000 ,$lte:3000}})

db.products.find({
    $or: [
        { category: "Electronics" },
        { stock: { $lt: 500 } }
    ]
})