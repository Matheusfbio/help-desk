import BaseRouter, { RouteConfig } from "./router";
import AuthMiddleware from "../middlewares/auth.middleware";
import UserController from "../controllers/user.controller";

class TicketRoutes extends BaseRouter {
  protected routes(): RouteConfig[] {
    return [
      {
        // get ticket info
        method: "get",
        path: "ticket/info", // api/ticket/info
        middlewares: [AuthMiddleware.authenticateUser],
        handler: UserController.getUser,
      },
      {
        // post tocket info
        method: "post",
        path: "ticket/post", // api/tocket/info
        middlewares: [AuthMiddleware.authenticateUser],
        handler: UserController.getUser,
      },
    ];
  }
}

export default new TicketRoutes().router;
