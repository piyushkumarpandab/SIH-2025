// UI Navigation
document.getElementById('startBtn').addEventListener('click', function() {
    document.querySelector('.landing').style.display = 'none';
    document.getElementById('adminSection').style.display = 'flex';
    document.getElementById('schedulerSection').style.display = 'block';
});

// File upload handlers (placeholders for now)
let studentData = null, facultyData = null, courseData = null, roomData = null;

function handleJsonUpload(inputElem, setter) {
    inputElem.addEventListener('change', e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(evt) {
            try {
                const json = JSON.parse(evt.target.result);
                setter(json);
                inputElem.style.borderColor = '#4caf50'; // green border for success
            } catch (err) {
                alert('Invalid JSON file!');
                inputElem.style.borderColor = '#f44336'; // red border for error
            }
        };
        reader.readAsText(file);
    });
}

handleJsonUpload(document.getElementById('studentFile'), data => studentData = data);
handleJsonUpload(document.getElementById('facultyFile'), data => facultyData = data);
handleJsonUpload(document.getElementById('courseFile'), data => courseData = data);
handleJsonUpload(document.getElementById('roomFile'), data => roomData = data);

// Timetable generation (AI placeholder)
document.getElementById('generateBtn').addEventListener('click', function() {
    const aiStatus = document.getElementById('aiStatus');
    aiStatus.textContent = 'Generating timetable using AI...';
    setTimeout(() => {
        aiStatus.textContent = 'AI-generated timetable (mocked for demo). No conflicts detected!';
        generateTimetable();
    }, 1800);
});

function generateTimetable() {
    const times = [
        '08:00 - 09:00',
        '09:00 - 10:00',
        '10:00 - 11:00',
        '11:00 - 12:00',
        '12:00 - 01:00',
        '01:00 - 02:00',
        '02:00 - 03:00',
        '03:00 - 04:00',
        '04:00 - 05:00'
    ];
    const tbody = document.querySelector('#timetable tbody');
    tbody.innerHTML = '';
    times.forEach((time, i) => {
        const tr = document.createElement('tr');
        const timeTd = document.createElement('td');
        timeTd.textContent = time;
        tr.appendChild(timeTd);
        for (let j = 0; j < 5; j++) {
            const td = document.createElement('td');
            td.contentEditable = true;
            td.setAttribute('tabindex', '0');
            td.title = 'Click to edit';
            // Demo: Fill with mock course/faculty
            if (i === j) td.textContent = 'Major Course';
            else if ((i + j) % 3 === 0) td.textContent = 'Skill/Minor';
            else td.textContent = '';
            tr.appendChild(td);
        }
        tbody.appendChild(tr);
    });
}
