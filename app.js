const form = document.querySelector("#bmi-form");
const demoFillButton = document.querySelector("#demo-fill");
const saveEntryButton = document.querySelector("#save-entry");
const loadProfileButton = document.querySelector("#load-profile");
const clearProfileButton = document.querySelector("#clear-profile");
const profileNameInput = document.querySelector("#profile-name");
const profileSummary = document.querySelector("#profile-summary");
const historyTable = document.querySelector("#history-table");
const errorEl = document.querySelector("#form-error");
const insightList = document.querySelector("#insight-list");

const resultsEls = {
  bmiValue: document.querySelector("#bmi-value"),
  bmiCategory: document.querySelector("#bmi-category"),
  bodyFatValue: document.querySelector("#body-fat-value"),
  bodyFatMeta: document.querySelector("#body-fat-meta"),
  waistHipValue: document.querySelector("#waist-hip-value"),
  waistHipCategory: document.querySelector("#waist-hip-category"),
  idealWeight: document.querySelector("#ideal-weight"),
  bmrValue: document.querySelector("#bmr-value"),
  tdeeValue: document.querySelector("#tdee-value"),
  targetCalories: document.querySelector("#target-calories"),
  macroProtein: document.querySelector("#macro-protein"),
  macroCarbs: document.querySelector("#macro-carbs"),
  macroFat: document.querySelector("#macro-fat"),
};

const trendCharts = {
  bmi: document.querySelector("#trend-bmi"),
  weight: document.querySelector("#trend-weight"),
  bodyFat: document.querySelector("#trend-bodyfat"),
};

const ACTIVITY_LEVELS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9,
};

const ACTIVITY_LABELS = {
  sedentary: "Sedentary",
  light: "Lightly active",
  moderate: "Moderately active",
  active: "Active",
  athlete: "Athlete",
};

const GOAL_CONFIG = {
  fat_loss: {
    label: "Fat loss",
    adjustment: -0.2,
    macros: { protein: 0.3, carbs: 0.35, fat: 0.35 },
    plan: "Sample plan: 3 strength sessions and 2 moderate cardio sessions per week.",
  },
  maintenance: {
    label: "Maintenance",
    adjustment: 0,
    macros: { protein: 0.25, carbs: 0.45, fat: 0.3 },
    plan: "Sample plan: 2 strength sessions and 2 mobility sessions per week.",
  },
  muscle_gain: {
    label: "Muscle gain",
    adjustment: 0.1,
    macros: { protein: 0.3, carbs: 0.5, fat: 0.2 },
    plan: "Sample plan: 4 strength sessions with progressive overload.",
  },
  endurance: {
    label: "Endurance",
    adjustment: 0.05,
    macros: { protein: 0.2, carbs: 0.55, fat: 0.25 },
    plan: "Sample plan: 3 endurance sessions and 2 recovery days per week.",
  },
};

const LAST_PROFILE_KEY = "bmi-last-profile";
const PROFILE_PREFIX = "bmi-profile:";
const resultsState = {
  data: null,
};

const DEMO_DATA = {
  weight: 74.5,
  height: 176,
  age: 31,
  gender: "male",
  waist: 84,
  hip: 98,
  activity: "moderate",
  goal: "fat_loss",
  equation: "mifflin",
};

function showError(message) {
  errorEl.textContent = message;
}

function clearError() {
  errorEl.textContent = "";
}

function getNumberValue(inputId) {
  const value = parseFloat(document.querySelector(`#${inputId}`).value);
  return Number.isNaN(value) ? null : value;
}

function formatNumber(value, decimals = 1) {
  if (value === null || Number.isNaN(value)) {
    return "-";
  }
  return value.toFixed(decimals);
}

function formatCalories(value) {
  if (value === null || Number.isNaN(value)) {
    return "-";
  }
  return `${Math.round(value)} kcal`;
}

