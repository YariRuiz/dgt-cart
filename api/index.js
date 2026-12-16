import express from "express";
import mongoose from 'mongoose'

import posterRoutes from './modules/posters/poster.routes.js'
import { errorHandler } from "./middlewares/errorHandler.js";


const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json())
app.use('/uploads', express.static('uploads'))
app.use('/api/posters', posterRoutes)

app.use(errorHandler)

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error MongoDB:', err))

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
