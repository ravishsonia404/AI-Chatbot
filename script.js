function sendMessage() {
  let input = document.getElementById("user-input");
  let message = input.value;

  if (message === "") return;

  let chatBox = document.getElementById("chat-box");

  chatBox.innerHTML += `<div class="message user">${message}</div>`;
  input.value = "";

  chatBox.scrollTop = chatBox.scrollHeight;

  let typing = document.createElement("div");
  typing.className = "message bot";
  typing.innerText = "Typing...";
  chatBox.appendChild(typing);

  setTimeout(() => {
    typing.remove();

    let reply = getBotReply(message);
    chatBox.innerHTML += `<div class="message bot">${reply}</div>`;

    chatBox.scrollTop = chatBox.scrollHeight;

    saveChat(); // 🔥 save chat
  }, 1000);
}

function getBotReply(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("hello") || msg.includes("hi"))
    return "Hey 👋 I'm your AI assistant!";

  if (msg.includes("how are you"))
    return "I'm just code, but I'm doing great 😄";

  if (msg.includes("website"))
    return "I can help you build a modern website 🚀";

  if (msg.includes("ai"))
    return "AI is changing the world 🤖";

  if (msg.includes("your name"))
    return "I'm your smart AI assistant";

  if (msg.includes("bye"))
    return "Goodbye! Have a great day 😊";

  let randomReplies = [
    "Interesting 🤔 tell me more!",
    "That sounds cool 😎",
    "I see! What else?",
    "Can you explain more?",
    "Wow 😮 that's nice!"
  ];

  return randomReplies[Math.floor(Math.random() * randomReplies.length)];
}

function startVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition not supported in this browser 😢");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;

  recognition.start();

  recognition.onresult = function(event) {
    const text = event.results[0][0].transcript;
    document.getElementById("user-input").value = text;
    sendMessage();
  };

  recognition.onerror = function(event) {
    console.log("Error:", event.error);
    alert("Error: " + event.error);
  };
}
//function startVoice() {
//  if (!('webkitSpeechRecognition' in window)) {
//    alert("Your browser does not support voice input 😢");
//    return;
//  }
//
//  let recognition = new webkitSpeechRecognition();
//  recognition.lang = "en-US";
//
//  recognition.onstart = function() {
//    console.log("Voice started...");
//  };
//
//  recognition.onresult = function(event) {
//    let text = event.results[0][0].transcript;
//    document.getElementById("user-input").value = text;
//    sendMessage();
//  };
//
//  recognition.onerror = function() {
//    alert("Mic error 😢 अनुमति allow करो");
//  };
//
//  recognition.start();
//}

// Load chat on refresh
window.onload = function() {
  let saved = localStorage.getItem("chat");
  if (saved) {
    document.getElementById("chat-box").innerHTML = saved;
  }
};

// Save chat after every message
function saveChat() {
  let chatBox = document.getElementById("chat-box");
  localStorage.setItem("chat", chatBox.innerHTML);
}
document.getElementById("user-input")
  .addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      sendMessage();
    }
});

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 300;

    if (top > offset) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
    }
  });
});