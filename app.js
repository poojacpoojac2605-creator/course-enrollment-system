const { MongoClient } = require("mongodb");
const readline = require("readline");

const uri = "mongodb+srv://Pooja:pooja%40123@microservice.qcnvpdi.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function runCRUDOperations() {
  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas 😊");

    const db = client.db("studentDB");
    const collection = db.collection("students");

    rl.question("Enter name: ", (name) => {
      rl.question("Enter age: ", (age) => {
        rl.question("Enter course: ", async (course) => {
          const newStudent = {
            name,
            age: parseInt(age),
            course
          };

          const result = await collection.insertOne(newStudent);
          console.log("Inserted Student ID:", result.insertedId);

          rl.close();
          await client.close();
          console.log("Connection closed");
        });
      });
    });

  } catch (err) {
    console.log("Error:", err);
    await client.close();
  }
}

runCRUDOperations();
