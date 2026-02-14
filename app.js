import express from "express";
import cookieParser from "cookie-parser";
import routes from "./src/routes/index.routes.js"

const app = express();

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(cookieParser())


app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
  });
});

app.use("/api",routes)

export { app };


