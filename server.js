require("dotenv").config();
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.log(err));
  const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

const Person = mongoose.model("Person", personSchema);
/* Création d'une personne */
const person = new Person({
  name: "Ahlem",
  age: 20,
  favoriteFoods: ["pizza", "pasta"]
});

/* Sauvegarde */
person.save((err, data) => {
  if (err) console.log(err);
  else console.log("Person saved:", data);
});
const arrayOfPeople = [
  { name: "Ali", age: 25, favoriteFoods: ["couscous"] },
  { name: "Sara", age: 30, favoriteFoods: ["burger"] },
  { name: "John", age: 18, favoriteFoods: ["burritos"] }
];

Person.create(arrayOfPeople, (err, data) => {
  if (err) console.log(err);
  else console.log("Multiple people created:", data);
});
Person.find({ name: "Ali" }, (err, data) => {
  if (err) console.log(err);
  else console.log(data);
});
Person.findOne({ favoriteFoods: "burger" }, (err, data) => {
  if (err) console.log(err);
  else console.log(data);
});
Person.findById("ID_ICI", (err, data) => {
  if (err) console.log(err);
  else console.log(data);
});
Person.findById("ID_ICI", (err, person) => {
  if (err) console.log(err);

  person.favoriteFoods.push("hamburger");

  person.save((err, updated) => {
    if (err) console.log(err);
    else console.log(updated);
  });
});
Person.findOneAndUpdate(
  { name: "Ali" },
  { age: 20 },
  { new: true },
  (err, data) => {
    if (err) console.log(err);
    else console.log(data);
  }
);
Person.findByIdAndRemove("ID_ICI", (err, data) => {
  if (err) console.log(err);
  else console.log("Deleted:", data);
});
Person.remove({ name: "Mary" }, (err, result) => {
  if (err) console.log(err);
  else console.log(result);
});
Person.find({ favoriteFoods: "burritos" })
  .sort("name")
  .limit(2)
  .select("-age")
  .exec((err, data) => {
    if (err) console.log(err);
    else console.log(data);
  });
  