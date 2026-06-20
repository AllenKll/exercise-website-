const progressionLevels = [
  {
    label: "Level 1",
    description: "Weeks 1–2: use the easiest version. Stop while it still feels almost too easy.",
    sets: 2,
    lowReps: "8",
    normalReps: "10",
    highReps: "10",
    effort: "easy / controlled"
  },
  {
    label: "Level 2",
    description: "Add reps first. Same easy versions, but do the high end of the rep range if the belly stays quiet.",
    sets: 2,
    lowReps: "10",
    normalReps: "12",
    highReps: "12",
    effort: "controlled, 4–5 reps left"
  },
  {
    label: "Level 3",
    description: "Weeks 3–6 style: 2 sets of 12–15. Slightly stronger band or lower push-up surface only if symptoms stay green.",
    sets: 2,
    lowReps: "12",
    normalReps: "12–15",
    highReps: "12–15",
    effort: "moderate, no strain"
  },
  {
    label: "Level 4",
    description: "Later beginner base: add a third set before adding much weight. Still no breath-holding, maxing, or hard bracing.",
    sets: 3,
    lowReps: "8–12",
    normalReps: "10–15",
    highReps: "10–15",
    effort: "moderate, never grinding"
  }
];

const howTo = {
  "Sit-to-stand from chair": "https://www.youtube.com/results?search_query=how+to+do+sit+to+stand+exercise",
  "Seated resistance-band row": "https://www.youtube.com/results?search_query=how+to+do+seated+resistance+band+row",
  "Wall push-up": "https://www.youtube.com/results?search_query=how+to+do+wall+push+up",
  "Counter push-up": "https://www.youtube.com/results?search_query=how+to+do+counter+push+up",
  "Glute bridge": "https://www.youtube.com/results?search_query=how+to+do+glute+bridge",
  "Light lateral raise": "https://www.youtube.com/results?search_query=how+to+do+lateral+raise+beginner",
  "Standing calf raise": "https://www.youtube.com/results?search_query=how+to+do+standing+calf+raise",
  "Band curl": "https://www.youtube.com/results?search_query=how+to+do+resistance+band+bicep+curl",
  "Band triceps pressdown": "https://www.youtube.com/results?search_query=how+to+do+resistance+band+triceps+pressdown",
  "Belly breathing": "https://www.youtube.com/results?search_query=how+to+do+belly+breathing+diaphragmatic+breathing",
  "Low step-up": "https://www.youtube.com/results?search_query=how+to+do+low+step+up+exercise",
  "Chest-supported dumbbell row": "https://www.youtube.com/results?search_query=how+to+do+chest+supported+dumbbell+row",
  "Machine chest press": "https://www.youtube.com/results?search_query=how+to+do+machine+chest+press",
  "Standing hip abduction": "https://www.youtube.com/results?search_query=how+to+do+standing+hip+abduction",
  "Heel slides": "https://www.youtube.com/results?search_query=how+to+do+heel+slides+exercise",
  "Dead bug arms-only": "https://www.youtube.com/results?search_query=how+to+do+dead+bug+arms+only",
  "Walk": "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html"
};

