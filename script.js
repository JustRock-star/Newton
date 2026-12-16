const dropButton = document.querySelector("#drop-apple");
const apple = document.querySelector("#orbit-apple");

dropButton.addEventListener("click", () => {
  apple.classList.remove("dropping");
  void apple.offsetWidth;
  apple.classList.add("dropping");
  dropButton.disabled = true;
  dropButton.querySelector(".play-icon").textContent = "✓";
  window.setTimeout(() => {
    apple.classList.remove("dropping");
    dropButton.disabled = false;
    dropButton.querySelector(".play-icon").textContent = "↓";
  }, 1450);
});

const quiz = document.querySelector("#gravity-quiz");
const feedback = document.querySelector("#quiz-feedback");

quiz.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = new FormData(quiz).get("answer");

  if (!answer) {
    feedback.textContent = "Նախ ընտրիր պատասխանը։";
    feedback.classList.remove("correct");
    return;
  }

  if (answer === "b") {
    feedback.textContent = "Ճիշտ է։ Երկրի ձգողությունն է պահում Լուսնին ուղեծրում։";
    feedback.classList.add("correct");
  } else {
    feedback.textContent = "Փորձիր կրկին․ ո՞ր ուժն է նաև խնձորին դեպի Երկիր քաշում։";
    feedback.classList.remove("correct");
  }
});
