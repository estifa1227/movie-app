import mongoose, { model, Schema } from "mongoose";

const userSchema = new Schema({
  name: {
    type: mongoose.Schema.Types.String,
    required: true,
    trim: true,
  },
  email: {
    type: mongoose.Schema.Types.String,
    required: true,
    trim: true,
    unique: true,
  },
  password: {
    type: mongoose.Schema.Types.String,
    required: true,
    trim: true,
  },
  role: {
    type: mongoose.Schema.Types.String,
    required: true,
    enum: ["admin", "user"],
  },
});

export const User = mongoose.model("Users", userSchema);
