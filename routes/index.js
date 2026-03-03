const router = require("express").Router()

router.get("/", (req, res) => {
    res.sendFile(__dirname + "/html/index.html")
})

router.get("/services", (req, res) => {
    res.sendFile(__dirname + "/html/services2.html")
})

router.get("/about", (req, res) => {
    res.sendFile(__dirname + "/html/about.html")
})

router.get("/gallery", (req, res) => {
    res.sendFile(__dirname + "/html/gallery.html")
})

router.get("/contact", (req, res) => {
    res.sendFile(__dirname + "/html/contact.html")
})

router.get("/videos", (req, res) => {
    res.sendFile(__dirname + "/html/videos.html")
})

module.exports = router