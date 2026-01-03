import express from "express"
import ejs from "ejs"
import { promises as fs } from "fs"
import { title } from "process"

const app = express()
app.use(express.json())

app.use("/css", express.static("css"))
app.use("/img", express.static("img"))
app.use("/js", express.static("js"))
app.use("/lib", express.static("lib"))

let resTable = [
    {
        firstName: "Baron",
        lastName: "Deo",
        email: "baron@email.com",
        country: "USA",
        zip: "123",
        status: "Member"
    },
    {
        firstName: "MuhammadAli",
        lastName: "Raxmonov",
        email: "MuhammadAli1993@gmail.com",
        country: "UZB",
        zip: "017",
        status: "Member"
    },
    {
        firstName: "Umid",
        lastName: "Muhiddinov",
        email: "Umid@gmail.com",
        country: "BAA",
        zip: "456",
        status: "Member"
    }
]

app.get("/", async (req, res) => {
    let data = await fs.readFile("./index.html", "utf-8")
    let newData = ejs.render(data, {
        nameClient: "MuhammadAli"
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.get("/index.html", async (req, res) => {
    let data = await fs.readFile("./index.html", "utf-8")
    let newData = ejs.render(data, {
        nameClient: "MuhammadAli"
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.get("/404.html", async (req, res) => {
    let data = await fs.readFile("./404.html", "utf-8")
    let newData = ejs.render(data, {
        nameClient: "MuhammadAli",
        title: "Error"
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.get("/blank.html", async (req, res) => {
    let data = await fs.readFile("./blank.html", "utf-8")
    let newData = ejs.render(data, {
        nameClient: "MuhammadAli",
        title: "Blank page"
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.get("/chart.html", async (req, res) => {
    let data = await fs.readFile("./chart.html", "utf-8")
    let newData = ejs.render(data, {
        nameClient: "MuhammadAli",
        title: "Charts"
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.get("/signin.html", async (req, res) => {
    let data = await fs.readFile("./signin.html", "utf-8")
    let newData = ejs.render(data, {
        title: "Signin"
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.get("/signup.html", async (req, res) => {
    let data = await fs.readFile("./signup.html", "utf-8")
    let newData = ejs.render(data, {
        title: "Signup"
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.get("/table.html", async (req, res) => {
    let data = await fs.readFile("./table.html", "utf-8")
    let newData = ejs.render(data, {
        nameClient: "MuhammadAli",
        title: "Tables",
        resTable,
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.get("/widget.html", async (req, res) => {
    let data = await fs.readFile("./widget.html", "utf-8")
    let newData = ejs.render(data, {
        nameClient: "MuhammadAli",
        title: "Widgets"
    })
    res.set("Content-Type", "text/html")
    res.send(newData)
})

app.listen(4000, () => {
    console.log("port 4000");
})