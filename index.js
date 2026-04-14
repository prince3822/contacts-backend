import express from "express";
import mongoose from "mongoose";
import cors from "cors";
const app = express();
app.use(express.json());
app.use(cors());
mongoose.connect("mongodb://localhost:27017/contactsDB");
const contactsSchema = mongoose.Schema({
  name: { type: String },
  email: { type: String },
  phone: { type: Number },
});
const contactsModel = mongoose.model("contacts", contactsSchema);
app.post("/", async (req, res) => {
  const body = req.body;
  await contactsModel.create(body);
});
app.get("/", async (req, res) => {
  const response = await contactsModel.find();
  res.json(response);
});
app.delete("/:id", async (req, res) => {
  const id = req.params.id;
  await contactsModel.findByIdAndDelete(id)
});
app.listen(8080, () => {
  console.log("Server Started");
});