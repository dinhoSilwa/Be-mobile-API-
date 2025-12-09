import type { NextFunction, Request, Response } from 'express'
import { NOTFOUND, UNAUTHORIZED, type CustomApiError } from './application-erros'

export const ErrorHandler = (
  error: Error & CustomApiError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const message = error.message || ''
  const statusCode = error.statusCode || 500
  const success = error.statusCode >= 400
  const responseOptions = {
    success: !(statusCode >= 400),
    error: {
      message: message,
      details: process.env.NODE_ENV === 'development' ? error.stack : null,
    },
  }

  if (error instanceof NOTFOUND) {
    return res.status(statusCode).json(responseOptions)
  }

  if(error instanceof UNAUTHORIZED){
    return res.status(statusCode).json(responseOptions)
  }

  return res.status(statusCode).json(responseOptions)
}
