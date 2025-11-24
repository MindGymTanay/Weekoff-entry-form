const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const tbody = document.getElementById("calendar-body");
const halfDayCheckbox = document.getElementById("halfDayCheck");

days.forEach((day, dayIndex) => {
  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td class="day-col">${day}</td>
    ${createCells(day, dayIndex)}
  `;

  tbody.appendChild(tr);
});

function createCells(day, dayIndex) {
  let cells = "";

  for (let i = 0; i < 6; i++) {
    const uniqueId = `chk-${dayIndex}-${i}`;

    // 🔥 Saturday hone par checkbox auto-checked
    const isChecked = day === "Saturday" ? "checked" : "";

    cells += `
      <td>
        <div class="cell">
          <input type="checkbox" id="${uniqueId}" ${isChecked} />
          <select class="dropdown" style="display:none;">
            <option>Full Day</option>
            <option>1st Half</option>
            <option>2nd Half</option>
          </select>
        </div>
      </td>
    `;
  }

  return cells;
}

// Half-working-day toggle
halfDayCheckbox.addEventListener("change", () => {
  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach((d) => {
    d.style.display = halfDayCheckbox.checked ? "inline-block" : "none";
  });
});
