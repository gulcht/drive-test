import { edenTreaty } from "@elysiajs/eden";

// Bypass nominal Elysia type-matching constraints between backend and frontend node_modules packages
export const api = edenTreaty<any>("http://localhost:3001") as any;
