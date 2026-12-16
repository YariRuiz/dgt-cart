import express from "express";
import mongoose from 'mongoose'

const app = express();
const PORT = process.env.PORT || 3000;



mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error MongoDB:', err))

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
