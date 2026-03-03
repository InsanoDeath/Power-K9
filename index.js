require("dotenv").config()

const express = require("express")
const app = new express()
// const passport = require("passport")
// const session = require("express-session")
// const flash = require("express-flash")
const path = require("path")
const fs = require("fs")
// const config = require("../../config.json")
// const cookieParser = require("cookie-parser")

// const steamStrategy = require("./strategy/steamStrategy")
// const strategy = new steamStrategy
// strategy.strategystart()


// app.set("view-engine", "ejs")

// ////////MIDDLE WARES
app.use(express.static(path.join(__dirname, "routes", "html")))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
// app.use(cookieParser())
// app.use(passport.initialize())
// app.use(passport.session())
// app.use(flash())
// app.use(session({
//     secret: "ITT",
//     saveUninitialized: false,
//     resave: true
// }))

const routes = fs.readdirSync("./routes").filter(r => r.endsWith(".js"))
for (let route of routes) {
    const authRoute = require(`./routes/${route}`)
    app.use("/", authRoute)
}

app.use((req, res, next) => {
    const err = new Error("Page Not Found")
    err.status = 404
    next(err)
})

app.use((err, req, res, next) => {
    res.status(err.status || 500)

    if (err.status == 404) {
        res.sendFile(__dirname + "/routes/html/404.html")
    } else {
    res.send({ error: err.status, message: err.message })
    }
})

const port = process.env.PORT || 5000
app.listen(port, () => {
    console.log(`Listennig to port ${port} `)
})