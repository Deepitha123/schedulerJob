const express = require("express");
const dotenv = require("dotenv").config();
const port = process.env.PORT || 5001;


const app = express();
app.use(express.json());
// require("./scheduler1");
// require("./scheduler2");
require("./scheduler3");
app.listen(port, () => {
    console.log("Server running at port : ", port);
});


