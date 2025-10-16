import { GlobalService } from './service/service';
import WebDataRocks from '@webdatarocks/webdatarocks';

let pivot: any = null;

export function setUpWebDataRocks() {
  const container = document.getElementById('webdatarocks-container');
  
  if (!container) {
    console.error('WebDataRocks container not found');
    return;
  }

  if (!WebDataRocks) {
    console.error('WebDataRocks is not loaded');
    return;
  }

  setupWebDataRocksControls();

  pivot = new WebDataRocks({
    container: container,
    toolbar: true,
    report: {
      dataSource: {
        data: prepareDataForPivot()
      },
      options: {
        grid: {
          type: "flat",
          showTotals: "on",
          showGrandTotals: "on"
        }
      },
      slice: {
        rows: [
          { uniqueName: "country" },
          { uniqueName: "course" },
          { uniqueName: "gender" }
        ],
        columns: [
          { uniqueName: "favorite" }
        ],
        measures: [
          { uniqueName: "count", aggregation: "count" },
          { uniqueName: "age", aggregation: "average" }
        ]
      },
      formats: [
        {
          name: "count",
          thousandsSeparator: " ",
          decimalPlaces: 0
        },
        {
          name: "age",
          thousandsSeparator: " ",
          decimalPlaces: 1
        }
      ]
    }
  });
}

function prepareDataForPivot(): any[] {
  const users = GlobalService.users;
  
  return users.map(user => ({
    name: user.full_name,
    country: user.country,
    course: user.course,
    gender: user.gender,
    age: user.age,
    city: user.city,
    email: user.email,
    phone: user.phone,
    favorite: user.favorite ? 'Yes' : 'No',
    note: user.note || 'No note',
    latitude: user.coordinates?.latitude || 0,
    longitude: user.coordinates?.longitude || 0,
    birthDate: user.b_day || 'Unknown'
  }));
}

export function updateWebDataRocks() {
  if (pivot) {
    const newData = prepareDataForPivot();
    pivot.setData({
      data: newData
    });
  }
}

function setupWebDataRocksControls() {
  const fullReportBtn = document.getElementById('full-report-btn');
  const countryReportBtn = document.getElementById('country-report-btn');
  const flatTableBtn = document.getElementById('flat-table-btn');

  fullReportBtn?.addEventListener('click', () => {
    createFullReport();
  });

  countryReportBtn?.addEventListener('click', () => {
    createCountryReport();
  });

  flatTableBtn?.addEventListener('click', () => {
    createFlatTable();
  });
}

function createFullReport() {
  if (pivot) {
    pivot.setReport({
      dataSource: {
        data: prepareDataForPivot()
      },
      options: {
        grid: {
          type: "flat",
          showTotals: "on",
          showGrandTotals: "on"
        }
      },
      slice: {
        rows: [
          { uniqueName: "country" },
          { uniqueName: "course" },
          { uniqueName: "gender" }
        ],
        columns: [
          { uniqueName: "favorite" }
        ],
        measures: [
          { uniqueName: "count", aggregation: "count" },
          { uniqueName: "age", aggregation: "average" }
        ]
      },
      formats: [
        {
          name: "count",
          thousandsSeparator: " ",
          decimalPlaces: 0
        },
        {
          name: "age",
          thousandsSeparator: " ",
          decimalPlaces: 1
        }
      ]
    });
  }
}

function createCountryReport() {
  if (pivot) {
    pivot.setReport({
      dataSource: {
        data: prepareDataForPivot()
      },
      options: {
        grid: {
          type: "flat",
          showTotals: "on",
          showGrandTotals: "on"
        }
      },
      slice: {
        rows: [
          { uniqueName: "country" }
        ],
        columns: [
          { uniqueName: "course" }
        ],
        measures: [
          { uniqueName: "count", aggregation: "count" },
          { uniqueName: "age", aggregation: "average" }
        ]
      },
      formats: [
        {
          name: "count",
          thousandsSeparator: " ",
          decimalPlaces: 0
        },
        {
          name: "age",
          thousandsSeparator: " ",
          decimalPlaces: 1
        }
      ]
    });
  }
}

function createFlatTable() {
  if (pivot) {
    pivot.setReport({
      dataSource: {
        data: prepareDataForPivot()
      },
      options: {
        grid: {
          type: "flat",
          showTotals: "off",
          showGrandTotals: "off"
        }
      },
      slice: {
        rows: [
          { uniqueName: "name" },
          { uniqueName: "country" },
          { uniqueName: "course" },
          { uniqueName: "gender" },
          { uniqueName: "age" },
          { uniqueName: "city" },
          { uniqueName: "email" },
          { uniqueName: "phone" },
          { uniqueName: "favorite" },
          { uniqueName: "note" }
        ],
        columns: [],
        measures: []
      }
    });
  }
}
