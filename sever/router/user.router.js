import { Router } from "express";
import { checkSchema, validationResult } from "express-validator";
import { userAddValidation } from "../model/validation/userValidatino.js";
import { User } from "../model/schema/user.mjs";

const userRoute = Router();

userRoute.post(
  "/users",
  //   [
  //     body("name")
  //       .notEmpty()
  //       .withMessage("Name can not be null")
  //       .isLength({ min: 5, max: 20 })
  //       .withMessage(" The length is should be b/n 5-20"),
  //     body("email")
  //       .isEmail()
  //       .withMessage("The email is not valid ")
  //       .notEmpty()
  //       .withMessage("Name can not be null")
  //       .isLength({ min: 5, max: 20 })
  //       .withMessage(" The length is should be b/n 5-20"),
  //   ],
  checkSchema(userAddValidation),
  async (request, response) => {
    const { body } = request;
    console.log("", body);
    const result = validationResult(request);
    const newUser = await User.create(request.body);
    try {
      const newUser = await User.create(request.body);
      response.status(201).json({
        message: " User has been created successfully",
        data: newUser,
      });
    } catch (err) {
      response.status(400).json({
        message: err.message,
      });
    }

    console.log(result);
  },
);
userRoute.post("/api/users/", async (request, response) => {
  const { body } = request;
  const newUser = new User(body);
  console.log(body)
  try {
    const savedUser = await newUser.save();
    return response.status(202).send(newUser);
  } catch (error) {
    console.log(error.message);
    return response.sendStatus(400);
  }
});
export default userRoute;
