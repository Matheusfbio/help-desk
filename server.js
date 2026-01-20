"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
exports.app = (0, express_1.default)();
const port = process.env.PORT || 3000;
exports.app.get("/", (req, res) => {
    res.send("Hello, World!");
});
exports.app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
exports.app.use(body_parser_1.default.json());
exports.app.use((0, cors_1.default)());
//# sourceMappingURL=server.js.map