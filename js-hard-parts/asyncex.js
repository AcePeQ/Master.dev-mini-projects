const jobs = [
  { name: "sprzedaz", delayMs: 300 },
  { name: "magazyn", delayMs: 100, shouldFail: true },
  { name: "klienci", delayMs: 200 },
];

function generateReport(name, delayMs, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        return reject(new Error(`Nie udało wygenerować się reportu: ${name}`));
      }

      resolve({ name, fileName: `${name}.csv` })
    }, delayMs)
  })
}

async function runReportsSequentially(jobs) {
  const summary = {
    successfulReports: [],
    failedReports: [],
  }

  for (const job of jobs) {
    const { name, delayMs, shouldFail } = job;

    try {
      const report = await generateReport(name, delayMs, shouldFail);
      summary.successfulReports.push(report)
    } catch (error) {
      summary.failedReports.push({
        name: job.name,
        message: error.message
      })
    }
  }

  return summary;
}

async function runReportsInParallel(jobs) {
  const summary = {
    successfulReports: [],
    failedReports: [],
  }

  const promises = []

  for (const job of jobs) {
    const { name, delayMs, shouldFail } = job;
    const reportPromise = generateReport(name, delayMs, shouldFail);
    promises.push(reportPromise);
  }

  const reports = await Promise.allSettled(promises);

  reports.forEach((report, index) => {
    if (report.status === "rejected") {
      summary.failedReports.push({
        name: jobs[index].name,
        message: report.reason.message
      });
      return;
    }

    summary.successfulReports.push(report.value);
  })

  return summary;
}

console.log(await runReportsInParallel(jobs));
// console.log(await runReportsSequentially(jobs));

// generateReport("sprzedaz", 300)
//   .then(report => {
//     console.log(report);
//     // { name: "sprzedaz", fileName: "sprzedaz.csv" }
//   });

// generateReport("magazyn", 100, true)
//   .catch(error => {
//     console.log(error.message);
//     // "Nie udało się wygenerować raportu: magazyn"
//   });