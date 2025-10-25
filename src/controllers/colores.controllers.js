import { json } from "express";

export const prueba = (res, req) => {
  console.log("Desde controlador de prueba");
  res.send("Desde el controlador de prueba");
};

export const listarColores = (req, res) => {
  {
    console.log("Desde controlador listar colores");
    res.send("Desde controlador listar colores");
  }
};

export const agregarColor = (req, res) => {
  console.log("Desde el controlador agregar color");
  res.send("Desde el controlador agregar color");
};

export const eliminarColor = (req, res) => {
  console.log("Desde el controlador eliminar color");
  res.send("Desde el controlador eliminar color");
};

export const editarColor = (req, res) => {
  console.log("Desde el controlador editar color");
  res.send("Desde el controlador editar color");
};