function calculateBMI(weight, heightCm) {
  const heightM = heightCm / 100;
  return weight / (heightM * heightM);
}

function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return { label: "Underweight", key: "underweight" };
  }
  if (bmi < 25) {
    return { label: "Normal weight", key: "normal" };
  }
  if (bmi < 30) {
    return { label: "Overweight", key: "overweight" };
  }
  if (bmi < 35) {
    return { label: "Obesity class I", key: "obesity_1" };
  }
  if (bmi < 40) {
    return { label: "Obesity class II", key: "obesity_2" };
  }
  return { label: "Obesity class III", key: "obesity_3" };
}

function estimateBodyFat(bmi, age, gender) {
  const sex = gender === "male" ? 1 : 0;
  return 1.2 * bmi + 0.23 * age - 10.8 * sex - 5.4;
}

function calculateWaistHipRatio(waist, hip) {
  if (!waist || !hip) {
    return null;
  }
  return waist / hip;
}

function getWaistHipCategory(ratio, gender) {
  if (ratio === null) {
    return { label: "Waist and hip needed", risk: "unknown" };
  }
  if (gender === "male") {
    if (ratio < 0.9) {
      return { label: "Low risk", risk: "low" };
    }
    if (ratio < 1.0) {
      return { label: "Moderate risk", risk: "moderate" };
    }
    return { label: "High risk", risk: "high" };
  }
  if (ratio < 0.85) {
    return { label: "Low risk", risk: "low" };
  }
  if (ratio < 0.9) {
    return { label: "Moderate risk", risk: "moderate" };
  }
  return { label: "High risk", risk: "high" };
}

function calculateBmr(weight, heightCm, age, gender, equation) {
  if (equation === "harris") {
    if (gender === "male") {
      return 13.397 * weight + 4.799 * heightCm - 5.677 * age + 88.362;
    }
    return 9.247 * weight + 3.098 * heightCm - 4.33 * age + 447.593;
  }
  if (gender === "male") {
    return 10 * weight + 6.25 * heightCm - 5 * age + 5;
  }
  return 10 * weight + 6.25 * heightCm - 5 * age - 161;
}

function calculateMetrics(input) {
  const bmi = calculateBMI(input.weight, input.height);
  const bmiCategory = getBmiCategory(bmi);
  const bodyFat = estimateBodyFat(bmi, input.age, input.gender);
  const waistHipRatio = calculateWaistHipRatio(input.waist, input.hip);
  const waistHipCategory = getWaistHipCategory(waistHipRatio, input.gender);
  const heightM = input.height / 100;
  const idealMin = 18.5 * heightM * heightM;
  const idealMax = 24.9 * heightM * heightM;
  const bmr = calculateBmr(
    input.weight,
    input.height,
    input.age,
    input.gender,
    input.equation
  );
  const activityMultiplier = ACTIVITY_LEVELS[input.activity];
  const tdee = bmr * activityMultiplier;
  const goalConfig = GOAL_CONFIG[input.goal];
  const targetCalories = tdee * (1 + goalConfig.adjustment);
  const proteinGrams = (targetCalories * goalConfig.macros.protein) / 4;
  const carbGrams = (targetCalories * goalConfig.macros.carbs) / 4;
  const fatGrams = (targetCalories * goalConfig.macros.fat) / 9;

  return {
    bmi,
    bmiCategory,
    bodyFat,
    waistHipRatio,
    waistHipCategory,
    idealMin,
    idealMax,
    bmr,
    tdee,
    targetCalories,
    macroTargets: {
      protein: proteinGrams,
      carbs: carbGrams,
      fat: fatGrams,
    },
  };
}

