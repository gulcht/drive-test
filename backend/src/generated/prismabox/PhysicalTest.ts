import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const PhysicalTestPlain = t.Object(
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
    colorBlindness: t.Boolean(),
    longSightedness: t.Boolean(),
    astigmatism: t.Boolean(),
    response: t.Boolean(),
  },
  { additionalProperties: false },
);

export const PhysicalTestRelations = t.Object(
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

export const PhysicalTestPlainInputCreate = t.Object(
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
    colorBlindness: t.Optional(t.Boolean()),
    longSightedness: t.Optional(t.Boolean()),
    astigmatism: t.Optional(t.Boolean()),
    response: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
);

export const PhysicalTestPlainInputUpdate = t.Object(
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
    colorBlindness: t.Optional(t.Boolean()),
    longSightedness: t.Optional(t.Boolean()),
    astigmatism: t.Optional(t.Boolean()),
    response: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
);

export const PhysicalTestRelationsInputCreate = t.Object(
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

export const PhysicalTestRelationsInputUpdate = t.Partial(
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

export const PhysicalTestWhere = t.Partial(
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
          colorBlindness: t.Boolean(),
          longSightedness: t.Boolean(),
          astigmatism: t.Boolean(),
          response: t.Boolean(),
        },
        { additionalProperties: false },
      ),
    { $id: "PhysicalTest" },
  ),
);

export const PhysicalTestWhereUnique = t.Recursive(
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
              colorBlindness: t.Boolean(),
              longSightedness: t.Boolean(),
              astigmatism: t.Boolean(),
              response: t.Boolean(),
            },
            { additionalProperties: false },
          ),
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "PhysicalTest" },
);

export const PhysicalTestSelect = t.Partial(
  t.Object(
    {
      applicantId: t.Boolean(),
      status: t.Boolean(),
      result: t.Boolean(),
      colorBlindness: t.Boolean(),
      longSightedness: t.Boolean(),
      astigmatism: t.Boolean(),
      response: t.Boolean(),
      applicant: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const PhysicalTestInclude = t.Partial(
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

export const PhysicalTestOrderBy = t.Partial(
  t.Object(
    {
      applicantId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      colorBlindness: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      longSightedness: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      astigmatism: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      response: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const PhysicalTest = t.Composite(
  [PhysicalTestPlain, PhysicalTestRelations],
  { additionalProperties: false },
);

export const PhysicalTestInputCreate = t.Composite(
  [PhysicalTestPlainInputCreate, PhysicalTestRelationsInputCreate],
  { additionalProperties: false },
);

export const PhysicalTestInputUpdate = t.Composite(
  [PhysicalTestPlainInputUpdate, PhysicalTestRelationsInputUpdate],
  { additionalProperties: false },
);
