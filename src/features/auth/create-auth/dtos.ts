export interface AuthDataInput {
  name: string
  email: string
  password: string
}

export interface AuthDataOutPut extends Document {
  name: string
  email: string
  password: string
}

const AuthUser = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  {
    timestamps: true,
  },
)

export const AuthModel = model<AuthDataInput>(
  'authUsers',
  AuthUser,
  'authenticated-users',
)