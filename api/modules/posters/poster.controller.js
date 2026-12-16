import Poster from "./poster.model.js";

export const getPosters = async (req, res) => {
  const posters = await Poster.find({ activo: true });
  res.json(posters);
};

export const createPoster = async (req, res) => {
  const poster = new Poster({...req.body, imagen: req.file?.filename});
  await poster.save();
  res.status(201).json(poster);
};

export const updatePoster = async (req, res) => {
  const poster = await Poster.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(poster);
};

export const deletePoster = async (req, res) => {
  await Poster.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Póster eliminado" });
};
