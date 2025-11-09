const jsQuestions = [
  {
    question: "1. Which company developed JavaScript?",
    options: {
      A: "Netscape",
      B: "Microsoft",
      C: "Sun Microsystems",
      D: "IBM",
    },
    answer: "A",
  },
  {
    question: "2. Which symbol is used for comments in JavaScript?",
    options: {
      A: "//",
      B: "/* */",
      C: "#",
      D: "<!-- -->",
    },
    answer: "A",
  },
  {
    question: "3. How do you declare a variable in JavaScript?",
    options: {
      A: "var myVar;",
      B: "variable myVar;",
      C: "v myVar;",
      D: "declare myVar;",
    },
    answer: "A",
  },
  {
    question: "4. What is the output of `typeof null` in JavaScript?",
    options: {
      A: "null",
      B: "undefined",
      C: "object",
      D: "boolean",
    },
    answer: "C",
  },
  {
    question: "5. Which method converts a JSON string to a JavaScript object?",
    options: {
      A: "JSON.stringify()",
      B: "JSON.parse()",
      C: "JSON.convert()",
      D: "JSON.toObject()",
    },
    answer: "B",
  },
  {
    question: "6. What is the correct syntax to write a JavaScript function?",
    options: {
      A: "function myFunction() {}",
      B: "function:myFunction() {}",
      C: "def myFunction() {}",
      D: "func myFunction() {}",
    },
    answer: "A",
  },
  {
    question: "7. How do you write an IF statement in JavaScript?",
    options: {
      A: "if i = 5 then",
      B: "if (i == 5)",
      C: "if i == 5 then",
      D: "if i = 5",
    },
    answer: "B",
  },
  {
    question: "8. Which operator is used to assign a value to a variable?",
    options: {
      A: "-",
      B: "*",
      C: "=",
      D: "==",
    },
    answer: "C",
  },
  {
    question: "9. How do you create an array in JavaScript?",
    options: {
      A: "var arr = []",
      B: "var arr = {}",
      C: "var arr = ()",
      D: "var arr = <>",
    },
    answer: "A",
  },
  {
    question: "10. What will `console.log(2 + '2')` output?",
    options: {
      A: "4",
      B: "'22'",
      C: "NaN",
      D: "Error",
    },
    answer: "B",
  },
  {
    question: "11. Which keyword is used to stop a loop in JavaScript?",
    options: {
      A: "stop",
      B: "break",
      C: "exit",
      D: "halt",
    },
    answer: "B",
  },
  {
    question: "12. How do you write a JavaScript object?",
    options: {
      A: "var obj = {name:'John', age:30};",
      B: "var obj = (name:'John', age:30);",
      C: "var obj = ['name','John','age',30];",
      D: "var obj = <name:'John', age:30>;",
    },
    answer: "A",
  },
  {
    question:
      "13. Which method is used to add an element at the end of an array?",
    options: {
      A: "push()",
      B: "pop()",
      C: "shift()",
      D: "unshift()",
    },
    answer: "A",
  },
  {
    question: "14. What is the output of `Boolean(0)`?",
    options: {
      A: "true",
      B: "false",
      C: "undefined",
      D: "null",
    },
    answer: "B",
  },
  {
    question: "15. Which of the following is NOT a JavaScript data type?",
    options: {
      A: "String",
      B: "Number",
      C: "Float",
      D: "Boolean",
    },
    answer: "C",
  },
  {
    question: "16. What does the '===' operator do?",
    options: {
      A: "Checks equality without type conversion",
      B: "Checks equality with type conversion",
      C: "Assigns a value",
      D: "Checks inequality",
    },
    answer: "A",
  },
  {
    question: "17. How do you write a switch statement in JavaScript?",
    options: {
      A: "switch(expression) { case x: ... }",
      B: "switch expression { case x: ... }",
      C: "case expression { x: ... }",
      D: "switch (case x) { ... }",
    },
    answer: "A",
  },
  {
    question: "18. What does `Array.prototype.map()` do?",
    options: {
      A: "Filters an array",
      B: "Creates a new array with the results of calling a function on every element",
      C: "Reduces an array to a single value",
      D: "Sorts an array",
    },
    answer: "B",
  },
  {
    question: "19. How can you convert a string '123' to a number?",
    options: {
      A: "Number('123')",
      B: "parseInt('123')",
      C: "+ '123'",
      D: "All of the above",
    },
    answer: "D",
  },
  {
    question: "20. What is a closure in JavaScript?",
    options: {
      A: "A function with access to its own scope",
      B: "A function combined with its lexical environment",
      C: "An object that holds data",
      D: "A global variable",
    },
    answer: "B",
  },
  {
    question: "21. Which method removes the last element from an array?",
    options: {
      A: "pop()",
      B: "push()",
      C: "shift()",
      D: "unshift()",
    },
    answer: "A",
  },
  {
    question:
      "22. What will the following code output?\n`console.log(0.1 + 0.2 === 0.3);`",
    options: {
      A: "true",
      B: "false",
      C: "undefined",
      D: "Error",
    },
    answer: "B",
  },
  {
    question: "23. How do you write a JavaScript promise?",
    options: {
      A: "new Promise((resolve, reject) => { ... })",
      B: "Promise.new()",
      C: "create Promise()",
      D: "promise(() => { ... })",
    },
    answer: "A",
  },
  {
    question: "24. What does 'this' refer to inside an object method?",
    options: {
      A: "The global object",
      B: "The object itself",
      C: "Undefined",
      D: "The window object",
    },
    answer: "B",
  },
  {
    question: "25. How do you add an event listener to a button with id 'btn'?",
    options: {
      A: "document.getElementById('btn').addEventListener('click', function(){});",
      B: "document.querySelector('btn').addEvent('click', function(){});",
      C: "btn.addEventListener('click', function(){});",
      D: "document.getElementById('btn').onClick(function(){});",
    },
    answer: "A",
  },
];

