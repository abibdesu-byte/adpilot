import { EASTERN_HOURS, getDeskHours, US_TIME_ZONES } from './public/assets/desk-hours.js';

export function renderDeskHours() {
  const hours = getDeskHours();
  return `<section class="desk-hours-reference wrap" id="desk-hours" data-desk-hours aria-labelledby="desk-hours-title">
    <div class="hours-intro"><p class="eyebrow">Plan your call</p><h2 id="desk-hours-title">Help-desk hours<br>across the U.S.</h2><p>Our desk hours are <strong>${EASTERN_HOURS}</strong>, following New York's clock.</p>
    <label for="desk-time-zone">Choose your U.S. time zone</label><select id="desk-time-zone">${US_TIME_ZONES.map(zone => `<option value="${zone.id}">${zone.label} — ${zone.example}</option>`).join('')}</select>
    <p class="selected-hours" data-selected-hours>Eastern: 11 AM–8 PM</p><p class="hours-date" data-hours-date>Time-zone conversions for ${hours.dateLabel} (Eastern date).</p><p class="hours-note">Times adjust for daylight saving time. Operating days are not listed; these time ranges do not indicate that the desk is open every day.</p></div>
    <div class="hours-table-wrap"><table class="hours-table"><caption class="sr-only">Equivalent help-desk hours in U.S. time zones</caption><thead><tr><th scope="col">U.S. time zone</th><th scope="col">Local desk hours</th></tr></thead><tbody>${hours.rows.map(row => `<tr><th scope="row">${row.label}<span>${row.example}</span></th><td data-hours-zone="${row.id}">${row.display}</td></tr>`).join('')}</tbody></table>
    <p class="hours-note">Most of Arizona stays on Mountain Standard Time. The Navajo Nation follows Mountain Time with daylight saving. “Next day” is relative to the Eastern date shown. Hawaii and the Aleutian Islands have separate rows because their daylight-saving rules differ.</p></div>
  </section>`;
}
