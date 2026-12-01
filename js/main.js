class Student {
  #name;
  #score1;
  #score2;
  #score3;
  #attendance;

  constructor(name, score1, score2, score3, attendance) {
    this.name = name;
    this.score1 = score1;
    this.score2 = score2;
    this.score3 = score3;
    this.attendance = attendance;
  }

  #checkNumber(value, fieldName) {
    if (value === "" || value === null || value === undefined) {
      throw new Error(`من فضلك أدخل ${fieldName}`);
    }

    const num = Number(value);
    if (Number.isNaN(num) || num < 0 || num > 100) {
      throw new Error(`${fieldName} يجب أن تكون بين 0 و 100`);
    }

    return num;
  }

  set name(value) {
    const trimmed = String(value ?? "").trim();
    if (!trimmed) {
      throw new Error("من فضلك أدخل اسم الطالب");
    }
    this.#name = trimmed;
  }

  get name() {
    return this.#name;
  }

  set score1(value) {
    this.#score1 = this.#checkNumber(value, "درجة المادة الأولى");
  }

  get score1() {
    return this.#score1;
  }

  set score2(value) {
    this.#score2 = this.#checkNumber(value, "درجة المادة الثانية");
  }

  get score2() {
    return this.#score2;
  }

  set score3(value) {
    this.#score3 = this.#checkNumber(value, "درجة المادة الثالثة");
  }

  get score3() {
    return this.#score3;
  }

  set attendance(value) {
    this.#attendance = this.#checkNumber(value, "نسبة الحضور");
  }

  get attendance() {
    return this.#attendance;
  }

  getAverage() {
    return (this.#score1 + this.#score2 + this.#score3) / 3;
  }
}

const studentsList = [];

const studentNameInput = document.getElementById("studentName");
const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const raafaBtn = document.getElementById("raafaBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");

function renderStudents() {
  if (studentsList.length === 0) {
    studentsListBox.innerHTML = `<p class="text-muted small mb-0">لا يوجد طلاب بعد</p>`;
    return;
  }

  studentsListBox.innerHTML = studentsList
    .map(
      (student, idx) => `
      <div class="border-bottom py-2 small">
        <strong>${idx + 1}. ${student.name}</strong> —
        المتوسط: ${student.getAverage().toFixed(2)} | الحضور: ${student.attendance}%
      </div>
    `
    )
    .join("");
}

function clearInputs() {
  studentNameInput.value = "";
  subject1Input.value = "";
  subject2Input.value = "";
  subject3Input.value = "";
  attendanceInput.value = "";
}

addStudentBtn.onclick = function () {
  try {
    errorBox.textContent = "";
    errorBox.classList.add("d-none");

    const student = new Student(
      studentNameInput.value,
      subject1Input.value,
      subject2Input.value,
      subject3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    renderStudents();
    clearInputs();
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove("d-none");
  }
};

raafaBtn.onclick = function () {
  errorBox.textContent = "";
  errorBox.classList.add("d-none");

  const lowAvgStudents = studentsList.filter((student) => {
    const avg = student.getAverage();
    return avg >= 40 && avg <= 49;
  });

  const updatedStudents = lowAvgStudents.map((student) => ({
    name: student.name,
    newAvg: Math.min(100, student.getAverage() + 5)
  }));

  const sumNewAverages = updatedStudents.reduce((acc, item) => acc + item.newAvg, 0);
  const averageAfterRaafa =
    updatedStudents.length > 0 ? sumNewAverages / updatedStudents.length : 0;

  const namesText =
    updatedStudents.length > 0
      ? updatedStudents.map((item) => item.name).join("، ")
      : "لا يوجد";

  reportBox.innerHTML = `
    <div class="small">
      <p class="mb-1"><strong>عدد الطلاب المتعثرين:</strong> ${updatedStudents.length}</p>
      <p class="mb-1"><strong>أسماء الطلاب:</strong> ${namesText}</p>
      <p class="mb-0"><strong>المتوسط العام بعد الرأفة:</strong> ${averageAfterRaafa.toFixed(2)}</p>
    </div>
  `;
};
