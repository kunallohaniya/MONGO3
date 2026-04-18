const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
.then(() =>{
    console.log("connection successful");
})
.catch((err) =>console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

let allChats = [ 
    {
    from:"ram",
    to: "shyam",
    message: "send me your exam sheets",
    created_at: new Date(),
    },
    {
    from:"rahul",
    to: "mannu",
    message: "send me js callbacks",
    created_at: new Date(),
    },
    {
    from:"kunal",
    to: "raju",
    message: "tech me js callbacks",
    created_at: new Date(),
    },
    {
    from:"gaurav",
    to: "rajesh",
    message: "send me today's notes",
    created_at: new Date(),
    }
]

// Chat.insertMany([      
//     {       
//     from:"ram",
//     to: "shyam",
//     msg: "send me your exam sheets",
//     created_at: new Date(),
//  }
// ]);


Chat.insertMany(allChats);