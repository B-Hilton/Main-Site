(() => {
  const root = document.getElementById("air-property-converter");
  if (!root) return;

  const isMongolian = document.documentElement.lang === "mn";
  const englishToggle = document.getElementById("air-english-units");
  const status = document.getElementById("air-converter-status");
  const properties = ["T", "h", "u", "s0", "s_plus"];
  const inputs = {
    T: document.getElementById("air-T"),
    h: document.getElementById("air-h"),
    u: document.getElementById("air-u"),
    s0: document.getElementById("air-s0"),
    s_plus: document.getElementById("air-s-plus"),
  };
  const columns = {
    metric: {
      T: "T_K",
      h: "h_kJ_per_kg",
      u: "u_kJ_per_kg",
      s0: "s0_kJ_per_kg_K",
      s_plus: "s_plus_kJ_per_kg_K",
    },
    english: {
      T: "T_R",
      h: "h_Btu_per_lbm",
      u: "u_Btu_per_lbm",
      s0: "s0_Btu_per_lbm_R",
      s_plus: "s_plus_Btu_per_lbm_R",
    },
  };
  const unitLabels = {
    metric: {
      T: "K",
      h: "kJ/kg",
      u: "kJ/kg",
      s0: "kJ/(kg·K)",
      s_plus: "kJ/(kg·K)",
    },
    english: {
      T: "R",
      h: "Btu/lbm",
      u: "Btu/lbm",
      s0: "Btu/(lbm·R)",
      s_plus: "Btu/(lbm·R)",
    },
  };

  let metricRows = [];
  let englishRows = [];
  let english = false;

  function tableName(system) {
    if (isMongolian) return system === "english" ? "англи нэгжийн" : "SI нэгжийн";
    return system === "english" ? "English" : "metric";
  }

  function parseCsv(text, system) {
    const lines = text.trim().split(/\r?\n/);
    const headers = lines.shift().replace(/^\uFEFF/, "").split(",").map((v) => v.trim());
    const indexes = {};

    properties.forEach((property) => {
      indexes[property] = headers.indexOf(columns[system][property]);
      if (indexes[property] < 0) {
        throw new Error(isMongolian
          ? "Шаардлагатай багана " + tableName(system) + " хүснэгтэд алга."
          : "A required column is missing from the " + system + " table.");
      }
    });

    return lines
      .filter((line) => line.trim() !== "")
      .map((line) => {
        const cells = line.split(",");
        const row = {};
        properties.forEach((property) => {
          row[property] = Number(cells[indexes[property]]);
        });
        return row;
      })
      .filter((row) => properties.every((property) => Number.isFinite(row[property])))
      .sort((a, b) => a.T - b.T);
  }

  function format(value) {
    return Number(value.toPrecision(7)).toString();
  }

  function interpolate(rows, property, target) {
    const values = rows.map((row) => row[property]);
    if (target < values[0] || target > values[values.length - 1]) {
      throw new Error(isMongolian
        ? "Энэ шинжийн утгыг " + format(values[0]) + "–" +
          format(values[values.length - 1]) + " хооронд оруулна уу."
        : "Enter a value between " + format(values[0]) + " and " +
          format(values[values.length - 1]) + " for this property.");
    }

    const upper = values.findIndex((value) => value >= target);
    if (values[upper] === target) return rows[upper];

    const lowerRow = rows[upper - 1];
    const upperRow = rows[upper];
    const fraction = (target - lowerRow[property]) /
      (upperRow[property] - lowerRow[property]);
    const result = {};

    properties.forEach((name) => {
      result[name] = lowerRow[name] +
        fraction * (upperRow[name] - lowerRow[name]);
    });
    return result;
  }

  function showRow(row) {
    properties.forEach((property) => {
      inputs[property].value = format(row[property]);
    });
  }

  function showUnits() {
    const system = english ? "english" : "metric";
    root.querySelectorAll("[data-unit-for]").forEach((label) => {
      label.textContent = unitLabels[system][label.dataset.unitFor];
    });
  }

  function activeRows() {
    return english ? englishRows : metricRows;
  }

  properties.forEach((property) => {
    inputs[property].addEventListener("input", () => {
      const text = inputs[property].value.trim();
      if (text === "" || !Number.isFinite(Number(text))) {
        status.textContent = isMongolian ? "Тоон утга оруулна уу." : "Enter a numeric value.";
        return;
      }
      try {
        const row = interpolate(activeRows(), property, Number(text));
        showRow(row);
        status.textContent = isMongolian
          ? "Агаарын шинж чанарын " + tableName(english ? "english" : "metric") + " хүснэгтээс интерполяцаар тооцов."
          : "Interpolated from the " +
            (english ? "English" : "metric") + " table.";
      } catch (error) {
        status.textContent = error.message;
      }
    });
  });

  englishToggle.addEventListener("change", () => {
    if (!metricRows.length || !englishRows.length) return;

    const previousSystem = english;
    const temperature = Number(inputs.T.value);
    if (!Number.isFinite(temperature)) {
      englishToggle.checked = previousSystem;
      status.textContent = isMongolian
        ? "Нэгжийг солихын өмнө температурыг зөв оруулна уу."
        : "Enter a valid temperature before changing units.";
      return;
    }

    const nextSystem = englishToggle.checked;
    const convertedTemperature = nextSystem
      ? temperature * 9 / 5
      : temperature * 5 / 9;
    const nextRows = nextSystem ? englishRows : metricRows;

    try {
      const row = interpolate(nextRows, "T", convertedTemperature);
      english = nextSystem;
      showUnits();
      showRow(row);
      status.textContent = isMongolian
        ? (english ? "Англи" : "Метрийн") + " нэгж рүү хөрвүүллээ."
        : "Converted to " +
          (english ? "English" : "metric") + " units.";
    } catch (error) {
      englishToggle.checked = previousSystem;
      status.textContent = error.message;
    }
  });

  async function loadTables() {
    try {
      const responses = await Promise.all([
        fetch(root.dataset.metricUrl),
        fetch(root.dataset.englishUrl),
      ]);
      if (responses.some((response) => !response.ok)) {
        throw new Error(isMongolian
          ? "Агаарын шинж чанарын хүснэгтүүдийг ачаалж чадсангүй."
          : "Could not load the air-property tables.");
      }

      const texts = await Promise.all(responses.map((response) => response.text()));
      metricRows = parseCsv(texts[0], "metric");
      englishRows = parseCsv(texts[1], "english");
      if (!metricRows.length || !englishRows.length) {
        throw new Error(isMongolian
          ? "Агаарын шинж чанарын хүснэгтэд ашиглах өгөгдөл алга."
          : "The air-property tables contain no usable rows.");
      }

      showUnits();
      showRow(interpolate(metricRows, "T", Number(inputs.T.value)));
      status.textContent = isMongolian
        ? "Бэлэн. Аль ч талбарыг өөрчилж, бүх утгыг интерполяцаар тооцно."
        : "Ready. Edit any field to interpolate the row.";
    } catch (error) {
      status.textContent = error.message;
    }
  }

  loadTables();
})();
