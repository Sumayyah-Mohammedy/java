import mongoose, { Schema, InferSchemaType, model, models } from "mongoose"

const OrderSchema = new Schema(
  {
    orderId: { type: String, index: true },
    buyer: { type: String, required: true },
    product: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    amount: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["Pending", "Shipped", "Delivered", "Returned"], default: "Pending" },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

export type OrderDoc = InferSchemaType<typeof OrderSchema>

export default (models.Order as mongoose.Model<OrderDoc>) || model<OrderDoc>("Order", OrderSchema)
