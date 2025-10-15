import mongoose, { Schema, InferSchemaType, model, models } from "mongoose"

const UserSchema = new Schema(
  {
    businessName: { type: String, required: true },
    ownerName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    phone: { type: String, required: true },
  },
  { timestamps: true }
)

export type UserDoc = InferSchemaType<typeof UserSchema>

export default (models.User as mongoose.Model<UserDoc>) || model<UserDoc>("User", UserSchema)
