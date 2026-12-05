const catalogConfig = (function buildCatalogConfig() {
  const page = 3;
  const pageSize = 10;
  const offset = getOffset(page, pageSize);

  function getOffset(page, pageSize) {
    return (page - 1) * pageSize
  }

  return {
    page,
    pageSize,
    offset
  }
})();


console.log(catalogConfig);
// { page: 3, pageSize: 10, offset: 20 }

console.log(typeof page);               // "undefined"
console.log(typeof getOffset);          // "undefined"
console.log(typeof buildCatalogConfig); // "undefined"