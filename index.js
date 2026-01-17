const express = require("express");
const users = require("./MOCK_DATA.json");
const app = express();
const port = 5000;
const fs = require("fs");

app.use(express.urlencoded({extended: false}));
app.use(express.json());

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
.post((req, res) => {
    return res.json({ message: `Update user with id ${req.params.id} is pending` });
})
.delete((req, res) => {
    return res.json({ message: `Delete user with id ${req.params.id}` });
});
app.post("/api/user", (req, res) => {
    const body = req.body;
    users.push({id: users.length +1,...body});
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    
        console.log("Body:",body);
    return res.json({ message: "Updated",id: users.length});
    });
    
    
});
app.listen(port, () => console.log("Server is Strated on Port 5000"));
