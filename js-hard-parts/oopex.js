class ReportArchive {
  #reports = [];
  static #createdCount = 0;

  static getCreatedCount() {
    return ReportArchive.#createdCount;
  }
  constructor(label) {
    this.label = label;
    ReportArchive.#createdCount++;
  }

  add(report) {
    const searchedRecord = this.#reports.find(item => item.name === report.name)
    if (searchedRecord) return false;
    this.#reports.push(report);
    return true;
  }

  remove(name) {
    const reportIndex = this.#reports.findIndex(report => report.name === name);

    if (reportIndex === -1) return false;

    this.#reports.splice(reportIndex, 1);
    return true;
  }

  getAll() {
    return [...this.#reports];
  }

  getCount() {
    return this.#reports.length;
  }
}

const sales = new ReportArchive("Sprzedaż");
const warehouse = new ReportArchive("Magazyn");

sales.add({
  name: "miesieczny",
  fileName: "miesieczny.csv",
});

sales.getCount();   // 1
warehouse.getCount(); // 0

ReportArchive.getCreatedCount(); // 2, jeśli utworzono tylko te dwa