const workouts = {
  A: {
    title: "Workout A",
    instructions: "Do not do back-to-back lifting days. Rest about 60–90 seconds between sets. Exhale during effort; inhale on the easy part.",
    exercises: [
      ["Sit-to-stand from chair", "Thighs and butt", "Sit in a sturdy chair with feet flat. Lean forward slightly, stand up, then sit down slowly. Use your hands if needed. Exhale as you stand."],
      ["Seated resistance-band row", "Upper back", "Sit tall. Anchor the band in front of you or loop it around your feet. Pull elbows back, squeeze shoulder blades gently, then return slowly."],
      ["Wall push-up", "Chest, shoulders, triceps", "Hands on wall at chest height. Step feet back a little. Bend elbows to bring chest toward wall, then push back. If the belly domes, make it easier."],
      ["Glute bridge", "Butt and hamstrings", "Lie on your back, knees bent, feet flat. Tighten your butt, lift hips a few inches, pause, and lower slowly. Do not push the belly upward."],
      ["Light lateral raise", "Side shoulders", "Stand or sit tall. Raise very light weights or cans out to the sides, stop near shoulder height, then lower slowly. No swinging."],
      ["Standing calf raise", "Calves and ankles", "Hold a chair or counter. Rise onto your toes, pause for 1 second, lower slowly. Do not bounce."],
      ["Band curl", "Biceps", "Stand on the band. Keep elbows close to your sides. Curl hands toward shoulders, then lower slowly. Do not lean backward."],
      ["Band triceps pressdown", "Back of arms", "Anchor band high. Keep elbows close to your sides. Push hands down until arms are almost straight, then return slowly."],
      ["Belly breathing", "Cool-down breathing", "Lie on your back with knees bent. Breathe in slowly through your nose and let your belly and ribs expand gently. Breathe out slowly. As you breathe out, gently tighten your lower belly like you are zipping up pants. Do not suck in hard. Do not bear down."],
      ["Heel slides", "Gentle core control", "Lie on your back with knees bent. Gently tighten your lower belly as you breathe out. Slide one heel forward along the floor, slide it back, then switch sides. Stop if the belly domes upward."],
      ["Dead bug arms-only", "Gentle core control", "Lie on your back, knees bent, feet flat. Point both arms toward the ceiling. Slowly lower one arm back toward the floor, bring it back up, then switch arms."]
    ]
  },
  B: {
    title: "Workout B",
    instructions: "Use the same belly-bulge rules. If a variation feels like abdominal pressure, switch to the easier option listed on the card.",
    exercises: [
      ["Low step-up", "Thighs, butt, balance", "Use a low step or bottom stair. Step up with one foot, bring the other foot up, then step down carefully. Hold a railing if needed."],
      ["Chest-supported dumbbell row", "Upper back", "Use an incline bench if available. Keep chest supported, pull elbows back, lower slowly. If you do not have a bench, do seated band row instead."],
      ["Counter push-up", "Chest, shoulders, triceps", "Hands on kitchen counter. Step feet back. Lower chest toward counter and push back up. If belly bulges more, return to wall push-ups."],
      ["Standing hip abduction", "Side hips", "Stand behind a chair. Move one leg out to the side, then bring it back slowly. Keep your body upright; do not lean sideways."],
      ["Band curl", "Biceps", "Same as Workout A. Keep elbows close to sides and avoid leaning backward."],
      ["Band triceps pressdown", "Back of arms", "Same as Workout A. Only forearms move; do not bend forward to use bodyweight."],
      ["Belly breathing", "Cool-down breathing", "Lie on your back with knees bent. Breathe in slowly through your nose and let your belly and ribs expand gently. Breathe out slowly. As you breathe out, gently tighten your lower belly like you are zipping up pants. Do not suck in hard. Do not bear down."],
      ["Heel slides", "Gentle core control", "Lie on your back with knees bent. Gently tighten your lower belly as you breathe out. Slide one heel forward along the floor, slide it back, then switch sides. Stop if the belly domes upward."],
      ["Dead bug arms-only", "Gentle core control", "Lie on your back, knees bent, feet flat. Point both arms toward the ceiling. Slowly lower one arm back toward the floor, bring it back up, then switch arms."]
    ]
  },
  Walk: {
    title: "Walk / recovery day",
    instructions: "Walk 10–20 minutes at a pace where you can talk but breathe a little harder. Optional means skip it if you need rest.",
    exercises: [
      ["Walk", "Easy cardio", "Walk outside, around the house, or on a treadmill. Do not turn it into cardio suffering. The goal is consistency."]
    ]
  },
  Rest: {
    title: "Rest day",
    instructions: "No scheduled exercise. Keep the belly-bulge rule in mind for normal daily activity too.",
    exercises: []
  }
};

const dayTemplates = [
  ["Monday", "lift", "Lift"],
  ["Tuesday", "Walk", "Walk 10–20 min"],
  ["Wednesday", "lift", "Lift"],
  ["Thursday", "Walk", "Walk 10–20 min"],
  ["Friday", "lift", "Lift"],
  ["Saturday", "Walk", "Optional walk"],
  ["Sunday", "Rest", "Rest"]
];

let workoutWeek = Number(localStorage.getItem("exerciseWorkoutWeek") || 0);

function liftForDay(index) {
  const weekOne = ["A", "B", "A"];
  const weekTwo = ["B", "A", "B"];
  const liftSlots = { 0: 0, 2: 1, 4: 2 };
  if (!(index in liftSlots)) return null;
  return (workoutWeek % 2 === 0 ? weekOne : weekTwo)[liftSlots[index]];
}

