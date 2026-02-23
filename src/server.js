import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  }),
);

app.get("/", (req, res) => {
  res.status(200).json({
    status: 200,
    message: "Server is running",
  });
});

const port = 9000;
const host = "localhost";

app.listen(port, host, () => {
  console.log(`Server run at http://${host}:${port}`);
});
