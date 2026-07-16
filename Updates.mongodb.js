use("ecommerace")

// db.products.updateOne(
// {
// name:
// "Gaming Laptop" },
// { $set: { price: 500 } }
// )

// many Updates

// db.products.updateMany(
// { category: "Electronics" },
// { $inc: { stock: 10 } }
// )


db.products.updateOne(
{ name: "Wireless Mouse" },
{ $push: { tags: "new" } }
)
