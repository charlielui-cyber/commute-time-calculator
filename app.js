import { ROUTES, DEFAULTS, MODE_ICONS } from "./data.js";

const fmtMinutes = (mins) => {
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
};

const fmtHours = (mins) => `${(mins / 60).toFixed(1)} h`;

const legRoundTrip = (leg) => leg.am + leg.pm;

const computeRouteRoundTrip = (route) =>
  route.legs.reduce((sum, l) => sum + legRoundTrip(l), 0);

const renderRouteCards = (routes, fastestId) => {
  const container = document.getElementById("routes");
  container.innerHTML = "";

  routes.forEach((route) => {
    const roundTrip = computeRouteRoundTrip(route);
    const isFastest = route.id === fastestId;

    const card = document.createElement("article");
    card.className = `route-card${isFastest ? " route-card--fastest" : ""}`;
    card.setAttribute("aria-label", `${route.name} commute route`);

    card.innerHTML = `
      <header class="route-card__header">
        <h2 class="route-card__title">${route.name}</h2>
        ${isFastest ? `<span class="badge" aria-label="Fastest route">Fastest</span>` : ""}
      </header>
      <p class="route-card__desc">${route.description}</p>
      <ol class="legs">
        ${route.legs
          .map(
            (leg) => `
              <li class="leg">
                <span class="leg__icon" aria-hidden="true">${MODE_ICONS[leg.mode] ?? "•"}</span>
                <span class="leg__text">
                  <span class="leg__route">${leg.from} → ${leg.to}</span>
                  <span class="leg__mode">${leg.mode}</span>
                </span>
                <span class="leg__time">${fmtMinutes(legRoundTrip(leg))}</span>
              </li>`
          )
          .join("")}
      </ol>
      <dl class="totals totals--single">
        <div><dt>Round-trip / day</dt><dd>${fmtMinutes(roundTrip)}</dd></div>
      </dl>
    `;
    container.appendChild(card);
  });
};

const renderProjections = (routes, workingDaysPerYear) => {
  const tbody = document.querySelector("#projections tbody");
  tbody.innerHTML = "";

  routes.forEach((route) => {
    const roundTrip = computeRouteRoundTrip(route);
    const perDay   = roundTrip;
    const perWeek  = roundTrip * DEFAULTS.workingDaysPerWeek;
    const perMonth = roundTrip * DEFAULTS.workingDaysPerMonth;
    const perYear  = roundTrip * workingDaysPerYear;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <th scope="row">${route.name}</th>
      <td>${fmtMinutes(perDay)}</td>
      <td>${fmtHours(perWeek)}</td>
      <td>${fmtHours(perMonth)}</td>
      <td><strong>${fmtHours(perYear)}</strong></td>
    `;
    tbody.appendChild(tr);
  });
};

const findFastestId = (routes) => {
  let bestId = null;
  let bestMins = Infinity;
  for (const r of routes) {
    const rt = computeRouteRoundTrip(r);
    if (rt < bestMins) {
      bestMins = rt;
      bestId = r.id;
    }
  }
  return bestId;
};

const init = () => {
  const input = document.getElementById("working-days");
  input.value = DEFAULTS.workingDaysPerYear;

  const rerender = () => {
    const days = Math.max(1, Math.min(366, Number(input.value) || DEFAULTS.workingDaysPerYear));
    const fastestId = findFastestId(ROUTES);
    renderRouteCards(ROUTES, fastestId);
    renderProjections(ROUTES, days);
  };

  input.addEventListener("input", rerender);
  rerender();
};

init();