const main = document.querySelector(".main");
const start = document.querySelector(".btn");
const question = document.querySelector(".Question-container p");
const options = ["A", "B", "C", "D"];
const unMute = document.querySelector(".unmute-volume");
const Mute = document.querySelector(".mute-volume");
const option = document.querySelector(".option>span");
const quizSection = document.querySelector(".quiz-section");
const quizResultSection = document.querySelector(".Quiz-Result");
const Pink = document.querySelector(".pink>span");
const Green = document.querySelector(".green>span");
const pie = document.querySelector(".pie-outer");
const retry = document.querySelector(".last-btn");
const AutoOption = document.querySelector(".audios");
let score = document.querySelector(".score");
let showQuizSection;
let hideMainsection;
let localStorageCounter;
let localStorageCount;
let showQuiz;

const rightAnswers = [];
const wrongAnswers = [];
const rightAudio = document.getElementById("right");
const wrongAudio = document.getElementById("wrong");
localStorage.getItem("showQuiz");
localStorage.getItem("showMain");
let Allow = false;
function playAudio() {
  rightAudio.play();
}
function playwrongAudio() {
  wrongAudio.play();
}
start.addEventListener("click", () => {
  showQuizSection = quizSection.classList.toggle("quiz-section-true");
  hideMainsection = main.classList.toggle("main-show-false");
  localStorage.setItem("showQuiz", showQuizSection);
  localStorage.setItem("saveMain", hideMainsection);

  let temp = false;
  unMute.addEventListener("click", () => {
    unMute.style.display = "none";
    Mute.style.display = "block";
  });
  Mute.addEventListener("click", () => {
    unMute.style.display = "block";
    Mute.style.display = "none";
  });
  let counter = 0;
  localStorage.setItem("counter", counter);
  localStorageCounter = localStorage.getItem("counter");
  const optionContainerDiv = document.createElement("div");
  optionContainerDiv.className = "options-container";

  const element = document.querySelector(".timer>span");
  let count = 30;
  let interval = setInterval(function () {
    count = count - 1;
    localStorage.setItem("count", count);
    localStorageCount = localStorage.getItem("count");

    if ((localStorageCount <= 30) & (localStorageCount > 15)) {
      element.innerHTML = `00:${count}`;
      quizSection.style.backgroundColor = "rgba(204, 226, 194, 1)";
      element.style.backgroundColor = "rgba(2, 164, 9, 0.43)";
      const nextOption = document.querySelector(".next-option>span");
      nextOption.style.color = "green";
    } else if ((localStorageCount <= 15) & (localStorageCount > 5)) {
      if (localStorageCount < 10) {
        element.innerHTML = `00:0${count}`;
      } else {
        element.innerHTML = `00:${count}`;
      }
      quizSection.style.backgroundColor = "rgba(212, 214, 159, 0.55)";
      element.style.backgroundColor = "rgba(197, 177, 0, 0.43)";
      const nextOption = document.querySelector(".next-option>span");
      nextOption.style.color = "rgba(197, 136, 0, 1)";
    } else if (localStorageCount <= 5) {
      element.innerHTML = `00:0${count}`;
      quizSection.style.backgroundColor = "rgba(219, 173, 173, 1)";
      element.style.backgroundColor = "rgba(197, 12, 0, 0.43)";
      const nextOption = document.querySelector(".next-option>span");
      nextOption.style.color = "rgba(197, 0, 0, 1)";
    }
  }, 1000);
  let timeout = setTimeout(() => {
    clearInterval(interval);
    const AutoOption = document.querySelectorAll(".option");
    [...AutoOption].forEach((e) => {
      const rightelement = document.querySelector(`#${e.id}`);
      if (rightelement.id === jsQuestions[0].answer) {
        rightelement.style.borderColor = "green";
        rightelement.children[2].style.display = "block";
        wrongAnswers.push("w");
        Allow = true;
      }
    });
  }, 30000);
  options.forEach((e) => {
    quizSection.append(optionContainerDiv);
    const optionDiv = document.createElement("div");
    optionDiv.className = "option";
    optionDiv.id = `${e}`;
    optionContainerDiv.append(optionDiv);
    const span1 = document.createElement("span");
    span1.innerText = jsQuestions[localStorageCounter].options[e];
    optionDiv.append(span1);
    const span2 = document.createElement("span");
    span2.className = "chose-wrong";
    const p = document.createElement("p");
    p.innerText = "You chose";
    span2.append(p);
    span2.style.display = "none";
    const img_wrong = document.createElement("img");
    img_wrong.src = "imges/wrong.svg";
    span2.append(img_wrong);
    optionDiv.append(span2);
    const span3 = document.createElement("span");
    span3.className = "chose-correct";
    const img_correct = document.createElement("img");
    img_correct.src = "imges/correct.svg";
    span3.append(img_correct);
    span3.style.display = "none";
    optionDiv.append(span3);

    optionDiv.addEventListener("click", () => {
      if (temp === false) {
        if (jsQuestions[localStorageCounter].answer === optionDiv.id) {
          const selected = document.querySelector(`#${optionDiv.id}`);
          selected.style.borderColor = "green";
          selected.children[2].style.display = "block";
          temp = true;
          rightAnswers.push("r");
          clearInterval(interval);
          Allow = true;
          if (Mute.style.display === "block") {
          } else {
            playAudio();
          }
          clearInterval(timeout);
        } else {
          const selected = document.querySelector(`#${optionDiv.id}`);
          selected.style.borderColor = "red";
          selected.children[1].style.display = "flex";
          const rightAnswere = document.querySelector(
            `#${jsQuestions[localStorageCounter].answer}`
          );

          wrongAnswers.push("w");
          rightAnswere.style.borderColor = "green";
          Allow = true;
          rightAnswere.children[2].style.display = "block";
          temp = true;
          clearInterval(interval);
          if (Mute.style.display === "block") {
          } else {
            playwrongAudio();
          }
          clearInterval(timeout);
        }
      }
    });
  });
  const lastElemnet = document.createElement("div");
  const lastElemnetSpan = document.createElement("span");
  lastElemnetSpan.innerText = "Next >";
  lastElemnet.append(lastElemnetSpan);
  lastElemnet.className = "next-option";
  quizSection.append(lastElemnet);
  const countQuestions = document.querySelector(".counter>span");
  console.log("i want to check this", localStorageCounter);
  countQuestions.innerText = `${localStorageCounter + 1}/25`;
  const next = document.querySelector(".next-option>span");
  next.addEventListener("click", () => {
    if (Allow === true) {
      Allow = false;
      counter++;
      localStorage.setItem("counter2", counter);
      temp = false;
      localStorageCounter = localStorage.getItem("counter2");
      console.log(localStorageCounter);
      clearInterval(interval);
      clearInterval(timeout);
      if (localStorageCounter < 25) {
        const element = document.querySelector(".timer>span");
        let count = 30;
        const optionText = document.querySelectorAll(".option");
        [...optionText].forEach((e) => {
          e.children[0].innerText =
            jsQuestions[localStorageCounter].options[e.id];
          e.style.borderColor = "rgba(217, 217, 217, 1)";
          e.children[1].style.display = "none";
          e.children[2].style.display = "none";
        });
        element.innerText = "00:30";
        interval = setInterval(function () {
          count = count - 1;
          localStorage.setItem("localCount", count);
          localStorageCount = localStorage.getItem("localCount");
          if ((localStorageCount <= 30) & (localStorageCount > 15)) {
            element.innerHTML = `00:${count}`;
            quizSection.style.backgroundColor = "rgba(204, 226, 194, 1)";
            element.style.backgroundColor = "rgba(2, 164, 9, 0.43)";
            const nextOption = document.querySelector(".next-option>span");
            nextOption.style.color = "rgba(1, 171, 8, 1)";
          } else if ((localStorageCount <= 15) & (localStorageCount > 5)) {
            if (localStorageCount < 10) {
              element.innerHTML = `00:0${localStorageCount}`;
            } else {
              element.innerHTML = `00:${localStorageCount}`;
            }
            quizSection.style.backgroundColor = "rgba(212, 214, 159, 0.55)";
            element.style.backgroundColor = "rgba(197, 177, 0, 0.43)";
            const nextOption = document.querySelector(".next-option>span");
            nextOption.style.color = "rgba(197, 136, 0, 1)";
          } else if (localStorageCount <= 5) {
            element.innerHTML = `00:0${count}`;
            quizSection.style.backgroundColor = "rgba(219, 173, 173, 1)";
            element.style.backgroundColor = "rgba(197, 12, 0, 0.43)";
            const nextOption = document.querySelector(".next-option>span");
            nextOption.style.color = "rgba(197, 0, 0, 1)";
          }
        }, 1000);
        timeout = setTimeout(() => {
          clearInterval(interval);
          clearInterval(interval);
          const AutoOption = document.querySelectorAll(".option");
          [...AutoOption].forEach((e) => {
            const rightelement = document.querySelector(`#${e.id}`);
            if (rightelement.id === jsQuestions[0].answer) {
              rightelement.style.borderColor = "green";
              rightelement.children[2].style.display = "block";
              wrongAnswers.push("w");
            }
          });
        }, 30000);
      }

      if (localStorageCounter < 25) {
        countQuestions.innerText = `${+localStorageCounter + 1}/25`;
      }
      if ((localStorageCounter >= 1) & (localStorageCounter < 25)) {
        question.innerText = jsQuestions[localStorageCounter].question;
      }
      if (localStorageCounter >= 25) {
        console.log("almost there");
        quizResultSection.style.display = "block";
        quizSection.style.display = "none";
        let wrongAnsPer = (wrongAnswers.length / 25) * 100;
        Pink.innerText = `${wrongAnsPer}%`;
        let rightAnsPer = (rightAnswers.length / 25) * 100;
        Green.innerText = `${rightAnsPer}%`;
        if (wrongAnsPer === 100) {
          Green.parentElement.style.display = "none";
        } else if (rightAnsPer === 100) {
          Pink.parentElement.style.direction = "none";
        }
        pie.style.background = `linear-gradient(265deg, rgba(255, 122, 122, 1) ${wrongAnsPer}%, rgba(53, 189, 58, 1) ${wrongAnsPer}% 100%)`;
      }
    }
  });
  retry.addEventListener("click", () => {
    quizResultSection.style.display = "none";
    location.reload();
    let;
  });
});

