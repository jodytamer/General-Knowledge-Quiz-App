const questions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Cairo", correct: false },
      { text: "Moscow", correct: false },
    ]
  },
  {
    question: "What is the chemical symbol for gold??",
    answers: [
      { text: "He", correct: false },
      { text: "S", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ]
  },
  {
    question: "What is the largest planet in our solar system?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Jupiter", correct: true },
      { text: "Saturn", correct: false },
      { text: "Mars", correct: false },  
    ]
  },
  {
    question: "What is the smallest prime number?",
    answers: [
      { text: "1", correct: false },
      { text: "2", correct: true },
      { text: "3", correct: false },
      { text: "5", correct: false },
    ]
  },
  {
      question: "Who was the first woman to win a Nobel Prize?",
    answers: [
      { text: "Rosa Parks", correct: false },
      { text: "Marie Curie", correct: true },
      { text: "Frida Kahlo", correct: false },
      { text: "Mother Teresa", correct: false },
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score=0;

function startquiz(){
  currentQuestionIndex=0;
  score=0;
  nextButton.innerHTML="Next";
  showQuestion();
}

function showQuestion(){
  resetState();
  let currentQuestion=questions[currentQuestionIndex];
  let questionNo=currentQuestionIndex+1;
  questionElement.innerHTML=questionNo+". "+currentQuestion.question;

  currentQuestion.answers.forEach(answer=>{
    const button=document.createElement("button");
    button.innerHTML=answer.text;
    button.classList.add("btn");
    answerButtonsElement.appendChild(button);

    if(answer.correct){
      button.dataset.correct=answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });

  const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
document.getElementById("progress-fill").style.width = `${progressPercent}%`;
}

function resetState(){
  nextButton.style.display="none";
  while (answerButtonsElement.firstChild){
    answerButtonsElement.removeChild(answerButtonsElement.firstChild);
  }
}

function selectAnswer(e){
const selectedBtn=e.target;
const isCorrect=selectedBtn.dataset.correct==="true";

if (isCorrect){
  selectedBtn.classList.add("correct");
  score++;
}
else{
  selectedBtn.classList.add("incorrect");
}
Array.from(answerButtonsElement.children).forEach(button=>{
  if(button.dataset.correct==="true"){
    button.classList.add("correct");
  }
  button.disabled=true;
});
nextButton.style.display="block";
}

function showScore(){
  resetState();
  document.getElementById("progress-fill").style.width = "100%";
  questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML="Play Again";
  nextButton.style.display="block";
}

function handleNextButton(){
  currentQuestionIndex++;
  if(currentQuestionIndex<questions.length){
    showQuestion();
  }else{
    showScore();
  }
}


nextButton.addEventListener("click", ()=>{
 if(currentQuestionIndex<questions.length){
 handleNextButton();
}else{
  startquiz();
}

});

startquiz();