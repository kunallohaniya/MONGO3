const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override"); 
const ExpressError = require("./ExpressError");

app.set("views",path.join(__dirname, "views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true }));
app.use(methodOverride("_method"));

main()
.then(() =>{
    console.log("connection successful");
})
.catch((err) =>console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

// Index Route
app.get("/chats",async (req, res) =>{
    try {
        let chats = await Chat.find();
    // console.log(chats);
    res.render("index.ejs", { chats });
    } catch(err){
        next(err);
    }
});

// New Route
app.get("/chats/new",(req,res) =>{
    // throw new ExpressError(404,"Page not Found");
    res.render("new.ejs");
});

// Create Route
app.post("/chats", async (req, res, next) => {
    try {
    let {from, to, message} = req.body;
let newChat = new Chat({
    from: from,
    to: to,
    message: message,
    created_at: new Date(),
});

await newChat.save();
res.redirect("/chats");
} catch(err) {
 next(err);
}
});


// newChat
//    .save()
//    .then((res) =>{
//     console.log("chat was saved");
//    })
//    .catch((err) => {
//     console.log(err);
//    });

// NEW = Show Route
app.get("/chats/:id", async(req,res,next) =>{
    try{
        let {id} = req.params;
    let chat = await Chat.findById(id);
    if(!chat) {
    next(new ExpressError(500, "Chat not Found"));
    }
    res.render("edit.ejs",{ chat });
    } catch(err) {
        next(err);
    }
});

// Edit route
app.get("/chats/:id/edit",async(req,res) =>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{ chat });
});

// Update route
app.put("/chats/:id", async(req, res) =>{
    let { id } = req.params;
    let {message: newMsg } = req.body;
    console.log(newMsg);
    let updatedChat = await Chat.findByIdAndUpdate(
        id, 
        { message: newMsg }, 
        { runValidators: true, new: true }
    );

    console.log(updatedChat);
    res.redirect("/chats");
});

// Destroy route
app.delete("/chats/:id", async(req, res) => {
    let{ id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
});

app.get("/",(req, res) => {
    res.send("root is working");
});

// let chat1 = new Chat({
//     from: "ram",
//     to: "shyam",
//     message: "send me your exam sheets",
//     created_at: new Date(),
// });

// chat1.save().then((res) => {
//     console.log(res);
// });

app.get("/",(req,res)=> { 
    res.send("root is working");
});

const handleValidationErr = (err) =>{
    console.log("This was a Validation error.Please follow rules.");
    console.dir(err);
    return err;
}

app.use((err, req, res, next) =>{
    console.log(err.name);
    next(err);
    if(err.name === "ValidationError") {
        err = handleValidationErr(err);
    }
    next(err);
});

// Error Handling Middleware
app.use((err, req, res, next) =>{
    let{ status=500, message="Some Error Occured" } = err;
    res.status(status).send(message);
});

app.listen(8080, () => {
    console.log("Server is listening on port 8080");
});