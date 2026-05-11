import { Elysia } from "elysia";

const app = new Elysia().get("/", () => "Hello Elysia").listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

process.on("SIGINT", () => {
  console.log("endind process");
  process.exit(0);
});
