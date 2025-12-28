import express from "express";
import Joi from "joi";

const app = express();
app.use(express.json());

let profiles = []; 

// Joi schema
const profileSchema = Joi.object({
  name: Joi.string().required(),
  age: Joi.number().required(),
  email: Joi.string().email().required()
});

app.get("/profiles", (req, res) => {
  res.send(profiles);
});

app.post("/profiles", (req, res) => {
  const { error } = profileSchema.validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  const profile = {
    id: Date.now().toString(36),
    ...req.body
  };

  profiles.push(profile);
  res.send(profile);
});

app.put("/profiles/:id", (req, res) => {
  const { error } = profileSchema.validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  const index = profiles.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).send("Profile not found");

  profiles[index] = { id: req.params.id, ...req.body };
  res.send(profiles[index]);
});

app.delete("/profiles/:id", (req, res) => {
  const index = profiles.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).send("Profile not found");

  profiles.splice(index, 1);
  res.send({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});
