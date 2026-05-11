// All commute-leg estimates live here so they're easy to tweak.
// Times are STUBBED minutes for one-way travel during a typical AM commute.
// No external APIs are called -- update these constants by hand.

export const HOME = "2609 Fox Ridge Dr, Castro Valley, CA";

export const ROUTES = [
  {
    id: "drive-only",
    name: "Drive only",
    description: `Door-to-door drive from ${HOME} to the Cursor office.`,
    legs: [
      { mode: "drive", from: HOME, to: "Cursor office", minutes: 55 },
    ],
  },
  {
    id: "drive-bart-bus",
    name: "Drive + BART + Bus",
    description: "Drive to Bay Fair BART, BART into SF, then a Muni bus.",
    legs: [
      { mode: "drive", from: HOME,           to: "Bay Fair BART", minutes: 12 },
      { mode: "bart",  from: "Bay Fair",     to: "Embarcadero",   minutes: 40 },
      { mode: "bus",   from: "Embarcadero",  to: "Cursor office", minutes: 15 },
    ],
  },
  {
    id: "drive-bart-bike",
    name: "Drive + BART + Bike",
    description: "Drive to Bay Fair BART, BART into SF, then a city bike.",
    legs: [
      { mode: "drive", from: HOME,           to: "Bay Fair BART", minutes: 12 },
      { mode: "bart",  from: "Bay Fair",     to: "Embarcadero",   minutes: 40 },
      { mode: "bike",  from: "Embarcadero",  to: "Cursor office", minutes: 10 },
    ],
  },
];

export const DEFAULTS = {
  workingDaysPerYear: 240,
  workingDaysPerWeek: 5,
  workingDaysPerMonth: 20,
};

export const MODE_ICONS = {
  drive: "🚗",
  bart:  "🚇",
  bus:   "🚌",
  bike:  "🚲",
  walk:  "🚶",
};
