import dotenv from "dotenv";
dotenv.config();

import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

import authRoutes from "./routes/auth.js";
import databaseRoutes from "./routes/database.js";
import userRoutes from "./routes/user";

export const app = express();
const port = process.env.PORT || 3001;

app.use(bodyParser.json());
app.use(express.json());
app.use(cors());

// Swagger setup
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Help Desk API",
      version: "1.0.0",
      description: "Help desk API for client and engineers",
    },
    servers: [
      {
        url: `http://localhost:${port}`,
      },
    ],
  },
  apis: ["./routes/*.ts"],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.get("/", (req, res) => {
  res.send("Welcome to the Help-desk!");
});

// app.use("/jsauth", authRoutes);
app.use("/", databaseRoutes);
app.use("/", userRoutes);

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});
