use('cruddb')
console.log(db)
db.createCollection("products")



db.products.insertOne({
  name: "Wireless Mouse",
  price: 799,
  category: "Electronics",
  stock: 100
})
db.products.insertMany([
  { name: "Keyboard", price: 999 },
  { name: "Laptop", price: 50000 }
])

//db.products.find()
db.products.find({},{name:1,price:1})
db.products.updateOne(
    {
name:"Laptop"
},
{$set : {price:48000}}
)
db.products.find()
db.products.find({price:48000})
db.products.deleteOne({ name: "Keyboard" })
db.products.find()
