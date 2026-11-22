
class Student {
    
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
       
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    
  
    
    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("خطأ: يجب إدخال اسم الطالب ولا يمكن تركه فارغاً.");
        }
        this.#name = value.trim();
    }
    get name() {
        return this.#name;
    }

    #validateNumber(value, fieldName) {
        if (value === "" || value === null || isNaN(value)) {
            throw new Error(`خطأ: حقل "${fieldName}" لا يمكن أن يكون فارغاً.`);
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error(`خطأ: قيمة "${fieldName}" يجب أن تكون محصورة بين 0 و 100.`);
        }
        return num;
    }

    set grade1(value) {
        this.#grade1 = this.#validateNumber(value, "درجة المادة الاولي");
    }
    get grade1() { return this.#grade1; }

    set grade2(value) {
        this.#grade2 = this.#validateNumber(value, "درجة المادة الثانية");
    }
    get grade2() { return this.#grade2; }

    set grade3(value) {
        this.#grade3 = this.#validateNumber(value, "درجة المادة الثالثة");
    }
    get grade3() { return this.#grade3; }

    set attendance(value) {
        this.#attendance = this.#validateNumber(value, "نسبة الحضور");
    }
    get attendance() { return this.#attendance; }

    
    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}



const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");


addStudentBtn.onclick = function () {
   
    errorBox.classList.add("d-none");
    errorBox.textContent = "";

    try {
       
        
        const newStudent = new Student(
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

      
        
        studentsList.push(newStudent);

       
        
        renderStudentsList();

        

        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";

    } catch (error) {
        

        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
};


function renderStudentsList() {
    studentsListBox.innerHTML = "";

    studentsList.forEach((student, index) => {
        const avg = student.getAverage().toFixed(2);
        studentsListBox.innerHTML += `
            <div class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <span class="fw-bold">${index + 1}. ${student.name}</span>
                    <small class="text-muted d-block">نسبة الحضور: ${student.attendance}%</small>
                </div>
                <span class="badge bg-primary rounded-pill">المتوسط: ${avg}</span>
            </div>
        `;
    });
}



mercyBtn.onclick = function () {
  
    const strugglingStudents = studentsList.filter((student) => {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });


    const boostedStudents = strugglingStudents.map((student) => {
        return {
            name: student.name,
            oldAvg: student.getAverage(),
            newAvg: student.getAverage() + 5
        };
    });


    let generalAverageAfterMercy = 0;
    if (boostedStudents.length > 0) {
        const totalNewGrades = boostedStudents.reduce((sum, item) => sum + item.newAvg, 0);
        generalAverageAfterMercy = (totalNewGrades / boostedStudents.length).toFixed(2);
    }

   
    if (boostedStudents.length === 0) {
        reportBox.innerHTML = `
            <div class="alert alert-secondary mb-0 text-center">
                لا يوجد طلاب متعثرون (متوسط درجاتهم بين 40 و 49) يستحقون درجات الرأفة حالياً.
            </div>
        `;
    } else {
        const namesListHTML = boostedStudents
            .map((s) => `<li><strong>${s.name}</strong> (ارتفع من ${s.oldAvg.toFixed(1)} إلى ${s.newAvg.toFixed(1)})</li>`)
            .join("");

        reportBox.innerHTML = `
            <div class="alert alert-success">
                <h6 class="fw-bold mb-2">ملخص قرار لجنة الرأفة:</h6>
                <p class="mb-1"><strong>عدد الطلاب المستفيدين:</strong> ${boostedStudents.length} طلاب</p>
                <p class="mb-2"><strong>المتوسط العام بعد الرأفة:</strong> ${generalAverageAfterMercy}</p>
                <hr>
                <p class="fw-bold mb-1">أسماء الطلاب:</p>
                <ul class="mb-0">${namesListHTML}</ul>
            </div>
        `;
    }
};