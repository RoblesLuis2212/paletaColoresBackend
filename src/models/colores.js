import mongoose, { mongo } from "mongoose";
import { Schema } from "mongoose";

const coloresSchema = new Schema(
  {
    nombreColor: {
      type: String,
      minLength: 3,
      maxLength: 12,
      required: true,
      unique: true,
    },
    codigo_hex: {
      type: String,
      match: /^#([0-9A-Fa-f]{3}){1,2}$/,
      // unique: true,
    },
  },
  {
    timestamps: true,
  }
);

coloresSchema.index(
  { codigo_hex: 1 },
  {
    unique: true,
    partialFilterExpression: { codigo_hex: { $exists: true, $ne: null } },
  }
);

const Colores = mongoose.model("color", coloresSchema);

export default Colores;
