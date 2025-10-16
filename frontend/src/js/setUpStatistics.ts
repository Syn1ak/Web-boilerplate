
import { setUpWebDataRocks } from './setUpWebDataRocks';

export function setUpStatistics() {
  const statsTitle = document.getElementById('statistics-section-title');
  const chartSection = document.getElementById('chart-section');
  const tableSection = document.getElementById('table-section');
  const webdatarocksSection = document.getElementById('webdatarocks-section');

  let currentView = 0; // 0: table, 1: chart, 2: webdatarocks
  let webdatarocksInitialized = false;

  statsTitle?.addEventListener('click', () => {
    tableSection?.setAttribute('hidden', '');
    chartSection?.setAttribute('hidden', '');
    webdatarocksSection?.setAttribute('hidden', '');

    currentView = (currentView + 1) % 3;
    
    switch (currentView) {
      case 0:
        tableSection?.removeAttribute('hidden');
        statsTitle.textContent = 'Statistics (Table)';
        break;
      case 1:
        chartSection?.removeAttribute('hidden');
        statsTitle.textContent = 'Statistics (Chart)';
        break;
      case 2:
        webdatarocksSection?.removeAttribute('hidden');
        statsTitle.textContent = 'Statistics (Pivot)';

        if (!webdatarocksInitialized) {
          setTimeout(() => {
            setUpWebDataRocks();
            webdatarocksInitialized = true;
          }, 100);
        }
        break;
    }
  });
}
