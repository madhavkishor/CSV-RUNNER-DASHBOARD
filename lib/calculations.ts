import { RunData, Metrics, ProcessedData } from './types';

export function calculateMetrics(data: RunData[]): ProcessedData {
  if (data.length === 0) {
    return {
      allData: [],
      metrics: {
        overall: { average: 0, min: 0, max: 0, total: 0, count: 0 },
        byPerson: {}
      },
      persons: []
    };
  }

  // Calculate overall metrics
  const miles = data.map(d => d.miles);
  const overall: Metrics = {
    average: miles.reduce((a, b) => a + b, 0) / miles.length,
    min: Math.min(...miles),
    max: Math.max(...miles),
    total: miles.reduce((a, b) => a + b, 0),
    count: miles.length
  };

  // Calculate metrics by person
  const byPerson: Record<string, Metrics> = {};
  const persons = [...new Set(data.map(d => d.person))];

  persons.forEach(person => {
    const personData = data.filter(d => d.person === person);
    const personMiles = personData.map(d => d.miles);

    byPerson[person] = {
      average: personMiles.reduce((a, b) => a + b, 0) / personMiles.length,
      min: Math.min(...personMiles),
      max: Math.max(...personMiles),
      total: personMiles.reduce((a, b) => a + b, 0),
      count: personMiles.length
    };
  });

  return {
    allData: data,
    metrics: { overall, byPerson },
    persons
  };
}

export function getWeeklyData(data: RunData[]) {
  const weeklyData: Record<string, { total: number; count: number }> = {};

  data.forEach(run => {
    const date = new Date(run.date);
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - date.getDay());
    const weekKey = weekStart.toISOString().split('T')[0];

    if (!weeklyData[weekKey]) {
      weeklyData[weekKey] = { total: 0, count: 0 };
    }

    weeklyData[weekKey].total += run.miles;
    weeklyData[weekKey].count += 1;
  });

  return Object.entries(weeklyData).map(([week, data]) => ({
    week,
    average: data.total / data.count,
    total: data.total
  }));
}
