
let codeBox = document.querySelectorAll(".code-box"); 
let generateBtn = document.querySelectorAll(".generate-btn"); 


// collection of random data
const specialStatements = [
  "Success comes to those who never give up",
  "Every day is a new opportunity to grow",
  "Hard work always beats talent",
  "Believe in yourself and your dreams",
  "Consistency is the key to success",
  "Small steps lead to big achievements",
  "Failure is the first step to success", 
  "Learn something new every single day",
  "Focus on progress, not perfection",
  "Your mindset defines your future",
  "Discipline creates powerful results",
  "Dream big and start small",
  "Challenges make you stronger",
  "Never stop improving yourself",
  "Patience and effort bring rewards",
  "Coding today builds tomorrow",
  "Stay hungry for knowledge",
  "Success is a journey, not a destination",
  "Turn problems into possibilities",
  "You are capable of amazing things"
];

generateBtn[0].addEventListener("click",()=> {
     const index = Math.floor(Math.random()*20);
     codeBox[0].textContent = specialStatements[index];
})