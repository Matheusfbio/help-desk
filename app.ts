import express, { Express } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/auth.routes";
import userRoutes from "./src/routes/user.routes";

class App {
  private app: Express;

  constructor() {
    this.app = express();

    this.initMiddlewares();
    this.initRoutes();
  }

  private initMiddlewares() {
    this.app.use(express.json());
    this.app.use(cookieParser());
    this.app.use(
      cors({
        origin: [
          "http://localhost:3000", // your frontend url
          "https://mywebsite.com", // your production url optional
        ],
        methods: ["GET", "POST", "DELETE"],
        credentials: true,
      }),
    );
  }

  private initRoutes() {
    // /api/auth/*
    this.app.use("/api/auth", authRoutes);
    // /api/user/*
    this.app.use("/api/user", userRoutes);
  }

  public start() {
    const port = process.env.PORT || 3001;
    const host = "localhost";

    this.app.listen(port, () => {
      console.log(`server is running on http://${host}:${port}`);
    });
  }
}

export default App;