const next = document.querySelector(".next-option>span");

next.addEventListener("click", () => {
  if (Allow === true) {
    counter++;
    Allow = false;
    localStorage.setItem("counter", counter);
    localStorageCounter = localStorage.getItem("counter");
    temp = false;
    clearInterval(interval);
    clearInterval(timeout);
    if (counter < 25) {
      const element = document.querySelector(".timer>span");
      let count = 30;
      const optionText = document.querySelectorAll(".option");
      [...optionText].forEach((e) => {
        e.children[0].innerText =
          jsQuestions[localStorageCounter].options[e.id];
        e.style.borderColor = "rgba(217, 217, 217, 1)";
        e.children[1].style.display = "none";
        e.children[2].style.display = "none";
      });
      element.innerText = "00:30";
      interval = setInterval(function () {
        count = count - 1;
        localStorage.setItem("count2", count);
        localStorageCount = localStorage.getItem("count2");
        if ((localStorageCount <= 30) & (localStorageCount > 15)) {
          element.innerHTML = `00:${localStorageCount}`;
          quizSection.style.backgroundColor = "rgba(204, 226, 194, 1)";
          element.style.backgroundColor = "rgba(2, 164, 9, 0.43)";
          const nextOption = document.querySelector(".next-option>span");
          nextOption.style.color = "rgba(1, 171, 8, 1)";
        } else if ((localStorageCount <= 15) & (localStorageCount > 5)) {
          if (localStorageCount < 10) {
            element.innerHTML = `00:0${localStorageCount}`;
          } else {
            element.innerHTML = `00:${localStorageCount}`;
          }
          quizSection.style.backgroundColor = "rgba(212, 214, 159, 0.55)";
          element.style.backgroundColor = "rgba(197, 177, 0, 0.43)";
          const nextOption = document.querySelector(".next-option>span");
          nextOption.style.color = "rgba(197, 136, 0, 1)";
        } else if (localStorageCount <= 5) {
          element.innerHTML = `00:0${localStorageCount}`;
          quizSection.style.backgroundColor = "rgba(219, 173, 173, 1)";
          element.style.backgroundColor = "rgba(197, 12, 0, 0.43)";
          const nextOption = document.querySelector(".next-option>span");
          nextOption.style.color = "rgba(197, 0, 0, 1)";
        }
      }, 1000);
      timeout = setTimeout(() => {
        clearInterval(interval);
        clearInterval(interval);
        const AutoOption = document.querySelectorAll(".option");
        [...AutoOption].forEach((e) => {
          const rightelement = document.querySelector(`#${e.id}`);
          if (rightelement.id === jsQuestions[0].answer) {
            rightelement.style.borderColor = "green";
            rightelement.children[2].style.display = "block";
            wrongAnswers.push("w");
          }
        });
      }, 30000);
    }

    if (localStorageCounter < 25) {
      countQuestions.innerText = `${localStorageCounter + 1}/25`;
    }
    if ((localStorageCounter >= 1) & (localStorageCounter < 25)) {
      question.innerText = jsQuestions[localStorageCounter].question;
    }
    if (localStorageCounter >= 25) {
      quizResultSection.style.display = "block";
      quizSection.style.display = "none";
      let wrongAnsPer = (wrongAnswers.length / 25) * 100;
      Pink.innerText = `${wrongAnsPer}%`;
      let rightAnsPer = (rightAnswers.length / 25) * 100;
      Green.innerText = `${rightAnsPer}%`;
      if (wrongAnsPer === 100) {
        Green.parentElement.style.display = "none";
      } else if (rightAnsPer === 100) {
        Pink.parentElement.style.direction = "none";
      }
      pie.style.background = `linear-gradient(265deg, rgba(255, 122, 122, 1) ${wrongAnsPer}%, rgba(53, 189, 58, 1) ${wrongAnsPer}% 100%)`;
    }
  }
  
});


retry.addEventListener("click", () => {
  quizResultSection.style.display = "none";

  location.reload();
  if (HighestScore.length >= 1) {
    score.innerText = `Highest Score: ${HighestScore.length}/25`;
  } else {
    score.innerText = ``;
  }
});
