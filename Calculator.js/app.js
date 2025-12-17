const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.post("/calculate-bmi", (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
    return res.send("<h2>Invalid input</h2><a href='/'>Back</a>");
  }

  const bmi = (weight / (height * height)).toFixed(2);
  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "blue";
  } else if (bmi < 24.9) {
    category = "Normal";
    color = "green";
  } else if (bmi < 29.9) {
    category = "Overweight";
    color = "orange";
  } else {
    category = "Obese";
    color = "red";
  }

  res.send(`
    <div style="text-align:center">
      <h1>Your BMI</h1>
      <h2 style="color:${color}">${bmi}</h2>
      <h3 style="color:${color}">${category}</h3>
      <a href="/">Calculate again</a>
    </div>
  `);
});

app.listen(PORT, () => {
  console.log("Server started on http://localhost:3000");
});
