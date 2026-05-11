// All commute-leg estimates live here so they're easy to tweak.
//
// Times are STUBBED minutes per direction during a typical 9-5 commute:
//   - `am` = travel time to arrive at the office around 9 AM
//   - `pm` = travel time leaving the office around 5 PM
// Round-trip per leg = am + pm. Asymmetric AM/PM matters because Bay
// Bridge eastbound at 5 PM is meaningfully worse than the morning inbound.
//
// No external APIs are called -- update these constants by hand.

export const HOME = "2609 Fox Ridge Dr, Castro Valley, CA";
export const OFFICE = "295 Bay St, San Francisco, CA";

export const ROUTES = [
  {
    id: "drive-only",
    name: "Drive only",
    description: `Door-to-door drive from ${HOME} to ${OFFICE}.`,
    legs: [
      { mode: "drive", from: HOME, to: OFFICE, am: 65, pm: 80 },
    ],
  },
  {
    id: "drive-bart-bus",
    name: "Drive + BART + Bus",
    description: `Drive to Bay Fair BART, BART into SF, then a Muni bus to ${OFFICE}.`,
    legs: [
      { mode: "drive", from: HOME,          to: "Bay Fair BART", am: 12, pm: 12 },
      { mode: "bart",  from: "Bay Fair",    to: "Embarcadero",   am: 28, pm: 28 },
      { mode: "bus",   from: "Embarcadero", to: OFFICE,          am: 8,  pm: 10 },
    ],
  },
  {
    id: "drive-bart-bike",
    name: "Drive + BART + Bike",
    description: `Drive to Bay Fair BART, BART into SF, then a Bay Wheels bike to ${OFFICE}.`,
    legs: [
      { mode: "drive", from: HOME,          to: "Bay Fair BART", am: 12, pm: 12 },
      { mode: "bart",  from: "Bay Fair",    to: "Embarcadero",   am: 28, pm: 28 },
      { mode: "bike",  from: "Embarcadero", to: OFFICE,          am: 5,  pm: 5  },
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
