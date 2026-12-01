const readings = [
  { sensorId: "A", temperature: 21.5, active: true },
  { sensorId: "B", temperature: 18, active: false },
  { sensorId: "C", temperature: 24, active: true },
  { sensorId: "D", temperature: 19, active: true },
];

function runPipeline(input, steps) {
  let newInput = input;

  for (const step of steps) {
    newInput = step(newInput);
  }

  return newInput;
}

function selectActive(inputs) {
  return inputs.filter(input => input.active);
}

function sortByTemperature(inputs) {
  return inputs.toSorted((a, b) => a.temperature - b.temperature)
}

function createReport(inputs) {
  const count = inputs.length;

  if (count === 0) {
    return {
      count: 0,
      sensorIds: [],
      averageTemperature: null,
    }
  }

  const sensorIds = inputs.map(input => input.sensorId);
  const sumTemperature = inputs.reduce((acc, input) => acc + input.temperature, 0);
  const averageTemperature = sumTemperature / count;


  return {
    count,
    sensorIds,
    averageTemperature
  }
}

const report = runPipeline(readings, [
  selectActive,
  sortByTemperature,
  createReport,
]);

{
  const testReadings = [
    { sensorId: "A", temperature: 21.5, active: true },
    { sensorId: "B", temperature: 18, active: false },
    { sensorId: "C", temperature: 24, active: true },
    { sensorId: "D", temperature: 19, active: true },
  ];

  const steps = [
    selectActive,
    sortByTemperature,
    createReport,
  ];

  const originalData = JSON.stringify(testReadings);

  // 1. Pełne przetwarzanie danych
  const report = runPipeline(testReadings, steps);

  console.log("Raport:", report);

  console.assert(report.count === 3, "Błędna liczba odczytów");
  console.assert(
    report.sensorIds.join(",") === "D,A,C",
    "Błędna kolejność czujników"
  );
  console.assert(
    report.averageTemperature === 21.5,
    "Błędna średnia temperatur"
  );

  // 2. Puste dane
  const emptyReport = runPipeline([], steps);

  console.assert(
    emptyReport.count === 0 &&
    emptyReport.sensorIds.length === 0 &&
    emptyReport.averageTemperature === null,
    "Niepoprawny raport dla pustych danych"
  );

  // 3. Wszystkie czujniki nieaktywne
  const inactiveReport = runPipeline([
    { sensorId: "X", temperature: 30, active: false },
  ], steps);

  console.assert(
    inactiveReport.count === 0 &&
    inactiveReport.sensorIds.length === 0 &&
    inactiveReport.averageTemperature === null,
    "Niepoprawny raport dla nieaktywnych czujników"
  );

  // 4. Brak kroków — zwracamy dokładnie przekazane wejście
  console.assert(
    runPipeline(testReadings, []) === testReadings,
    "Pusta lista kroków powinna zwrócić oryginalne wejście"
  );

  // 5. Pipeline działa również na liczbach
  const numberResult = runPipeline(5, [
    value => value * 2,
    value => value + 3,
  ]);

  console.assert(numberResult === 13, "Pipeline nie obsługuje liczb");

  // 6. Dane wejściowe pozostały niezmienione
  console.assert(
    JSON.stringify(testReadings) === originalData,
    "Dane wejściowe zostały zmienione"
  );
}