import { app } from "../../../server";
import { authenticate } from "../authenticate";
import { authorize } from "../authorize";

app.post("/users", authenticate, authorize(["ADMIN"]), (req, res) => {
  res.json({ message: "User created" });
});

export { app };
