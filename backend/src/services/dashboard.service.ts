import { getDashboardOverview } from "../repositories/dashboard.repository";
import type { ResourceAccessScope } from "../types/resource.types";

export function getDashboardOverviewService(scope: ResourceAccessScope) {
  return getDashboardOverview(scope);
}