function updateResults(results, input) {
  resultsEls.bmiValue.textContent = formatNumber(results.bmi, 1);
  resultsEls.bmiCategory.textContent = `${results.bmiCategory.label} category`;
  resultsEls.bodyFatValue.textContent = `${formatNumber(results.bodyFat, 1)}%`;
  resultsEls.bodyFatMeta.textContent = "Estimated from BMI, age, and gender";

  if (results.waistHipRatio === null) {
    resultsEls.waistHipValue.textContent = "-";
    resultsEls.waistHipCategory.textContent = "Waist and hip needed";
  } else {
    resultsEls.waistHipValue.textContent = formatNumber(results.waistHipRatio, 2);
    resultsEls.waistHipCategory.textContent = results.waistHipCategory.label;
  }

  resultsEls.idealWeight.textContent = `${formatNumber(results.idealMin, 1)} - ${formatNumber(
    results.idealMax,
    1
  )} kg`;
  resultsEls.bmrValue.textContent = `BMR: ${formatCalories(results.bmr)}`;
  resultsEls.tdeeValue.textContent = formatCalories(results.tdee);
  resultsEls.targetCalories.textContent = `Target: ${formatCalories(
    results.targetCalories
  )} (${GOAL_CONFIG[input.goal].label})`;

  resultsEls.macroProtein.textContent = `Protein: ${Math.round(
    results.macroTargets.protein
  )} g`;
  resultsEls.macroCarbs.textContent = `Carbs: ${Math.round(
    results.macroTargets.carbs
  )} g`;
  resultsEls.macroFat.textContent = `Fat: ${Math.round(results.macroTargets.fat)} g`;
}

function updateInsights(results, input) {
  const insights = [];
  const bmiLabel = results.bmiCategory.label.toLowerCase();

  if (results.bmiCategory.key === "underweight") {
    insights.push(
      "Your BMI indicates you may be underweight. Focus on nutrient dense meals and gradual weight gain."
    );
  } else if (results.bmiCategory.key === "normal") {
    insights.push(
      "Your BMI is in the normal range. Maintain your habits with balanced meals and consistent activity."
    );
  } else {
    insights.push(
      `Your BMI is in the ${bmiLabel} range. Aim for a consistent activity routine and a modest calorie deficit.`
    );
  }

  if (input.activity === "sedentary" || input.activity === "light") {
    insights.push(
      "Try to reach at least 150 minutes of moderate activity per week. A 30 minute daily walk is a good start."
    );
  } else if (input.activity === "athlete") {
    insights.push(
      "High activity levels benefit from extra recovery time and quality sleep."
    );
  }

  if (results.waistHipRatio !== null && results.waistHipCategory.risk === "high") {
    insights.push(
      "Your waist to hip ratio suggests elevated risk. Strength training and steady cardio can help reduce visceral fat."
    );
  }

  const bodyFatThreshold = input.gender === "male" ? 25 : 32;
  if (results.bodyFat >= bodyFatThreshold) {
    insights.push(
      "Body fat is above typical healthy ranges. Emphasize protein, fiber, and consistent movement."
    );
  }

  if (results.targetCalories < 1400) {
    insights.push(
      "Your calorie target is quite low. If energy drops, reassess your goal or activity level."
    );
  }

  insights.push(`Goal focus: ${GOAL_CONFIG[input.goal].plan}`);
  insights.push(
    `Macro split: ${Math.round(GOAL_CONFIG[input.goal].macros.protein * 100)}% protein, ${Math.round(
      GOAL_CONFIG[input.goal].macros.carbs * 100
    )}% carbs, ${Math.round(GOAL_CONFIG[input.goal].macros.fat * 100)}% fat.`
  );

  insightList.innerHTML = "";
  insights.forEach((message) => {
    const item = document.createElement("li");
    item.textContent = message;
    insightList.appendChild(item);
  });
}

function getProfileKey(name) {
  return `${PROFILE_PREFIX}${name.toLowerCase()}`;
}

function loadProfile(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    return null;
  }
  const key = getProfileKey(trimmed);
  const stored = localStorage.getItem(key);
  if (!stored) {
    return { name: trimmed, entries: [] };
  }
  try {
    return JSON.parse(stored);
  } catch (error) {
    return { name: trimmed, entries: [] };
  }
}

