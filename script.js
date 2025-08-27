document.addEventListener('DOMContentLoaded', () => {
  const addSubjectBtn = document.getElementById('addSubjectBtn');
  const subjectsDiv = document.getElementById('subjects');
  const cgpaForm = document.getElementById('cgpaForm');
  const resultDiv = document.getElementById('result');

  // Function to create a new subject row
  function createSubjectRow() {
    const div = document.createElement('div');
    div.classList.add('subject-row');

    div.innerHTML = `
      <select class="grade" required>
        <option value="" disabled selected>Select Grade</option>
        <option value="10">O</option>
        <option value="9">A+</option>
        <option value="8">A</option>
        <option value="7">B+</option>
        <option value="6">B</option>
        <option value="5">C</option>
        <option value="0">F</option>
        <option value="0">Ab</option>
      </select>
      <input type="number" class="credit" placeholder="Credit" min="0" max="20" required />
      <button type="button" class="removeBtn" title="Remove subject">×</button>
    `;

    // Remove subject event
    div.querySelector('.removeBtn').addEventListener('click', () => {
      div.remove();
    });

    return div;
  }

  // Add initial remove button event
  document.querySelectorAll('.removeBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.parentElement.remove();
    });
  });

  // Add new subject on clicking + Add Subject
  addSubjectBtn.addEventListener('click', () => {
    const newSubject = createSubjectRow();
    subjectsDiv.appendChild(newSubject);
  });

  // Calculate CGPA on form submit
  cgpaForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let totalCredits = 0;
    let totalPoints = 0;
    let valid = true;

    const grades = [...document.querySelectorAll('.grade')];
    const credits = [...document.querySelectorAll('.credit')];

    for(let i = 0; i < grades.length; i++) {
      const gradeVal = parseFloat(grades[i].value);
      const creditVal = parseFloat(credits[i].value);

      if (isNaN(gradeVal) || isNaN(creditVal) || creditVal < 0 || creditVal > 20) {
        valid = false;
        break;
      }

      totalCredits += creditVal;
      totalPoints += gradeVal * creditVal;
    }

    if (!valid || totalCredits === 0) {
      resultDiv.textContent = 'Please enter valid grades and credits (0-20).';
      resultDiv.style.color = '#e84141'; // red color for error
      return;
    }

    const cgpa = (totalPoints / totalCredits).toFixed(2);
    resultDiv.textContent = `Your CGPA is: ${cgpa}`;
    resultDiv.style.color = '#3e2c62';
  });
});
