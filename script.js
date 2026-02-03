const messages = [
  "You know the answer 💕",
  "Hehe 🤭",
  "Nice try 😌",
  "No is not an option 🥰",
  "Just click yes 💖",
  "Why you lying to yourself 😏",
  "You’re already smiling 😘",
  "Be honest now 😌",
  "We both know it’s YES 💞",
  "Stop pretending 😏",
  "Go on… click it 💖"
];

let msgIndex = 0;

const noBtn = document.getElementById("noBtn");

// RUN AWAY + SHOW TEXT
noBtn.addEventListener("mouseenter", () => {
  // Move NO button randomly
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  // Show ONE floating message
  showFloatingText();
});

function showFloatingText() {
  const bubble = document.createElement("div");
  bubble.className = "floating-text";
  bubble.innerText = messages[msgIndex % messages.length];
  msgIndex++;

  // Random screen position
  bubble.style.top = `${Math.random() * 70 + 10}vh`;
  bubble.style.left = `${Math.random() * 70 + 10}vw`;

  document.body.appendChild(bubble);

  // Remove after animation
  setTimeout(() => {
    bubble.remove();
  }, 4000);
}

// YES BUTTON
document.getElementById("yesBtn").addEventListener("click", () => {
  window.location.href = "yes.html";
});