function saveProfile(profile) {
  const key = getProfileKey(profile.name);
  localStorage.setItem(key, JSON.stringify(profile));
  localStorage.setItem(LAST_PROFILE_KEY, profile.name);
}

function renderSparkline(svg, values, color) {
  const svgNs = "http://www.w3.org/2000/svg";
  while (svg.firstChild) {
    svg.removeChild(svg.firstChild);
  }

  if (!values || values.length < 2) {
    const text = document.createElementNS(svgNs, "text");
    text.setAttribute("x", "10");
    text.setAttribute("y", "45");
    text.setAttribute("fill", "#8a94a5");
    text.setAttribute("font-size", "12");
    text.textContent = "Add at least 2 entries";
    svg.appendChild(text);
    return;
  }

  const width = 280;
  const height = 80;
  const padding = 8;
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const spread = maxValue - minValue || 1;

  const points = values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (values.length - 1);
    const y = padding + ((maxValue - value) * (height - padding * 2)) / spread;
    return `${x},${y}`;
  });

  const polyline = document.createElementNS(svgNs, "polyline");
  polyline.setAttribute("points", points.join(" "));
  polyline.setAttribute("fill", "none");
  polyline.setAttribute("stroke", color);
  polyline.setAttribute("stroke-width", "3");
  polyline.setAttribute("stroke-linecap", "round");
  polyline.setAttribute("stroke-linejoin", "round");
  svg.appendChild(polyline);

  const lastPoint = points[points.length - 1].split(",");
  const dot = document.createElementNS(svgNs, "circle");
  dot.setAttribute("cx", lastPoint[0]);
  dot.setAttribute("cy", lastPoint[1]);
  dot.setAttribute("r", "3.5");
  dot.setAttribute("fill", color);
  svg.appendChild(dot);
}

