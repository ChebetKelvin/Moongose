// ==========================
// Import dependencies
// ==========================
const mongoose = require("mongoose");
require("dotenv").config();

// ==========================
// Connect to MongoDB
// ==========================
// Using .env to keep connection URI private
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ Connection error:", err));

// Step 1: Create Schema

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

// Create Model
const Person = mongoose.model("Person", personSchema);

// Step 2: Create and Save a Record

const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Alice",
    age: 25,
    favoriteFoods: ["Pizza", "Pasta"],
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person saved:", data);
    done(null, data);
  });
};

// Step 3: Create Many Records

const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    console.log("✅ Many people created:", people);
    done(null, people);
  });
};

// Step 4: Find by Name

const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found by name:", data);
    done(null, data);
  });
};

// Step 5: Find One by Favorite Food

const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found one by food:", data);
    done(null, data);
  });
};

// Step 6: Find by ID

const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.error(err);
    console.log("✅ Found by ID:", data);
    done(null, data);
  });
};

// Step 7: Classic Update (Find → Edit → Save)

const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);

    person.favoriteFoods.push("hamburger"); // Add food
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Updated with hamburger:", updatedPerson);
      done(null, updatedPerson);
    });
  });
};

// Step 8: Update with findOneAndUpdate

const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 }, // Update age to 20
    { new: true }, // Return updated document
    (err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Age updated:", updatedPerson);
      done(null, updatedPerson);
    }
  );
};

// Step 9: Delete with findByIdAndRemove

const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return console.error(err);
    console.log("✅ Person removed:", removedDoc);
    done(null, removedDoc);
  });
};

// Step 10: Delete Many

const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("✅ Removed all Marys:", result);
    done(null, result);
  });
};

// Step 11: Chain Query Helpers

const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 }) // Sort ascending by name
    .limit(2) // Limit to 2 results
    .select("-age") // Hide age field
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("✅ Query Chain Result:", data);
      done(null, data);
    });
};
