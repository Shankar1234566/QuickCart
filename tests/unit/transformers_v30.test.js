import {
  validateInput_30,
  normalizeRecord_30,
  filterAndSortRecords_30,
  paginateList_30,
  computeSummaryMetrics_30,
} from "../../src/lib/modules/transformers_v30.js";

export function run_transformers_v30_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_30(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for transformers_v30");

  const invalid = validateInput_30({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in transformers_v30");

  const normalized = normalizeRecord_30(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in transformers_v30");

  const filtered = filterAndSortRecords_30(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in transformers_v30");

  const page = paginateList_30(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in transformers_v30");

  const metrics = computeSummaryMetrics_30(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in transformers_v30");

  return { module: "transformers_v30", status: "passed" };
}
