import {
  validateInput_29,
  normalizeRecord_29,
  filterAndSortRecords_29,
  paginateList_29,
  computeSummaryMetrics_29,
} from "../../src/lib/modules/schemaAdapter_v29.js";

export function run_schemaAdapter_v29_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_29(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for schemaAdapter_v29");

  const invalid = validateInput_29({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in schemaAdapter_v29");

  const normalized = normalizeRecord_29(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in schemaAdapter_v29");

  const filtered = filterAndSortRecords_29(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in schemaAdapter_v29");

  const page = paginateList_29(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in schemaAdapter_v29");

  const metrics = computeSummaryMetrics_29(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in schemaAdapter_v29");

  return { module: "schemaAdapter_v29", status: "passed" };
}
