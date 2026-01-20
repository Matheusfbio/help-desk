"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const server_1 = require("../../../server");
Object.defineProperty(exports, "app", { enumerable: true, get: function () { return server_1.app; } });
const authenticate_1 = require("../authenticate");
const authorize_1 = require("../authorize");
server_1.app.post("/users", authenticate_1.authenticate, (0, authorize_1.authorize)(["ADMIN"]), (req, res) => {
    res.json({ message: "User created" });
});
//# sourceMappingURL=userAuthentication.js.map