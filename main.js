const boxes = document.querySelectorAll(".box");
const colorText = document.querySelector("#color");
const btn = document.querySelector("#btn");

console.log(boxes);

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return "rgb(" + r + ", " + g + ", " + b + ")";
}

let correctColor = "";
let count = 3;

function newRound() {
  boxes.forEach(function (box, i) {
    if (i < count) {
      box.style.backgroundColor = randomColor();
    } else {
      box.style.backgroundColor = "white";
    }
  });

  const index = Math.floor(Math.random() * count);
  correctColor = boxes[index].style.backgroundColor;
  colorText.textContent = correctColor;
}

boxes.forEach(function (box) {
  box.addEventListener("click", function () {
    if (box.style.backgroundColor === "white") {
      return;
    }

    if (box.style.backgroundColor === correctColor) {
      Swal.fire({ title: "სწორია! 🎉", icon: "success" });
    } else {
      Swal.fire({ title: "არასწორია 😢", icon: "error" });
    }

    newRound();
  });
});

btn.addEventListener("click", newRound);

newRound();

const easyBtn = document.querySelector("#easy");
const mediumBtn = document.querySelector("#medium");
const hardBtn = document.querySelector("#hard");
const diffBtns = document.querySelectorAll(".diff-btn");

function setLevel(newCount, activeBtn) {
  count = newCount;
  diffBtns.forEach(function (button) {
    button.classList.remove("active");
  });
  activeBtn.classList.add("active");
  newRound();
}

easyBtn.addEventListener("click", function () {
  setLevel(3, easyBtn);
});

mediumBtn.addEventListener("click", function () {
  setLevel(6, mediumBtn);
});

hardBtn.addEventListener("click", function () {
  setLevel(9, hardBtn);
});
