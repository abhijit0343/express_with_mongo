const mongoose = require("mongoose");
const chat = require("./models/chat.js");

main()
    .then(() => {
        console.log("connection successful");
    })
    .catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

const allChats = [
    {
        from: "VIDYA",
        to: "ABHIJIT",
        msg: "?",
        created_at: new Date() // Generates current timestamp
    },
    {
        from: "Alice",
        to: "Bob",
        msg: "Hey Bob, how is the project going?",
        created_at: new Date() // Generates current timestamp
    },
    {
        from: "Bob",
        to: "Alice",
        msg: "Just finished the Mongoose schema!",
        created_at: new Date()
    },
    {
        from: "Charlie",
        to: "Alice",
        msg: "Don't forget the standup meeting at 10.",
        created_at: new Date()
    },
];

const initDB = async () => {
    await chat.deleteMany({});
    await chat.insertMany(allChats);
    console.log("data was initialized");
};

initDB();
