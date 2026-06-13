import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const ApplicantPlain = t.Object(
  {
    id: t.String(),
    firstName: t.String(),
    lastName: t.String(),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  },
  { additionalProperties: false },
);

export const ApplicantRelations = t.Object(
  {
    physicalTest: __nullable__(
      t.Object(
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
      ),
    ),
    theoryTest: __nullable__(
      t.Object(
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
      ),
    ),
    practicalTest: __nullable__(
      t.Object(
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
      ),
    ),
  },
  { additionalProperties: false },
);

export const ApplicantPlainInputCreate = t.Object(
  { firstName: t.String(), lastName: t.String() },
  { additionalProperties: false },
);

export const ApplicantPlainInputUpdate = t.Object(
  { firstName: t.Optional(t.String()), lastName: t.Optional(t.String()) },
  { additionalProperties: false },
);

export const ApplicantRelationsInputCreate = t.Object(
  {
    physicalTest: t.Optional(
      t.Object(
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
    ),
    theoryTest: t.Optional(
      t.Object(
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
    ),
    practicalTest: t.Optional(
      t.Object(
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
    ),
  },
  { additionalProperties: false },
);

export const ApplicantRelationsInputUpdate = t.Partial(
  t.Object(
    {
      physicalTest: t.Partial(
        t.Object(
          {
            connect: t.Object(
              {
                id: t.String({ additionalProperties: false }),
              },
              { additionalProperties: false },
            ),
            disconnect: t.Boolean(),
          },
          { additionalProperties: false },
        ),
      ),
      theoryTest: t.Partial(
        t.Object(
          {
            connect: t.Object(
              {
                id: t.String({ additionalProperties: false }),
              },
              { additionalProperties: false },
            ),
            disconnect: t.Boolean(),
          },
          { additionalProperties: false },
        ),
      ),
      practicalTest: t.Partial(
        t.Object(
          {
            connect: t.Object(
              {
                id: t.String({ additionalProperties: false }),
              },
              { additionalProperties: false },
            ),
            disconnect: t.Boolean(),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
);

export const ApplicantWhere = t.Partial(
  t.Recursive(
    (Self) =>
      t.Object(
        {
          AND: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          NOT: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          OR: t.Array(Self, { additionalProperties: false }),
          id: t.String(),
          firstName: t.String(),
          lastName: t.String(),
          createdAt: t.Date(),
          updatedAt: t.Date(),
        },
        { additionalProperties: false },
      ),
    { $id: "Applicant" },
  ),
);

export const ApplicantWhereUnique = t.Recursive(
  (Self) =>
    t.Intersect(
      [
        t.Partial(
          t.Object({ id: t.String() }, { additionalProperties: false }),
          { additionalProperties: false },
        ),
        t.Union([t.Object({ id: t.String() })], {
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
              id: t.String(),
              firstName: t.String(),
              lastName: t.String(),
              createdAt: t.Date(),
              updatedAt: t.Date(),
            },
            { additionalProperties: false },
          ),
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "Applicant" },
);

export const ApplicantSelect = t.Partial(
  t.Object(
    {
      id: t.Boolean(),
      firstName: t.Boolean(),
      lastName: t.Boolean(),
      createdAt: t.Boolean(),
      updatedAt: t.Boolean(),
      physicalTest: t.Boolean(),
      theoryTest: t.Boolean(),
      practicalTest: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const ApplicantInclude = t.Partial(
  t.Object(
    {
      physicalTest: t.Boolean(),
      theoryTest: t.Boolean(),
      practicalTest: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const ApplicantOrderBy = t.Partial(
  t.Object(
    {
      id: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      firstName: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      lastName: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      createdAt: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      updatedAt: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const Applicant = t.Composite([ApplicantPlain, ApplicantRelations], {
  additionalProperties: false,
});

export const ApplicantInputCreate = t.Composite(
  [ApplicantPlainInputCreate, ApplicantRelationsInputCreate],
  { additionalProperties: false },
);

export const ApplicantInputUpdate = t.Composite(
  [ApplicantPlainInputUpdate, ApplicantRelationsInputUpdate],
  { additionalProperties: false },
);
