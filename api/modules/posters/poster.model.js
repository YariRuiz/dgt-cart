import mongoose from "mongoose";

const posterSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    imagen: { type: String, required: true },
    modalidad: { type: String, required: true },
    lugarFormacion: { type: String, required: true },
    diasFormacion: { type: String },
    horario: { type: String },
    inicioFormacion: { type: String },
    fechaFin: { type: Date, required: true },
    activo: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default mongoose.model("Poster", posterSchema);
