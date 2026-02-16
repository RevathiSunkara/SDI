const express = require("express");
const app = express();

app.use(express.json());// to read json

let users = [
    {id: 1, name: "MB", age: 25 },
    {id: 2, name: "BM", age: 22}
];

//==========CREATE==================
// POST /users
app.post("/users",(req,res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        age: req.body.age
    };
    users.push(newUser);

    res.send(newUser)
});

//=========READ==========
//GET /users
app.get("/users",(req,res) => {
    res.send(users);
});

//GET /userd/:id
app.get("/users/:id",(req,res) => {
    const user = users.find(u => u.id == req.params.id);

    if (user)return res.status(404).send("user not found");

    res.send(user);
});

//=======UPDATE==============
// PUT /users/:id
app.put("/users/:id",(req,res) => {
    const user = users.find (u => u.id == req.params.id);

    if (!user) return res.status(404).send("user not found");

    user.name = req.body.name;
    user.age = req.body.age;

    res.send(user);
});

//========DELETE============
// DELETE /users/:id
app.delete("/users/:id",(req,res) => {
    users = users.filter(u => u.id != req.params.id);
    res.send("user deleted");
});

app.listen(3000,() => {
    console.log("server running on port 3000");
});