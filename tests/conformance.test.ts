import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  formatIFC,
  gregorianToIFC,
  ifcToGregorian,
  parseIFC,
  type GregorianDate,
  type IFCDate,
} from "../src/index.ts";

type ConversionVector = {
  id: string;
  reason: string;
  gregorian: GregorianDate;
  ifc: IFCDate;
};

type VectorSet = {
  specificationVersion: string;
  calendar: string;
  vectors: ConversionVector[];
};

const vectors = JSON.parse(
  await readFile(
    new URL("../node_modules/@fixedcalendar/specification/vectors/conversion.json", import.meta.url),
    "utf8",
  ),
) as VectorSet;

test(`conforms to specification ${vectors.specificationVersion}`, async (context) => {
  assert.equal(vectors.calendar, "international-fixed-calendar");
  for (const vector of vectors.vectors) {
    await context.test(vector.id, () => {
      const { year, month, day } = vector.gregorian;
      assert.deepEqual(gregorianToIFC(year, month, day), vector.ifc, vector.reason);
      assert.deepEqual(ifcToGregorian(vector.ifc), vector.gregorian, vector.reason);
      assert.deepEqual(parseIFC(formatIFC(vector.ifc)), vector.ifc, vector.reason);
    });
  }
});
