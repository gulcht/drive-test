import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const ExamResult = t.Union([t.Literal("PASS"), t.Literal("FAIL")], {
  additionalProperties: false,
});
