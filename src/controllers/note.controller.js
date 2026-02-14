import Note from "../models/note.model.js"
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";

export const createNote = asyncHandler(async (req, res) => {

  const { title, body } = req.body;

  if (!title || !title.trim()) {
    throw new ApiError(400, "Title is required");
  }

  if (!body || !body.trim()) {
    throw new ApiError(400, "Body is required");
  }


  if (title.length > 80) {
    throw new ApiError(400, "Title must be less than 80 chars");
  }

  if (body && body.length > 500) {
    throw new ApiError(400, "Body must be less than 500 chars");
  }

  const note = await Note.create({
    title,
    body,
    userId: req.user.id
  });

  return res
    .status(201)
    .json(new ApiResponse(201, note, "Note created successfully"));

});


export const getMyNotes = asyncHandler(async (req, res) => {

  const notes = await Note.find({
    userId: req.user.id
  }).sort({ createdAt: -1 });

  return res
    .status(200)
    .json(new ApiResponse(200, notes, "Notes fetched successfully"));

  });

export const updateNote = asyncHandler(async (req, res) => {

const note = req.note;
const { title, body } = req.body;

if (!title && !body) {
    throw new ApiError(400, "No fields to update");
}

if (title && title.length > 80) {
    throw new ApiError(400, "Title must be less than 80 chars");
}

if (body && body.length > 500) {
    throw new ApiError(400, "Body must be less than 500 chars");
}

note.title = title || note.title;
note.body = body || note.body;

const updatedNote = await note.save();

return res
    .status(200)
    .json(new ApiResponse(200, updatedNote, "Note updated successfully"));

});

export const deleteNote = asyncHandler(async (req, res) => {

  const note = req.note;
  await note.deleteOne();

  return res
    .status(204)
    .json(new ApiResponse(204, null, "Note deleted successfully"));

  });
  