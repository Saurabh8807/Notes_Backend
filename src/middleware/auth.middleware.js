import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import Note from "../models/note.model.js";

const verifyJWT = asyncHandler(async (req, res, next) => {
  const token =
  req.cookies?.accessToken ||
  req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(401, "Unauthorized request")
    }

    const decode = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findById(decode.id).select(
      "-password -refreshToken"
    );

    if (!user) {
      throw new ApiError(401, 'Not authorized, token failed')
    }


    console.log("verifyJWT passed...");
    req.user = user
    next();
});

const verifyOwnership = asyncHandler(async (req, res, next) => {

  const { id } = req.params;

  const note = await Note.findById(id);

  if (!note) {
    throw new ApiError(404, "Note not found");
  }

  if (note.userId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not allowed to access this note");
  }

  req.note = note;

  next();
});

export default verifyOwnership;

export { verifyJWT, verifyOwnership };
