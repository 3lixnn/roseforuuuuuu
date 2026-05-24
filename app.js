const capybara =
  document.getElementById("capybara");

const game =
  document.getElementById("game");

const totalText =
  document.getElementById("total");

let total = 0;

// 먹는 소리
const sounds = [
  "eat1.mp3",
  "eat3.mp3"
];

// 풀 생성
function createGrass() {

  const grass =
    document.createElement("img");

  grass.src = "grass.png";
  grass.className = "grass";

  grass.draggable = true;

  const gameWidth = 1000;

  grass.style.left =
    Math.random() * (gameWidth - 120) + "px";

  grass.style.top =
    (250 + Math.random() * 250) + "px";

  game.appendChild(grass);

  // 🔥 공통 처리 함수
  function eatGrass() {

    grass.draggable = false;

    capybara.src = "capybara_idle.png";

    capybara.style.width = "360px";
    capybara.style.left = "320px";
    capybara.style.bottom = "0px";

    const randomSound =
      sounds[Math.floor(Math.random() * sounds.length)];

    const eatSound =
      new Audio(randomSound);

    eatSound.play();

    const weight =
      (Math.random() * 2).toFixed(1);

    total += Number(weight);

    totalText.textContent =
      total.toFixed(1);

    grass.remove();

    setTimeout(() => {

      capybara.src = "capybara.png";

      capybara.style.width = "440px";
      capybara.style.left = "280px";
      capybara.style.bottom = "20px";

    }, 1000);

    createGrass();
  }

  // 🖱 PC 드래그
  grass.addEventListener("dragend", eatGrass);

  // 📱 모바일 터치
  grass.addEventListener("touchend", (e) => {
    e.preventDefault();
    eatGrass();
  });

}

// 시작 풀 3개
createGrass();
createGrass();
createGrass();