import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const PracticalTestPlain = t.Object(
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
  },
  { additionalProperties: false },
);

export const PracticalTestRelations = t.Object(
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

export const PracticalTestPlainInputCreate = t.Object(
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
  },
  { additionalProperties: false },
);

export const PracticalTestPlainInputUpdate = t.Object(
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
  },
  { additionalProperties: false },
);

export const PracticalTestRelationsInputCreate = t.Object(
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

export const PracticalTestRelationsInputUpdate = t.Partial(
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

export const PracticalTestWhere = t.Partial(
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
        },
        { additionalProperties: false },
      ),
    { $id: "PracticalTest" },
  ),
);

export const PracticalTestWhereUnique = t.Recursive(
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
            },
            { additionalProperties: false },
          ),
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "PracticalTest" },
);

export const PracticalTestSelect = t.Partial(
  t.Object(
    {
      applicantId: t.Boolean(),
      status: t.Boolean(),
      result: t.Boolean(),
      applicant: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const PracticalTestInclude = t.Partial(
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

export const PracticalTestOrderBy = t.Partial(
  t.Object(
    {
      applicantId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const PracticalTest = t.Composite(
  [PracticalTestPlain, PracticalTestRelations],
  { additionalProperties: false },
);

export const PracticalTestInputCreate = t.Composite(
  [PracticalTestPlainInputCreate, PracticalTestRelationsInputCreate],
  { additionalProperties: false },
);

export const PracticalTestInputUpdate = t.Composite(
  [PracticalTestPlainInputUpdate, PracticalTestRelationsInputUpdate],
  { additionalProperties: false },
);
