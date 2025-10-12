import express from "express";
import cors from "cors";
import { router as lettersRouter } from "./routes/letters.js";

const app = express();

app.use(
  cors({
    origin: [
      "https://frontend-react-vite.vercel.app",
      "http://localhost:5173",
    ],
    credentials: false,
  })
);

app.use(express.json());
app.use("/letters", lettersRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`Victorian Whisper backend running on port ${PORT}`)
);
