import { Types } from "mongoose";
import { INote } from "./models/note.model";

declare global {
  namespace Express {
    interface Request {
      user?: {
        _id: Types.ObjectId;
      };
      note?: INote;
    }
  }
}

export {};
