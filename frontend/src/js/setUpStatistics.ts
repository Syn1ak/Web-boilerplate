
export function setUpStatistics() {
  const statsTitle = document.getElementById('statistics-section-title');
  const chartSection = document.getElementById('chart-section');
  const tableSection = document.getElementById('table-section');

  statsTitle?.addEventListener('click', () => {
    tableSection.toggleAttribute('hidden');
    chartSection.toggleAttribute('hidden');
  });
}
