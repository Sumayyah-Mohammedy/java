import mongoose, { Schema, InferSchemaType, model, models } from "mongoose"

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    sku: { type: String, required: true, index: true },
    tags: [{ type: String }],
    available: { type: Boolean, default: true },
    images: [{ type: String }],
  },
  { timestamps: true }
)

export type ProductDoc = InferSchemaType<typeof ProductSchema>

export default (models.Product as mongoose.Model<ProductDoc>) || model<ProductDoc>("Product", ProductSchema)
