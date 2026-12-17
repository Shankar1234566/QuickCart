import {
  validateInput_27,
  normalizeRecord_27,
  filterAndSortRecords_27,
  paginateList_27,
  computeSummaryMetrics_27,
} from "../../src/lib/modules/metrics_v27.js";

export function run_metrics_v27_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_27(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for metrics_v27");

  const invalid = validateInput_27({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in metrics_v27");

  const normalized = normalizeRecord_27(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in metrics_v27");

  const filtered = filterAndSortRecords_27(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in metrics_v27");

  const page = paginateList_27(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in metrics_v27");

  const metrics = computeSummaryMetrics_27(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in metrics_v27");

  return { module: "metrics_v27", status: "passed" };
}
