import express, { Express } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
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

    // Swagger setup
    const swaggerOptions = {
      definition: {
        openapi: "3.0.0",
        info: {
          title: "Help Desk API",
          version: "1.0.0",
          description:
            "Complete Help Desk API with authentication, user management, and ticket system",
          contact: {
            name: "Matheus Fabio",
            email: "matheusfabiors@gmail.com",
            url: "https://www.linkedin.com/in/matheus-fabio/",
          },
        },
        servers: [
          {
            url: "http://localhost:3000",
            description: "Development server",
          },
        ],
        components: {
          securitySchemes: {
            cookieAuth: {
              type: "apiKey",
              in: "cookie",
              name: "accessToken",
              description: "JWT token stored in HttpOnly cookie",
            },
          },
        },
        tags: [
          {
            name: "Authentication",
            description: "User authentication endpoints",
          },
          {
            name: "User",
            description: "User management endpoints",
          },
        ],
      },
      apis: ["./src/controllers/*.ts", "./src/routes/*.ts"],
    };

    const swaggerDocs = swaggerJsDoc(swaggerOptions);
    this.app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
  }

  private initRoutes() {
    this.app.get("/", (req, res) => {
      res.json({
        message: "Welcome to Help Desk API",
        documentation: "/api-docs",
        endpoints: {
          auth: "/api/auth",
          user: "/api/user",
        },
      });
    });

    // /api/auth/*
    this.app.use("/api/auth", authRoutes);
    // /api/user/*
    this.app.use("/api/user", userRoutes);
  }

  public start() {
    const port = process.env.PORT || 3000;
    const host = "localhost";

    this.app.listen(port, () => {
      console.log(`server is running on http://${host}:${port}`);
    });
  }
}

export default App;
