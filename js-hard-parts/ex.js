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

console.log(report)