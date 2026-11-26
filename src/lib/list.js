const LIST_KEYS = [
  "items",
  "data",
  "results",
  "rows",
  "categories",
  "products",
  "orders",
  "vendors",
  "users",
  "customers",
  "stores",
  "events",
  "eventCategories",
  "galleries",
  "roles",
  "permissions",
  "terms",
  "termCategories",
  "compliances",
  "complianceCategories",
  "complianceContacts",
  "categoryRequests",
  "requests",
  "trending",
];

export function normalizeList(payload) {
  if (Array.isArray(payload)) {
    return { items: payload, total: payload.length, page: 1, totalPages: 1 };
  }
  if (!payload || typeof payload !== "object") {
    return { items: [], total: 0, page: 1, totalPages: 1 };
  }

  let items = [];
  for (const key of LIST_KEYS) {
    if (Array.isArray(payload[key])) {
      items = payload[key];
      break;
    }
  }

  const meta = payload.meta || {};
  return {
    items,
    total: payload.total ?? meta.total ?? items.length,
    page: payload.page ?? meta.current_page ?? meta.page ?? 1,
    totalPages:
      payload.totalPages ?? meta.last_page ?? meta.totalPages ?? 1,
  };
}
