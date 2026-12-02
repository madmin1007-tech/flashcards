// ===== 单词卡片逻辑（可自行扩充词库） =====
const WORDS = [
  { word: "achieve", meaning: "达到，实现", pos: "v. 动词" },
  { word: "curious", meaning: "好奇的", pos: "adj. 形容词" },
  { word: "diligent", meaning: "勤奋的，用功的", pos: "adj. 形容词" },
  { word: "feedback", meaning: "反馈", pos: "n. 名词" },
  { word: "generous", meaning: "慷慨的，大方的", pos: "adj. 形容词" },
  { word: "improve", meaning: "改进，提高", pos: "v. 动词" },
  { word: "journey", meaning: "旅程", pos: "n. 名词" },
  { word: "knowledge", meaning: "知识", pos: "n. 名词" },
];

const card = document.getElementById("card");
const frontEl = document.getElementById("front");
const backEl = document.getElementById("back");
const counter = document.getElementById("counter");
const progress = document.getElementById("progress");

let index = 0;

function render() {
  const item = WORDS[index];
  frontEl.textContent = item.word;
  backEl.innerHTML = `${item.meaning}<span class="pos">${item.pos}</span>`;
  counter.textContent = `第 ${index + 1} / ${WORDS.length} 张`;
  progress.style.width = `${((index + 1) / WORDS.length) * 100}%`;
  card.classList.remove("flipped");
}

card.addEventListener("click", () => card.classList.toggle("flipped"));

document.getElementById("nextBtn").addEventListener("click", () => {
  index = (index + 1) % WORDS.length;
  render();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  index = (index - 1 + WORDS.length) % WORDS.length;
  render();
});

// "认识"按钮：标记后跳到下一张（简单演示，可扩展为 localStorage 记录）
document.getElementById("knownBtn").addEventListener("click", () => {
  index = (index + 1) % WORDS.length;
  render();
});

// 键盘支持：空格翻面，左右键切换
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    card.classList.toggle("flipped");
  }
  if (e.key === "ArrowRight") document.getElementById("nextBtn").click();
  if (e.key === "ArrowLeft") document.getElementById("prevBtn").click();
});

render();