function resolvedDays() {
  return dayTemplates.map(([day, key, label], index) => {
    if (key !== "lift") return [day, key, label];
    const workoutKey = liftForDay(index);
    return [day, workoutKey, `Workout ${workoutKey}`];
  });
}

let progression = Number(localStorage.getItem("exerciseProgression") || 0);
let selectedDay = new Date().getDay();
selectedDay = selectedDay === 0 ? 6 : selectedDay - 1;

function repsForExercise(name) {
  const level = progressionLevels[progression];
  if (name === "Belly breathing") return "5 slow breaths";
  if (name === "Heel slides") return "5–8 each leg";
  if (name === "Dead bug arms-only") return "5–8 each arm";
  if (["Wall push-up", "Counter push-up", "Glute bridge", "Sit-to-stand from chair"].includes(name)) return level.lowReps;
  if (name === "Low step-up") return `${level.lowReps} each leg`;
  return level.normalReps;
}

function renderProgression() {
  const level = progressionLevels[progression];
  document.getElementById("progressionLabel").textContent = level.label;
  document.getElementById("progressionDescription").textContent = level.description;
  document.getElementById("weekPatternLabel").textContent = workoutWeek % 2 === 0 ? "Week 1" : "Week 2";
  document.getElementById("decreaseProgression").disabled = progression === 0;
  document.getElementById("increaseProgression").disabled = progression === progressionLevels.length - 1;
}

function renderWeek() {
  const days = resolvedDays();
  const grid = document.getElementById("weekGrid");
  grid.innerHTML = "";
  days.forEach(([day, key, label], index) => {
    const card = document.createElement("article");
    card.className = "day-card";
    if (index === selectedDay) card.classList.add("active");
    const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
    if (index === todayIndex) card.classList.add("today");
    card.innerHTML = `<div class="day-name">${day}</div><div class="day-plan">${label}</div>${index === todayIndex ? '<span class="badge">Today</span>' : ''}`;
    card.addEventListener("click", () => {
      selectedDay = index;
      render();
    });
    grid.appendChild(card);
  });
}

function renderWorkout() {
  const days = resolvedDays();
  const [, key] = days[selectedDay];
  const workout = workouts[key];
  const level = progressionLevels[progression];
  document.getElementById("workoutTitle").textContent = workout.title;
  document.getElementById("workoutInstructions").textContent = workout.instructions;
  const list = document.getElementById("exerciseList");
  list.innerHTML = "";

  if (!workout.exercises.length) {
    list.innerHTML = `<article class="exercise-card"><h3>Rest</h3><p>No scheduled exercises today.</p></article>`;
    return;
  }

  workout.exercises.forEach(([name, target, description]) => {
    const card = document.createElement("article");
    card.className = "exercise-card";
    const fixedDose = {
      "Belly breathing": "5 slow breaths",
      "Heel slides": "5–8 each leg",
      "Dead bug arms-only": "5–8 each arm"
    };
    const setsText = name === "Walk" ? "10–20 minutes" : (fixedDose[name] || `${level.sets} sets × ${repsForExercise(name)} reps`);
    card.innerHTML = `
      <h3>${name}</h3>
      <div class="exercise-meta">${setsText} · ${target} · ${level.effort}</div>
      <p>${description}</p>
      <a href="${howTo[name]}" target="_blank" rel="noopener noreferrer">How to do ${name}</a>
    `;
    list.appendChild(card);
  });
}

function render() {
  renderProgression();
  renderWeek();
  renderWorkout();
}

document.getElementById("decreaseProgression").addEventListener("click", () => {
  progression = Math.max(0, progression - 1);
  localStorage.setItem("exerciseProgression", String(progression));
  render();
});

document.getElementById("increaseProgression").addEventListener("click", () => {
  progression = Math.min(progressionLevels.length - 1, progression + 1);
  localStorage.setItem("exerciseProgression", String(progression));
  render();
});

document.getElementById("previousWeek").addEventListener("click", () => {
  workoutWeek = workoutWeek % 2 === 0 ? 1 : 0;
  localStorage.setItem("exerciseWorkoutWeek", String(workoutWeek));
  render();
});

document.getElementById("nextWeek").addEventListener("click", () => {
  workoutWeek = workoutWeek % 2 === 0 ? 1 : 0;
  localStorage.setItem("exerciseWorkoutWeek", String(workoutWeek));
  render();
});

render();
