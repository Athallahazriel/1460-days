const openBtn = document.getElementById("openBtn");

const opening = document.getElementById("opening");

const gameContainer = document.getElementById("gameContainer");

const mainContent = document.getElementById("mainContent");

const loadingScreen = document.getElementById("loadingScreen");

const music = document.getElementById("bgMusic");

const love = document.getElementById("love");

const scoreText = document.getElementById("score");

let score = 0;

/* TOMBOL OPEN */
openBtn.addEventListener("click", () => {

  /* ANIMASI BUTTON */
  openBtn.classList.add("clicked");

  /* SPARKLE */
  for(let i = 0; i < 8; i++){

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.classList.add("sparkle");

    sparkle.style.left =
    Math.random() * 200 + "px";

    sparkle.style.top =
    Math.random() * 50 + "px";

    openBtn.appendChild(sparkle);

    setTimeout(() => {

      sparkle.remove();

    },1000);

  }

  /* HAPUS CLASS */
  setTimeout(() => {

    openBtn.classList.remove("clicked");

    /* MASUK GAME */
    opening.style.display = "none";

    gameContainer.style.display = "flex";

  },500);

});

/* POSISI AWAL */
let x = 100;
let y = 100;

/* GERAK */
let dx = 3;
let dy = 0;

/* ANIMASI LOVE */
function animateLove(){

  const box = document.querySelector(".game-area");

  const boxWidth = box.clientWidth;

  const loveSize = 70;

  x += dx;

  /* PANTUL */
  if(x <= 0 || x >= boxWidth - loveSize){

    dx *= -1;

  }

  love.style.left = x + "px";

  love.style.top = y + "px";

  requestAnimationFrame(animateLove);

}

/* JALANKAN */
animateLove();

/* KLIK LOVE */
love.addEventListener("click", () => {

  /* stop kalau sudah menang */
  if(score >= 5) return;
/* ANIMASI KLIK */
love.classList.add("clicked");

/* HAPUS ANIMASI */
setTimeout(() => {

  love.classList.remove("clicked");

}, 300);

/* EFEK +1 */
const plus = document.createElement("div");

plus.innerHTML = "+1 💖";

plus.classList.add("plus-one");

plus.style.left = x + "px";

plus.style.top = y + "px";

document.querySelector(".game-area").appendChild(plus);

/* HAPUS +1 */
setTimeout(() => {

  plus.remove();

}, 1000); 
  score++;

  scoreText.innerHTML = score;

  /* MENANG */
if(score >= 5){

    /* hilangkan game */
    gameContainer.style.display = "none";

    /* tampilkan loading */
    loadingScreen.style.display = "flex";

    setTimeout(() => {

        /* sembunyikan loading */
        loadingScreen.style.display = "none";

        /* tampilkan website */
        mainContent.classList.remove("hidden");

        /* musik */
        music.play();

    }, 3000);

}

});
/* BUKA SURAT */
const openLetter =
document.getElementById("openLetter");

const letterCard =
document.getElementById("letterCard");

openLetter.addEventListener("click", () => {

  /* sembunyikan amplop */
  openLetter.style.display = "none";

  document.querySelector(".click-text")
  .style.display = "none";

  /* tampilkan surat */
  letterCard.classList.remove("hidden");

});