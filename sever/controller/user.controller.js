import { User } from "../model/schema/user.mjs";
export const userList = async (request, response) => {
  // console.log(request.headers.cookie);
  if (request.cookies.saron && request.cookies.saron == "") {
    try {
      const userList = await User.find();
      const count = await User.countDocuments();
      response.status(200).send({
        count: count,
        data: userList,
      });
    } catch (error) {
      response.status(500).send({
        message: "Failed to feach users",
        error: error.message,
      });
    }
  }
  response
    .status(403)
    .send({ message: "Sorry you have no  permission on this " });
};
export const addUser = async (request, response) => {
  const { body } = request;
  const newUser = new User(body);

  try {
    const savedUser = await newUser.save();
    return response.status(202).send(newUser);
  } catch (error) {
    console.log(error.message);
    return response.sendStatus(400);
  }
};

export const viewUser = async (request, response) => {
  const userId = request.params.id;
  try {
    const user = await User.findById(userId);
    if (!user) {
      return response.status(404).send({
        message: " User not found",
      });
    }
    response.status(200).send(user);
  } catch (error) {
    response.status(500).send({
      message: "Failed to feach users",
      error: error.message,
    });
  }
};

export const userDelete = async (request, response) => {
  try {
    const userId = request.params.id;
    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return response.status(404).json({
        message: "User not found",
      });
    }
    response.json({
      message: "User has been deleted successfully!",
    });
  } catch (error) {
    response.status(500).send({
      message: "Failed ",
      error: error.message,
    });
  }
};

export const userUpdate = async (request, response) => {
  try {
    const user = await User.findByIdAndUpdate(request.params.id, request.body, {
      //   new: true,
      //   runValidators: true,
    });
    if (!user) {
      return response.status(404).json({
        message: "User not found",
      });
    }
    response.json({
      message: "User has been update successfully!",
    });
  } catch (error) {
    response.status(400).send({
      message: "Failed ",
      error: error.message,
    });
  }
};
