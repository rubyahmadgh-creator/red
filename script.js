const screens = document.querySelectorAll(".screen");
const startBtn = document.getElementById("startBtn");

const fareedVideo = document.getElementById("fareedVideo");
const audio = document.getElementById("audio");
const mainImage = document.getElementById("mainImage");

const choices = document.getElementById("choices");
const choiceLeft = document.getElementById("choiceLeft");
const choiceRight = document.getElementById("choiceRight");

let step = 0;

const images = [
  "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/red.png",
  "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/red%20tamato.png",
  "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/roman%20red.png",
  "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/strab%20red.png"
];

startBtn.onclick = () => {
  showScreen(1);
  playStep();
};

function showScreen(index) {
  screens.forEach(s => s.classList.remove("active"));
  screens[index].classList.add("active");
}

function playStep() {
  if (step < images.length) {
    mainImage.style.display = "block";
    choices.classList.add("hidden");

    mainImage.src = images[step];
    fareedVideo.currentTime = 0;
    fareedVideo.play();

    audio.src = "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/red.mp3";
    audio.play();

    audio.onended = () => {
      fareedVideo.pause();
      setTimeout(() => {
        step++;
        playStep();
      }, 4000);
    };
  } else {
    showQuestion();
  }
}

function showQuestion() {
  mainImage.style.display = "none";
  choices.classList.remove("hidden");

  choiceLeft.src = "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/red.png"; // إجابة صحيحة
  choiceRight.src = "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/ankaboot%20black.png"; // خطأ

  choiceLeft.onclick = correct;
  choiceRight.onclick = wrong;
}

function correct() {
  showScreen(2);
}

function wrong() {
  const box = document.querySelector(".game-container");
  box.classList.add("shake");
  setTimeout(() => box.classList.remove("shake"), 300);
}
