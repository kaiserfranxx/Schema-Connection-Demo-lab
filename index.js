const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/schema_demo")
.then(() => console.log("Database Connected"))
.catch(err => console.log("Connection Error:", err));

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    }
});

const User = mongoose.model("User", userSchema);

async function insertUser() {
    try {
        const newUser = new User({
            name: "Test Martin",
            email: "mocktest@email.com",
            age: 25
        });
        await newUser.save();
        console.log("User has been successfully inserted.");
    }catch (error) {
        console.log("Insert Error:", error);
    }
}

async function getUsers() {
    try {
        const users = await User.find();
        console.log("Users: ", users);
    }catch (error) {
        console.log("Fetch Error:", error);
    }
}

async function runApp() {
    try {
        await mongoose.connection.asPromise();
        await insertUser();
        await getUsers();
    }catch (err) {
        console.log("App Error:", err);
    }finally {
        mongoose.connection.close();
    }
}

runApp();