function renderProfile(profile) {
  if (!profile) {
    profileSummary.textContent = "No profile loaded yet.";
    historyTable.innerHTML = `<tr><td colspan="7">No saved entries yet.</td></tr>`;
    renderSparkline(trendCharts.bmi, [], "#2f6fed");
    renderSparkline(trendCharts.weight, [], "#2a9d68");
    renderSparkline(trendCharts.bodyFat, [], "#f59e0b");
    return;
  }

  const entries = profile.entries || [];
  if (!entries.length) {
    profileSummary.textContent = `${profile.name} has no saved entries yet.`;
    historyTable.innerHTML = `<tr><td colspan="7">No saved entries yet.</td></tr>`;
  } else {
    const lastEntry = entries[entries.length - 1];
    const lastDate = new Date(lastEntry.date);
    profileSummary.textContent = `${profile.name} has ${entries.length} entries. Last saved ${lastDate.toLocaleDateString()}.`;
    historyTable.innerHTML = "";
    const orderedEntries = [...entries].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
    orderedEntries.forEach((entry) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${new Date(entry.date).toLocaleDateString()}</td>
        <td>${formatNumber(entry.weight, 1)}</td>
        <td>${formatNumber(entry.bmi, 1)}</td>
        <td>${formatNumber(entry.bodyFat, 1)}</td>
        <td>${entry.waistHipRatio ? formatNumber(entry.waistHipRatio, 2) : "-"}</td>
        <td>${Math.round(entry.targetCalories)}</td>
        <td>${GOAL_CONFIG[entry.goal].label}</td>
      `;
      historyTable.appendChild(row);
    });
  }

  const trendEntries = [...entries].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  const recentEntries = trendEntries.slice(-12);
  renderSparkline(
    trendCharts.bmi,
    recentEntries.map((entry) => entry.bmi),
    "#2f6fed"
  );
  renderSparkline(
    trendCharts.weight,
    recentEntries.map((entry) => entry.weight),
    "#2a9d68"
  );
  renderSparkline(
    trendCharts.bodyFat,
    recentEntries.map((entry) => entry.bodyFat),
    "#f59e0b"
  );
}

function handleCalculate(event) {
  event.preventDefault();
  clearError();

  const weight = getNumberValue("weight");
  const height = getNumberValue("height");
  const age = getNumberValue("age");
  const gender = document.querySelector("#gender").value;
  const waist = getNumberValue("waist");
  const hip = getNumberValue("hip");
  const activity = document.querySelector("#activity").value;
  const goal = document.querySelector("#goal").value;
  const equation = document.querySelector("#equation").value;

  if (!weight || !height || !age || !gender || !activity || !goal || !equation) {
    showError("Please complete all required fields.");
    return;
  }

  if (waist && !hip) {
    showError("Add hip measurement to calculate waist to hip ratio.");
    return;
  }
  if (hip && !waist) {
    showError("Add waist measurement to calculate waist to hip ratio.");
    return;
  }

  const input = {
    weight,
    height,
    age,
    gender,
    waist,
    hip,
    activity,
    goal,
    equation,
  };

  const results = calculateMetrics(input);
  updateResults(results, input);
  updateInsights(results, input);
  resultsState.data = { input, results };
}

function handleSaveEntry() {
  clearError();
  if (!resultsState.data) {
    showError("Run a calculation before saving.");
    return;
  }
  const profileName = profileNameInput.value.trim();
  if (!profileName) {
    showError("Enter a profile name to save your entry.");
    return;
  }

  const profile = loadProfile(profileName);
  if (!profile) {
    showError("Unable to load profile.");
    return;
  }

  const { input, results } = resultsState.data;
  const entry = {
    date: new Date().toISOString(),
    weight: input.weight,
    bmi: results.bmi,
    bodyFat: results.bodyFat,
    waistHipRatio: results.waistHipRatio,
    targetCalories: results.targetCalories,
    goal: input.goal,
  };

  profile.entries = profile.entries || [];
  profile.entries.push(entry);
  saveProfile(profile);
  renderProfile(profile);
  clearError();
}

function handleLoadProfile() {
  clearError();
  const profileName = profileNameInput.value.trim();
  if (!profileName) {
    showError("Enter a profile name to load.");
    return;
  }
  const profile = loadProfile(profileName);
  renderProfile(profile);
}

function handleClearProfile() {
  clearError();
  const profileName = profileNameInput.value.trim();
  if (!profileName) {
    showError("Enter a profile name to clear.");
    return;
  }
  if (!window.confirm(`Clear all history for ${profileName}?`)) {
    return;
  }
  localStorage.removeItem(getProfileKey(profileName));
  renderProfile(loadProfile(profileName));
}

function handleDemoFill() {
  document.querySelector("#weight").value = DEMO_DATA.weight;
  document.querySelector("#height").value = DEMO_DATA.height;
  document.querySelector("#age").value = DEMO_DATA.age;
  document.querySelector("#gender").value = DEMO_DATA.gender;
  document.querySelector("#waist").value = DEMO_DATA.waist;
  document.querySelector("#hip").value = DEMO_DATA.hip;
  document.querySelector("#activity").value = DEMO_DATA.activity;
  document.querySelector("#goal").value = DEMO_DATA.goal;
  document.querySelector("#equation").value = DEMO_DATA.equation;
}

function initialize() {
  const lastProfile = localStorage.getItem(LAST_PROFILE_KEY);
  if (lastProfile) {
    profileNameInput.value = lastProfile;
    renderProfile(loadProfile(lastProfile));
  } else {
    renderProfile(null);
  }
}

form.addEventListener("submit", handleCalculate);
saveEntryButton.addEventListener("click", handleSaveEntry);
loadProfileButton.addEventListener("click", handleLoadProfile);
clearProfileButton.addEventListener("click", handleClearProfile);
demoFillButton.addEventListener("click", handleDemoFill);

initialize();
