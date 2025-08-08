let apiUrl = "http://localhost:8082/students";
let isUpdating = false;
let currentUpdateId = null;

window.onload = () => {
    loadStudents();
};

function loadStudents() {
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => renderStudents(data))
        .catch(error => console.error('Error fetching students:', error));
}

function renderStudents(students) {
    const tableBody = document.getElementById('studentBody');
    tableBody.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.marks}</td>
            <td>
                <button class="action-btn update-btn" onclick="editStudent(${student.id}, '${student.name}', '${student.email}', ${student.marks})">Update</button>
                <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function handleSubmit() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const marks = parseInt(document.getElementById("marks").value);

    if (!name || !email || isNaN(marks)) {
        alert("Please fill all fields correctly.");
        return;
    }

    const student = { name, email, marks };

    if (isUpdating) {
        fetch(`${apiUrl}/${currentUpdateId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        })
        .then(res => {
            if (res.ok) {
                resetForm();
                loadStudents();
            } else {
                throw new Error("Failed to update student");
            }
        })
        .catch(err => console.error(err));
    } else {
        fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        })
        .then(res => {
            if (res.ok) {
                resetForm();
                loadStudents();
            } else {
                throw new Error("Failed to add student");
            }
        })
        .catch(err => console.error(err));
    }
}

function deleteStudent(id) {
    fetch(`${apiUrl}/${id}`, { method: "DELETE" })
        .then(res => {
            if (res.ok) {
                loadStudents();
            } else {
                throw new Error("Failed to delete student");
            }
        })
        .catch(err => console.error(err));
}

function editStudent(id, name, email, marks) {
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("marks").value = marks;

    isUpdating = true;
    currentUpdateId = id;
    document.getElementById("submitBtn").textContent = "Update Student";
}

function resetForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("marks").value = "";
    isUpdating = false;
    currentUpdateId = null;
    document.getElementById("submitBtn").textContent = "Add Student";
}
