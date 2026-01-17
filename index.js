const express = require("express");
const users = require("./MOCK_DATA.json");
const app = express();
const port = 5000;

// API to get all users
app.get("/user", (req, res) => {
    res.json(users);
}) ;
app.route("/api/user/:id")
.get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
})
.patch((req, res) => {
    return res.json({ message: `Update user with id ${req.params.id}` });
})
.delete((req, res) => {
    return res.json({ message: `Delete user with id ${req.params.id}` });
});
app.post("/api/user", (req, res) => {
    return res.json({ message: "Create a new user" });
});
app.listen(port, () => console.log("Server is Strated on Port 5000"));
