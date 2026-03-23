// Javascript

const button = document.getElementById("btn");
const showText = document.getElementById("text");
let quote = [
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "WinstonChurchill" },
  { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" },
  { text: "Hard choices, easy life. Easy choices, hard life.", author: "Jerzy Gregorek" },
  { text: "Discipline equals freedom.", author: "Jocko Willink" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Small steps every day.", author: "Unknown" },
  { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" }
];

button.addEventListener("click", doSomething)

function doSomething () {
  const randomIndex = Math.floor(Math.random() * quote.length);
  showText.innerHTML = quote[randomIndex].text + "<br>" +quote[randomIndex].author;
}

