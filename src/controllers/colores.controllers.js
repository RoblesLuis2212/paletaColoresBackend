import { json } from "express";
import Colores from "../models/colores.js";

export const prueba = (res, req) => {
  console.log("Desde controlador de prueba");
  res.send("Desde el controlador de prueba");
};

export const listarColores = async (req, res) => {
  try {
    //Se obtiene los colores
    const colores = await Colores.find();
    res.status(200).json(colores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al listar los colores" });
  }
};

export const agregarColor = async (req, res) => {
  try {
    const nuevoColor = new Colores(req.body);
    await nuevoColor.save();
    res.status(201).json({ mensaje: "Color agregado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al agregar el color" });
  }
};

export const eliminarColor = async (req, res) => {
  try {
    const colorBuscado = await Colores.findByIdAndDelete(req.params.id);
    if (!colorBuscado) {
      return res
        .status(404)
        .json({ mensaje: "No se encontro el color buscado" });
    }
    res.status(200).json({ mensaje: "Color eliminado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al eliminar el color" });
  }
};

export const editarColor = async (req, res) => {
  try {
    const colorBuscado = await Colores.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    if (!colorBuscado) {
      return res
        .status(400)
        .json({ mensaje: "No se encontro el color buscado" });
    }
    res.status(200).json({ mensaje: "Producto actualizado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al editar el color" });
  }
};

export const obtenerColorID = async (req, res) => {
  try {
    const colorBuscado = await Colores.findById(req.params.id);
    if (!colorBuscado) {
      return res
        .status(400)
        .json({ mensaje: "No se encontro el color buscado" });
    }
    res.status(200).json(colorBuscado);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al obtener el color" });
  }
};
