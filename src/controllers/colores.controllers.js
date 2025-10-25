import { json } from "express";

export const prueba = (res, req) => {
  console.log("Desde controlador de prueba");
  res.send("Desde el controlador de prueba");
};
