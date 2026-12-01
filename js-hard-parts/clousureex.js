function createMemoizedCalculator(calculate) {
  const cache = new Map();

  let calculations = 0;
  let cacheHits = 0;

  function run(value) {
    if (cache.has(value)) {
      cacheHits++;
      return cache.get(value);
    }

    const output = calculate(value);
    calculations++;
    cache.set(value, output);

    return output;
  }

  function getStats() {
    return {
      calculations,
      cacheHits,
      cacheSize: cache.size,
    }
  }

  function clearCache() {
    cache.clear();
  }



  return {
    run,
    getStats,
    clearCache
  }
}