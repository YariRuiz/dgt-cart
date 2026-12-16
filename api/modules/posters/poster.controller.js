import Poster from "./poster.model.js";
import path from "node:path";
import { unlink } from "node:fs/promises";

export const getPosters = async (req, res) => {
  const posters = await Poster.find({ activo: true });
  res.json(posters);
};

export const createPoster = async (req, res) => {
  const poster = new Poster({ ...req.body, imagen: req.file?.filename });
  await poster.save();
  res.status(201).json(poster);
};

export const updatePoster = async (req, res) => {
  const poster = await Poster.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!poster) {
    return res.status(404).json({ error: "Póster no encontrado" });
  }
  res.json(poster);
};

export const deletePoster = async (req, res) => {
  const poster = await Poster.findByIdAndDelete(req.params.id);
  if (!poster) {
    return res.status(404).json({ error: "Póster no encontrado" });
  }

  const ruta = path.join("uploads", path.basename(poster.imagen));
  await unlink(ruta).catch(console.error);
  res.json({ mensaje: "Póster eliminado" });
};
