import { validationResult } from "express-validator";





export const validate = (request, response, next) => {
  const errors = validationResult(request);

  if (!errors.isEmpty()) {
    return response.status(400).json({
      errors: errors.array(),
    });
  }

  next();
};

export const loginCheckMiddleWare = (request, response, next) => {
  console.log(`${request.method} ${request.originalUrl}`);
  next();
};

export const MovieListMiddleware = (request, response, next) => {
  console.log("Movie List Middleware");
  next();
};