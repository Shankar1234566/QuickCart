import {
  validateInput_26,
  normalizeRecord_26,
  filterAndSortRecords_26,
  paginateList_26,
  computeSummaryMetrics_26,
} from "../../src/lib/modules/featureFlags_v26.js";

export function run_featureFlags_v26_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_26(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for featureFlags_v26");

  const invalid = validateInput_26({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in featureFlags_v26");

  const normalized = normalizeRecord_26(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in featureFlags_v26");

  const filtered = filterAndSortRecords_26(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in featureFlags_v26");

  const page = paginateList_26(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in featureFlags_v26");

  const metrics = computeSummaryMetrics_26(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in featureFlags_v26");

  return { module: "featureFlags_v26", status: "passed" };
}
