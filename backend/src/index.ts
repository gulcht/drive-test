import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { applicantController } from "./modules/applicant";
import { statsController } from "./modules/stats";

const app = new Elysia()
  .use(cors({
    origin: "localhost:3000",
    credentials: true,
  }))
  .group("/api", (app) =>
    app
      .use(applicantController)
      .use(statsController)
  )
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

export type App = typeof app;
