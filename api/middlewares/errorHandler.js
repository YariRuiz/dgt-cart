import { unlink } from "node:fs/promises";


export const errorHandler = async(err, req, res, next) => {

  if (req.file) {
    await unlink(req.file.path).catch(console.error);
  }
  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }

  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
};
