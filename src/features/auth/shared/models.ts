import { model, Schema } from 'mongoose'

export interface IUserDocument extends Document {
  _id: string
  name: string
  email: string
  password: string
  createdAt?: Date
  updatedAt?: Date
}

export const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  {
    timestamps: true,
  },
)

export const UserModel = model<IUserDocument>('User', UserSchema, 'users')
