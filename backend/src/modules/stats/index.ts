import { Elysia, t } from "elysia";
import { StatsService } from "./service";

const service = new StatsService();

export const statsController = new Elysia({ prefix: "/stats" })
  .get("/daily", ({ query: { date } }) => service.getDailyStats(date), {
    query: t.Object({
      date: t.String(),
    }),
  });
