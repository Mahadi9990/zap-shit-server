const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const port = process.env.PORT || 3000;


// middleawre

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@cluster0.bn8i44s.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const myDB = client.db("myDB");
    const myColl = myDB.collection("pizzaMenu");

    app.post("/parcel", async (req, res) => {
      const parcel = req.body;
      parcel.createdAt = new Date()
      const result = await myColl.insertOne(parcel);
      res.send(result);
    });
    app.delete("/parcel/:id", async (req, res) => {
      const id = req.params.id;
      const query ={_id : new ObjectId(id)}
      const result = await myColl.deleteOne(query);
      res.send(result);
    });
    app.get("/parcel", async(req, res) => {
      const query = {}
      const {email} =req.query
      const options = {sort :{createdAt : -1}}
      console.log(email)
      if(email){
        query.SenderEmail = email
        console.log(query.email)

      }
      const cursor = myColl.find(query,options)
      const result = await cursor.toArray()
      res.send(result)
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
