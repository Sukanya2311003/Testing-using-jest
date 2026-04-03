const express= require('express');
const validatioRules= require('./middlewares/validation.middleware');
const app= express();

app.get("/", (req, res)=>{
    res.status(200).json({message: "Hello World"});

})
app.post("/register", validatioRules.registerUserValidationRules, (req, res) => {
  const { username, email, password } = req.body;
  res.status(201).json({ message: "User registered successfully", user: { username, email } });
});

module.exports= app;
// jest is used to test the code and functionality 
// it checks whther the created apis are sending requestsand responses correctly or not