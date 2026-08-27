const express = require("express");

const app = express();
const port = 3000;

app.use(express.json());

app.post("/api/users", (req, res) => {
  const { name, age } = req.body ?? {};

  if (name === undefined || age === undefined) {
    return res.status(400).json({
      error: "name and age are required"
    });
  }

  const user = {
    id: crypto.randomUUID(),
    name,
    age
  };

  return res.status(201).json(user);
});

app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
