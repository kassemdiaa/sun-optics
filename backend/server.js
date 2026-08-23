require("dotenv").config()
const express = require("express")
const app = express()
const connectdb = require("./scr/config/database")
const cors = require("cors")
const authRoutes = require("./scr/routes/authRoutes")
const productRoutes = require("./scr/routes/productRoutes")
const categoryRoutes = require("./scr/routes/categoryRoutes")
const orderRoutes = require("./scr/routes/orderRoutes")
const cartRoutes = require("./scr/routes/cartRoutes")
const profileRoutes = require("./scr/routes/profileRoutes")
const adminRoutes = require("./scr/routes/adminRoutes")
const reviewRoutes = require("./scr/routes/reviewRoutes")

app.use(cors());
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/categories", categoryRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/cart", cartRoutes)
app.use("/api/profile", profileRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/reviews", reviewRoutes)
app.use("/uploads", express.static("scr/uploads"))
app.use("/assets", express.static("scr/assets"))

connectdb()
app.listen(process.env.PORT, () => {
    console.log(`server runinng on port ${process.env.PORT}`);

})