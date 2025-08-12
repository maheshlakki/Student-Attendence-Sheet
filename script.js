document.addEventListener("DOMContentLoaded", loadAttendance);
const form = document.getElementById("attendanceForm");
const tableBody = document.getElementById("attendanceTable");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const status = document.getElementById("attendanceStatus").value;
    const date = new Date().toLocaleDateString();

    if (name && status) {
        const attendance = { date, name, status };
        saveAttendance(attendance);
        addRow(attendance);
        form.reset();
    }
});

function saveAttendance(attendance) {
    let records = JSON.parse(localStorage.getItem("attendanceRecords")) || [];
    records.push(attendance);
    localStorage.setItem("attendanceRecords", JSON.stringify(records));
}

function loadAttendance() {
    let records = JSON.parse(localStorage.getItem("attendanceRecords")) || [];
    records.forEach(record => addRow(record));
}

function addRow(record) {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${record.date}</td>
        <td>${record.name}</td>
        <td>${record.status}</td>
        <td><button class="delete-btn" onclick="deleteRow(this)">Delete</button></td>
    `;
    tableBody.appendChild(row);
}

function deleteRow(button) {
    const row = button.parentElement.parentElement;
    const date = row.cells[0].textContent;
    const name = row.cells[1].textContent;

    let records = JSON.parse(localStorage.getItem("attendanceRecords")) || [];
    records = records.filter(r => !(r.date === date && r.name === name));
    localStorage.setItem("attendanceRecords", JSON.stringify(records));

    row.remove();
}
