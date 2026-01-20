"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = authorize;
require("../types/express");
function authorize(allowedRoles) {
    return (req, res, next) => {
        const { role } = req.user;
        if (!allowedRoles.includes(role)) {
            return res.status(403).json({ message: "Access denied" });
        }
        next();
    };
}
//# sourceMappingURL=authorize.js.map