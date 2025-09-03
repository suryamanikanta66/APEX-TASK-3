// === QUIZ ===
const quizData = [
  { question: "Which language is used for styling web pages?", options: ["HTML", "CSS", "JavaScript"], answer: "CSS" },
  { question: "Which tag is used for JavaScript?", options: ["<script>", "<js>", "<code>"], answer: "<script>" },
  { question: "What does DOM stand for?", options: ["Document Object Model", "Data Object Method", "Display Oriented Mode"], answer: "Document Object Model" }
];

let current = 0, score = 0;
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function loadQuiz() {
  questionEl.textContent = quizData[current].question;
  optionsEl.innerHTML = "";
  quizData[current].options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt);
    optionsEl.appendChild(btn);
  });
}
function checkAnswer(selected) {
  if (selected === quizData[current].answer) score++;
  nextBtn.style.display = "block";
}
nextBtn.onclick = () => {
  current++;
  if (current < quizData.length) {
    loadQuiz();
    nextBtn.style.display = "none";
  } else {
    questionEl.textContent = "Quiz Completed!";
    optionsEl.innerHTML = "";
    scoreEl.textContent = `Your Score: ${score}/${quizData.length}`;
    nextBtn.style.display = "none";
  }
};
loadQuiz();

// === IMAGE CAROUSEL ===
const images = [
  "assets/carousel/img1.jpg",
  "assets/carousel/img2.jpg",
  "assets/carousel/img3.jpg"
];
let index = 0;
const carouselImg = document.getElementById("carouselImg");

document.querySelector(".next").addEventListener("click", () => {
  index = (index + 1) % images.length;
  carouselImg.src = images[index];
});
document.querySelector(".prev").addEventListener("click", () => {
  index = (index - 1 + images.length) % images.length;
  carouselImg.src = images[index];
});

// === API FETCH (JOKE) ===
document.getElementById("jokeBtn").addEventListener("click", async () => {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  document.getElementById("joke").innerText = `${data.setup} - ${data.punchline}`;
});

// === Contact Form Validation ===
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("All fields are required!");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Enter a valid email!");
    return;
  }

  alert("Message sent successfully!");
  this.reset();
});
