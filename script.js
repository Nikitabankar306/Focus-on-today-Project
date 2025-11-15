const checkBoxList = document.querySelectorAll('.custom-checkbox');
const inputFields = document.querySelectorAll('.goal-input');
const progressLabel = document.querySelector('.progress-label');
const errorLabel = document.querySelector('.error-label');
const progressBar = document.querySelector('.progress-bar');
const progressValue = document.querySelector('.progress-value');
const tooQuote = document.querySelector('.quote');

// const addInputBtn = document.querySelector('.add-card');

const allQuotes = [
  'Raise the bar by completing your goals!',

  'Whoa! You just completed all the goals,time for chill :D',
];
const tooQuotes = [
  '"Move one step ahead, today!"',

  '“Awesome! All goals completed, you did it!”',
];

const allGoals = JSON.parse(localStorage.getItem('allGoals')) || {};

let completedGoalCount = Object.values(allGoals).filter(
  (goal) => goal.completed
).length;
let TotalGoals = inputFields.length;
progressValue.style.width = `${(completedGoalCount / TotalGoals) * 100}%`;
progressValue.firstElementChild.innerText = `${completedGoalCount}/${TotalGoals} completed`;

if (completedGoalCount === TotalGoals) {
  tooQuote.innerText = tooQuotes[1];
  progressLabel.innerText = allQuotes[1];
} else {
  tooQuote.innerText = tooQuotes[0];
  progressLabel.innerText = allQuotes[0];
}

checkBoxList.forEach((checkbox) => {
  checkbox.addEventListener('click', (e) => {
    const allGoalsAdded = [...inputFields].every((input) => {
      return input.value;
    });

    if (allGoalsAdded) {
      checkbox.parentElement.classList.toggle('completed');

      const inputId = checkbox.nextElementSibling.id;
      allGoals[inputId].completed = !allGoals[inputId].completed;

      completedGoalCount = Object.values(allGoals).filter(
        (goal) => goal.completed
      ).length;

      progressValue.style.width = `${(completedGoalCount / TotalGoals) * 100}%`;
      progressValue.firstElementChild.innerText = `${completedGoalCount}/${TotalGoals} completed`;

      if (completedGoalCount === TotalGoals) {
        tooQuote.innerText = tooQuotes[1];
        progressLabel.innerText = allQuotes[1];
      } else {
        tooQuote.innerText = tooQuotes[0];
        progressLabel.innerText = allQuotes[0];
      }

      localStorage.setItem('allGoals', JSON.stringify(allGoals));
    } else {
      progressBar.classList.add('show-error');
    }
  });
});
inputFields.forEach((input) => {
  if (allGoals[input.id]) {
    input.value = allGoals[input.id].name || '';

    if (allGoals[input.id].completed) {
      input.parentElement.classList.add('completed');
    }
  }

  input.addEventListener('focus', () => {
    progressBar.classList.remove('show-error');
  });

  input.addEventListener('input', (e) => {
    if (allGoals[input.id] && allGoals[input.id].completed) {
      input.value = allGoals[input.id].name;
      return;
    }
    allGoals[input.id] = {
      name: input.value,
      completed: false,
    };
    localStorage.setItem('allGoals', JSON.stringify(allGoals));
  });
});
