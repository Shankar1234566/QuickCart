import {
  validateInput_28,
  normalizeRecord_28,
  filterAndSortRecords_28,
  paginateList_28,
  computeSummaryMetrics_28,
} from "../../src/lib/modules/healthCheck_v28.js";

export function run_healthCheck_v28_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_28(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for healthCheck_v28");

  const invalid = validateInput_28({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in healthCheck_v28");

  const normalized = normalizeRecord_28(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in healthCheck_v28");

  const filtered = filterAndSortRecords_28(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in healthCheck_v28");

  const page = paginateList_28(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in healthCheck_v28");

  const metrics = computeSummaryMetrics_28(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in healthCheck_v28");

  return { module: "healthCheck_v28", status: "passed" };
}
