export const generateReport = (data: any[]) => {
  const summary = data.reduce((acc, curr) => {
    acc.total++;
    curr.status === 'active' ? acc.active++ : acc.inactive++;
    return acc;
  }, { total: 0, active: 0, inactive: 0 });
  return summary;
};
