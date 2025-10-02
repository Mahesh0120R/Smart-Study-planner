function populateDropdowns() {
  const hours = [...Array(24).keys()];
  const minutes = [...Array(60).keys()];

  ["start-hour", "end-hour"].forEach(id => {
    let select = document.getElementById(id);
    hours.forEach(h => {
      let option = document.createElement("option");
      option.value = h;
      option.text = h;
      select.appendChild(option);
    });
  });

  ["start-minute", "end-minute"].forEach(id => {
    let select = document.getElementById(id);
    minutes.forEach(m => {
      let option = document.createElement("option");
      option.value = m;
      option.text = m;
      select.appendChild(option);
    });
  });
}

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function formatDuration(startDateTime, endDateTime) {
  const diffMs = endDateTime - startDateTime;
  const totalMinutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}

populateDropdowns();
document.getElementById("add-task").addEventListener("click", () => {
  let subject = document.getElementById("subject").value;
  let topic = document.getElementById("topic").value;
  let startDate = document.getElementById("start-date").value;
  let startHour = document.getElementById("start-hour").value;
  let startMinute = document.getElementById("start-minute").value;
  let endDate = document.getElementById("end-date").value;
  let endHour = document.getElementById("end-hour").value;
  let endMinute = document.getElementById("end-minute").value;

  if (!subject || !topic || !startDate || !endDate) {
    alert("Please fill in all fields.");
    return;
  }
  let taskList = document.getElementById("task-list");
  let table = taskList.querySelector("table");
  if (!table) {
    table = document.createElement("table");
    table.innerHTML = `
      <thead>
        <tr>
          <th>Subject</th>
          <th>Topic</th>
          <th>Start</th>
          <th>End</th>
          <th>Duration</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;
    taskList.appendChild(table);
  }
  const startHourPadded = padNumber(startHour);
  const startMinutePadded = padNumber(startMinute);
  const endHourPadded = padNumber(endHour);
  const endMinutePadded = padNumber(endMinute);
  const startDateTime = new Date(`${startDate}T${startHourPadded}:${startMinutePadded}:00`);
  const endDateTime = new Date(`${endDate}T${endHourPadded}:${endMinutePadded}:00`);
  if (endDateTime <= startDateTime) {
    alert("End time must be after the start time.");
    return;
  }
  const duration = formatDuration(startDateTime, endDateTime);
  let tbody = table.querySelector("tbody");
  let row = document.createElement("tr");
  row.innerHTML = `
    <td>${subject}</td>
    <td>${topic}</td>
    <td>${startDate} ${startHourPadded}:${startMinutePadded}</td>
    <td>${endDate} ${endHourPadded}:${endMinutePadded}</td>
    <td>${duration}</td>
    <td>
         <select class="status-select">
           <option value="not-started">Not Started</option>
           <option value="in-progress">In Progress</option>
           <option value="completed">Completed</option>
         </select>
    </td>
  `;
  tbody.appendChild(row);
  let select = row.querySelector(".status-select");
  updateStatusColor(select);
});
function updateStatusColor(select) {
  if (select.value === "not-started") {
    select.style.backgroundColor = "#e76c61ff"; // light red
  } else if (select.value === "in-progress") {
    select.style.backgroundColor = "#e3b10bff"; // light yellow
  } else if (select.value === "completed") {
    select.style.backgroundColor = "#06cd34ff"; // light green
  }
}
document.addEventListener("change", function (e) {
  if (e.target.classList.contains("status-select")) {
    updateStatusColor(e.target);
  }
});

