import Elysia from "elysia";

const app = new Elysia().get("/", () => "Hello, World!").listen(3000);

console.log("Server running on http://localhost:3000");
