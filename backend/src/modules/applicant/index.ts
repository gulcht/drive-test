import { Elysia } from "elysia";
import { ApplicantService } from "./service";
import { CreateApplicantBody, UpdateApplicantBody, GetApplicantsQuery } from "./model";

const service = new ApplicantService();

export const applicantController = new Elysia({ prefix: "/applicants" })
  .get("/", ({ query }) => service.getApplicants(query), {
    query: GetApplicantsQuery,
  })
  .post("/", ({ body }) => service.createApplicant(body), {
    body: CreateApplicantBody,
  })
  .get("/:id", async ({ params: { id }, set }) => {
    const applicant = await service.getApplicantById(id);
    if (!applicant) {
      set.status = 404;
      return "Applicant not found";
    }
    return applicant;
  })
  .patch("/:id", ({ params: { id }, body }) => service.updateApplicant(id, body), {
    body: UpdateApplicantBody,
  })
  .delete("/:id", ({ params: { id } }) => service.deleteApplicant(id));
