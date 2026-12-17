export function createDownloadQuota(limit) {
  return {
    use() {
      if (limit <= 0) return false;
      --limit;
      return true;
    },

    getRemaining() {
      return limit;
    }
  }
}