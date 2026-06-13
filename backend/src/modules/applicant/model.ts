import { t } from "elysia";

export const CreateApplicantBody = t.Object({
  firstName: t.String({ minLength: 1 }),
  lastName: t.String({ minLength: 1 }),
  physicalTest: t.Nullable(
    t.Object({
      colorBlindness: t.Boolean(),
      longSightedness: t.Boolean(),
      astigmatism: t.Boolean(),
      response: t.Boolean(),
    })
  ),
  theoryTest: t.Nullable(
    t.Object({
      trafficSigns: t.Numeric({ minimum: 0, maximum: 50 }),
      roadLines: t.Numeric({ minimum: 0, maximum: 50 }),
      givingWay: t.Numeric({ minimum: 0, maximum: 50 }),
    })
  ),
  practicalTest: t.Nullable(
    t.Union([t.Literal("pass"), t.Literal("fail")])
  ),
});

export const UpdateApplicantBody = t.Object({
  firstName: t.Optional(t.String({ minLength: 1 })),
  lastName: t.Optional(t.String({ minLength: 1 })),
  physicalTest: t.Nullable(
    t.Object({
      colorBlindness: t.Boolean(),
      longSightedness: t.Boolean(),
      astigmatism: t.Boolean(),
      response: t.Boolean(),
    })
  ),
  theoryTest: t.Nullable(
    t.Object({
      trafficSigns: t.Numeric({ minimum: 0, maximum: 50 }),
      roadLines: t.Numeric({ minimum: 0, maximum: 50 }),
      givingWay: t.Numeric({ minimum: 0, maximum: 50 }),
    })
  ),
  practicalTest: t.Nullable(
    t.Union([t.Literal("pass"), t.Literal("fail")])
  ),
});

export const GetApplicantsQuery = t.Object({
  page: t.Optional(t.Numeric({ default: 1 })),
  limit: t.Optional(t.Numeric({ default: 10 })),
  search: t.Optional(t.String({ default: "" })),
  date: t.Optional(t.String({ default: "" })),
  status: t.Optional(t.String({ default: "all" })),
});

export type CreateApplicantInput = typeof CreateApplicantBody.static;
export type UpdateApplicantInput = typeof UpdateApplicantBody.static;
export type GetApplicantsQueryInput = typeof GetApplicantsQuery.static;
