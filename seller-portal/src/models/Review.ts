import mongoose, { Schema, InferSchemaType, model, models } from "mongoose"

const ReviewSchema = new Schema(
  {
    product: { type: String, required: true },
    user: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    date: { type: String, required: true },
  },
  { timestamps: true }
)

export type ReviewDoc = InferSchemaType<typeof ReviewSchema>

export default (models.Review as mongoose.Model<ReviewDoc>) || model<ReviewDoc>("Review", ReviewSchema)
