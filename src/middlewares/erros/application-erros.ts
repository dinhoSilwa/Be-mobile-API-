const httpStatusCode  = {
  NOT_FOUND: 404,
  UNAUTHORIZED: 402,
  VALUE_ERROR: 400,
  CONFLICTERROR: 409
}

export class CustomApiError extends Error {
  public statusCode: number

  constructor(message: string, statusCode: number) {
    super(message)
    this.statusCode = statusCode
    this.message = message
    
  }
}

export class NOTFOUND extends CustomApiError {
  constructor(message : string){
    super(message, httpStatusCode.NOT_FOUND)
  }
}


export class UNAUTHORIZED extends CustomApiError {
  constructor(message : string){
    super(message, httpStatusCode.UNAUTHORIZED)
  }
}

export class VALUEERROR extends CustomApiError {
  constructor(message : string){
    super(message , httpStatusCode.VALUE_ERROR)
  }
}

export class CONFLICTERROR extends CustomApiError {
  constructor(message: string){
    super(message, httpStatusCode.CONFLICTERROR)
  }
}