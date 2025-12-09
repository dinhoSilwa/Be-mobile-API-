import type { AuthDataInput, AuthDataOutPut } from "./dtos"

export interface ICreateRepository {
  create(auth: AuthDataInput): Promise<void>
  findByemail(email: string): Promise<AuthDataOutPut | null>
}