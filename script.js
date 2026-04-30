let score = 0;
let wrong = 0;
let total = 0;
let currentIndex = 0;

const questions = [
  { q: "2+2?", a: "4" },
  { q: "5x3?", a: "15" },
  { q: "Capitale Italia?", a: "roma" }
];

/* =========================
   NAVIGAZIONE
========================= */
function go(page){
  window.location.href = page;
}

/* =========================
   UI UPDATE
========================= */
function updateUI(){

  const scoreEl = document.getElementById("score");
  if(scoreEl){
    scoreEl.textContent = `🏆 ${score}/${questions.length}`;
  }

  // 🔥 CREA LA PROGRESS BAR SE NON ESISTE
  let container = document.getElementById("progressContainer");

  if(!container){
    container = document.createElement("div");
    container.id = "progressContainer";

    const bar = document.createElement("div");
    bar.id = "progressBar";

    container.appendChild(bar);

    // la inserisce dentro la modal del gioco
    const modal = document.querySelector(".game-box") || document.body;
    modal.prepend(container);
  }

  const bar = document.getElementById("progressBar");

  if(bar){
    const percent = (total / questions.length) * 100;
    bar.style.width = percent + "%";
  }
}

/* =========================
   NUOVA DOMANDA
========================= */
function newQuestion(){

  if(total >= questions.length){
    endGame();
    return;
  }

  currentIndex = total;
  const q = questions[currentIndex];

  const questionEl = document.getElementById("question");
  if(questionEl){
    questionEl.textContent = q.q;
  }
}

/* =========================
   APERTURA GIOCO
========================= */
function openGame(){

  document.querySelector(".game-modal").classList.add("show");

  score = 0;
  wrong = 0;
  total = 0;
  currentIndex = 0;

  updateUI();
  newQuestion();
}

/* =========================
   CHIUSURA GIOCO
========================= */
function closeGame(){
  document.querySelector(".game-modal").classList.remove("show");
}

/* =========================
   RISPOSTA
========================= */
function checkAnswer(){

  if(total >= questions.length) return;

  const input = document.getElementById("answer");
  const value = input.value.trim().toLowerCase();

  const correct = questions[currentIndex].a;

  if(value === ""){
    wrong++;
  }
  else if(value === correct){
    score++;
  }
  else {
    wrong++;
  }

  total++;
  input.value = "";

  updateUI();

  if(total >= questions.length){
    endGame();
  } else {
    newQuestion();
  }
}

/* =========================
   EMOJI RISULTATO
========================= */
function getEmoji(percent){
  if(percent >= 90) return "🏆😎";
  if(percent >= 70) return "😊";
  if(percent >= 50) return "🙂";
  if(percent >= 30) return "😐";
  if(percent >= 10) return "😢";
  return "😭";
}

/* =========================
   FINE GIOCO
========================= */
function endGame(){

  const percent = Math.round((score / questions.length) * 100);
  const emoji = getEmoji(percent);

  document.getElementById("question").textContent =
    `Quiz completato ${emoji}`;

  document.getElementById("score").textContent =
    `${score}/${questions.length} corrette (${percent}%)`;

  const bar = document.getElementById("progressBar");
  if(bar){
    bar.style.width = "100%";
  }
}

/* =========================
   AUDIO CLICK
========================= */
const clickSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a9c5d2.mp3?filename=click-124467.mp3");
clickSound.preload = "auto";

function playSound(){
  try {
    clickSound.currentTime = 0;
    clickSound.play();
  } catch(e){
    console.log("Audio bloccato dal browser");
  }
}

/* =========================
   DOM READY
========================= */
document.addEventListener("DOMContentLoaded", () => {
const input = document.getElementById("answer");

if(input){
  input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
      e.preventDefault(); // evita comportamenti strani
      checkAnswer();
    }
  });
}
  /* SEARCH */
  const search = document.getElementById("searchBar");
  if(search){
    search.addEventListener("input", e => {
      const v = e.target.value.toLowerCase();
      document.querySelectorAll(".card").forEach(c => {
        c.style.display = c.innerText.toLowerCase().includes(v) ? "flex" : "none";
      });
    });
  }

  /* GALASSIA FIXATA */
  const canvas = document.getElementById("galaxy");

  if(canvas){
    const ctx = canvas.getContext("2d");
    let particles = [];

    function resize(){
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    for(let i = 0; i < 120; i++){
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3
      });
    }

    function animate(){
      requestAnimationFrame(animate);

      ctx.clearRect(0,0,canvas.width,canvas.height);

      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        if(p.x < 0) p.x = canvas.width;
        if(p.x > canvas.width) p.x = 0;
        if(p.y < 0) p.y = canvas.height;
        if(p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(6,182,212,0.6)";
        ctx.fill();
      });
    }

    animate();
  }

  /* SIDEBAR + HAMBURGER */
  window.toggleMenu = function(){
    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.querySelector(".menu-btn");

    sidebar.classList.toggle("open");

    if(sidebar.classList.contains("open")){
      menuBtn.style.opacity = "0";
      menuBtn.style.pointerEvents = "none";
    } else {
      menuBtn.style.opacity = "1";
      menuBtn.style.pointerEvents = "auto";
    }
  };

  /* CURSORE GLOW */
  const cursor = document.createElement("div");
  cursor.className = "cursor-glow";
  document.body.appendChild(cursor);

  document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });

  /* CLICK FX */
  document.addEventListener("click", e => {

    playSound();

    const fx = document.createElement("div");
    fx.textContent = "✦";

    fx.style.position = "fixed";
    fx.style.left = e.clientX + "px";
    fx.style.top = e.clientY + "px";
    fx.style.color = "#06b6d4";
    fx.style.pointerEvents = "none";
    fx.style.fontSize = "16px";
    fx.style.animation = "pop 0.6s ease forwards";

    document.body.appendChild(fx);

    setTimeout(() => fx.remove(), 600);
  });

  /* TOOLTIP */
  document.querySelectorAll(".card").forEach(card => {

    const tooltip = document.createElement("div");
    tooltip.className = "tooltip";
    tooltip.textContent = "Clicca per aprire";
    tooltip.style.position = "fixed";
    tooltip.style.opacity = "0";
    tooltip.style.pointerEvents = "none";
    tooltip.style.transition = "0.2s";
    document.body.appendChild(tooltip);

    card.addEventListener("mousemove", e => {
      tooltip.style.left = e.pageX + 10 + "px";
      tooltip.style.top = e.pageY + 10 + "px";
      tooltip.style.opacity = "1";
    });

    card.addEventListener("mouseleave", () => {
      tooltip.style.opacity = "0";
    });
  });

});