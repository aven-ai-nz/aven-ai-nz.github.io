const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  mainNav?.classList.toggle("is-open", !isExpanded);
});
mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open menu");
    mainNav.classList.remove("is-open");
  });
});
const promptForm = document.querySelector(".prompt-form");
const promptInput = document.querySelector("#prompt-input");
const chatBody = document.querySelector(".try-chat-body");
function getReply(prompt) {
  const normalizedPrompt = prompt.toLowerCase();
  if (/code|debug|build|developer|ship/.test(normalizedPrompt)) {
    return "Let's make it manageable: tell me what you're building, what you've tried, and where you're stuck. We'll figure out the next step together.";
  }
  if (/business|customer|market|idea|grow|pitch/.test(normalizedPrompt)) {
    return "Let's find a useful first move. Who are you hoping to help, and what's one thing you wish was easier for them?";
  }
  if (/week|day|plan|project|organ|task|focus|calm/.test(normalizedPrompt)) {
    return "Let's get it out of your head and onto the page. What needs your attention, and what can wait? We'll make a plan that leaves some breathing room.";
  }
  return "I'm here to help you think it through. Tell me a little more about what you're working on, and we'll find a good place to start.";
}
function addMessage(className, content) {
  const message = document.createElement("div");
  message.className = className;
  if (className === "assistant-message") {
    const sparkle = document.createElement("span");
    sparkle.className = "ai-spark";
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.textContent = "✳";
    message.append(sparkle);
  }
  const text = document.createElement("span");
  text.textContent = content;
  message.append(text);
  chatBody.append(message);
  chatBody.scrollTop = chatBody.scrollHeight;
}
promptForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const prompt = promptInput.value.trim();
  if (!prompt) {
    promptInput.focus();
    return;
  }
  addMessage("user-message", prompt);
  addMessage("assistant-message", getReply(prompt));
  promptInput.value = "";
  promptInput.focus();
});
document.querySelectorAll(".prompt-pills button").forEach((button) => {
  button.addEventListener("click", () => {
    promptInput.value = button.dataset.prompt;
    promptForm.requestSubmit();
  });
});
