import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const TheoryTestPlain = t.Object(
  {
    applicantId: t.String(),
    status: t.Union([t.Literal("NOT_STARTED"), t.Literal("DONE")], {
      additionalProperties: false,
    }),
    result: __nullable__(
      t.Union([t.Literal("PASS"), t.Literal("FAIL")], {
        additionalProperties: false,
      }),
    ),
    trafficSigns: t.Integer(),
    roadLines: t.Integer(),
    givingWay: t.Integer(),
  },
  { additionalProperties: false },
);

export const TheoryTestRelations = t.Object(
  {
    applicant: t.Object(
      {
        id: t.String(),
        firstName: t.String(),
        lastName: t.String(),
        createdAt: t.Date(),
        updatedAt: t.Date(),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
);

export const TheoryTestPlainInputCreate = t.Object(
  {
    status: t.Optional(
      t.Union([t.Literal("NOT_STARTED"), t.Literal("DONE")], {
        additionalProperties: false,
      }),
    ),
    result: t.Optional(
      __nullable__(
        t.Union([t.Literal("PASS"), t.Literal("FAIL")], {
          additionalProperties: false,
        }),
      ),
    ),
    trafficSigns: t.Optional(t.Integer()),
    roadLines: t.Optional(t.Integer()),
    givingWay: t.Optional(t.Integer()),
  },
  { additionalProperties: false },
);

export const TheoryTestPlainInputUpdate = t.Object(
  {
    status: t.Optional(
      t.Union([t.Literal("NOT_STARTED"), t.Literal("DONE")], {
        additionalProperties: false,
      }),
    ),
    result: t.Optional(
      __nullable__(
        t.Union([t.Literal("PASS"), t.Literal("FAIL")], {
          additionalProperties: false,
        }),
      ),
    ),
    trafficSigns: t.Optional(t.Integer()),
    roadLines: t.Optional(t.Integer()),
    givingWay: t.Optional(t.Integer()),
  },
  { additionalProperties: false },
);

export const TheoryTestRelationsInputCreate = t.Object(
  {
    applicant: t.Object(
      {
        connect: t.Object(
          {
            id: t.String({ additionalProperties: false }),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
);

export const TheoryTestRelationsInputUpdate = t.Partial(
  t.Object(
    {
      applicant: t.Object(
        {
          connect: t.Object(
            {
              id: t.String({ additionalProperties: false }),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
);

export const TheoryTestWhere = t.Partial(
  t.Recursive(
    (Self) =>
      t.Object(
        {
          AND: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          NOT: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          OR: t.Array(Self, { additionalProperties: false }),
          applicantId: t.String(),
          status: t.Union([t.Literal("NOT_STARTED"), t.Literal("DONE")], {
            additionalProperties: false,
          }),
          result: t.Union([t.Literal("PASS"), t.Literal("FAIL")], {
            additionalProperties: false,
          }),
          trafficSigns: t.Integer(),
          roadLines: t.Integer(),
          givingWay: t.Integer(),
        },
        { additionalProperties: false },
      ),
    { $id: "TheoryTest" },
  ),
);

export const TheoryTestWhereUnique = t.Recursive(
  (Self) =>
    t.Intersect(
      [
        t.Partial(
          t.Object(
            { applicantId: t.String() },
            { additionalProperties: false },
          ),
          { additionalProperties: false },
        ),
        t.Union([t.Object({ applicantId: t.String() })], {
          additionalProperties: false,
        }),
        t.Partial(
          t.Object({
            AND: t.Union([
              Self,
              t.Array(Self, { additionalProperties: false }),
            ]),
            NOT: t.Union([
              Self,
              t.Array(Self, { additionalProperties: false }),
            ]),
            OR: t.Array(Self, { additionalProperties: false }),
          }),
          { additionalProperties: false },
        ),
        t.Partial(
          t.Object(
            {
              applicantId: t.String(),
              status: t.Union([t.Literal("NOT_STARTED"), t.Literal("DONE")], {
                additionalProperties: false,
              }),
              result: t.Union([t.Literal("PASS"), t.Literal("FAIL")], {
                additionalProperties: false,
              }),
              trafficSigns: t.Integer(),
              roadLines: t.Integer(),
              givingWay: t.Integer(),
            },
            { additionalProperties: false },
          ),
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "TheoryTest" },
);

export const TheoryTestSelect = t.Partial(
  t.Object(
    {
      applicantId: t.Boolean(),
      status: t.Boolean(),
      result: t.Boolean(),
      trafficSigns: t.Boolean(),
      roadLines: t.Boolean(),
      givingWay: t.Boolean(),
      applicant: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const TheoryTestInclude = t.Partial(
  t.Object(
    {
      status: t.Boolean(),
      result: t.Boolean(),
      applicant: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const TheoryTestOrderBy = t.Partial(
  t.Object(
    {
      applicantId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      trafficSigns: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      roadLines: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      givingWay: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const TheoryTest = t.Composite([TheoryTestPlain, TheoryTestRelations], {
  additionalProperties: false,
});

export const TheoryTestInputCreate = t.Composite(
  [TheoryTestPlainInputCreate, TheoryTestRelationsInputCreate],
  { additionalProperties: false },
);

export const TheoryTestInputUpdate = t.Composite(
  [TheoryTestPlainInputUpdate, TheoryTestRelationsInputUpdate],
  { additionalProperties: false },
);
