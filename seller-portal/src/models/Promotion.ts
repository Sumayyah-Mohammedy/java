import mongoose, { Schema, InferSchemaType, model, models } from "mongoose"

const PromotionSchema = new Schema(
  {
    title: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    type: { type: String, enum: ["percent", "flat"], default: "percent" },
    value: { type: Number, required: true },
    start: { type: String, required: true },
    end: { type: String, required: true },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export type PromotionDoc = InferSchemaType<typeof PromotionSchema>

export default (models.Promotion as mongoose.Model<PromotionDoc>) || model<PromotionDoc>("Promotion", PromotionSchema)
