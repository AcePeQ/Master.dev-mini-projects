function parsePagination(raw) {
  let { page, pageSize } = raw;

  if (page == undefined || typeof page === "string" && page.trim().length === 0) {
    page = 1;
  }

  if (pageSize == undefined || typeof pageSize === "string" && pageSize.trim().length === 0) {
    page = 20;
  }

  if (typeof page !== "number" && typeof page !== "string") {
    return {
      valid: false,
      field: "page",
      message: "Page ma nie odpowiedni typ"
    }
  }

  if (typeof pageSize !== "number" && typeof pageSize !== "string") {
    return {
      valid: false,
      field: "pageSize",
      message: "Page Size ma nie odpowiedni typ"
    }
  }

  page = Number(page);
  pageSize = Number(pageSize);

  if (!Number.isFinite(page) || !Number.isSafeInteger(page) || page <= 0) {
    return {
      valid: false,
      field: "page",
      message: "Page nie jest dodatnią, bezpieczną całkowitą liczbą"
    }
  }

  if (!Number.isFinite(pageSize) || !Number.isSafeInteger(pageSize) || pageSize <= 0 || pageSize > 100) {
    return {
      valid: false,
      field: "pageSize",
      message: "Page Size nie jest dodatnią, bezpieczną całkowitą liczbą lub wynosci powyżej 100 stron"
    }
  }

  return {
    valid: true,
    pagination: { page, pageSize }
  }
}