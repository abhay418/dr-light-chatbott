const symptoms = [
  "Persistent cough",
  "Coughing up blood",
  "Shortness of breath",
  "Chest pain",
  "Hoarseness",
  "Unexplained weight loss",
  "Fatigue",
  "Recurring infections"
];

const adviceMap = {
  low: "Your symptoms are not strongly indicative of lung cancer, but stay observant and avoid risk factors like smoking and pollution.",
  moderate: "Your symptoms may relate to lung issues. Consult a pulmonologist. Avoid tobacco, eat anti-inflammatory foods, and stay hydrated.",
  high: "Your symptoms are concerning. Please consult a healthcare provider immediately. Early diagnosis improves outcomes significantly."
};

const symptomButtonsContainer = document.getElementById("symptom-buttons");
const chatBox = document.getElementById("chat-box");
const analyzeBtn = document.getElementById("analyze-btn");
let selectedSymptoms = [];

symptoms.forEach(symptom => {
  const button = document.createElement("button");
  button.textContent = symptom;
  button.addEventListener("click", () => toggleSymptom(button, symptom));
  symptomButtonsContainer.appendChild(button);
});

function toggleSymptom(button, symptom) {
  if (selectedSymptoms.includes(symptom)) {
    selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
    button.classList.remove("selected");
  } else {
    selectedSymptoms.push(symptom);
    button.classList.add("selected");
  }
}

analyzeBtn.addEventListener("click", () => {
  const userMsg = `I have ${selectedSymptoms.length ? selectedSymptoms.join(", ") : "no symptoms"}.`;
  addMessage("user", userMsg);

  showTyping(() => {
    const risk = getRiskLevel(selectedSymptoms.length);
    const advice = adviceMap[risk];
    const report = generateReport(risk, selectedSymptoms.length);
    addMessage("bot", `${report}\n\n${advice}`);
  });
});

function addMessage(sender, text) {
  const msgDiv = document.createElement("div");
  msgDiv.className = `chat-message ${sender}`;
  msgDiv.textContent = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping(callback) {
  const typingDiv = document.createElement("div");
  typingDiv.className = "typing-indicator";
  typingDiv.textContent = "Dr. Light is typing...";
  chatBox.appendChild(typingDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
  setTimeout(() => {
    chatBox.removeChild(typingDiv);
    callback();
  }, 1500);
}

function getRiskLevel(count) {
  if (count >= 5) return "high";
  if (count >= 3) return "moderate";
  return "low";
}

function generateReport(risk, count) {
  let levelLabel = risk.charAt(0).toUpperCase() + risk.slice(1);
  return `🩺 Risk Level: ${levelLabel}\n📊 Symptoms Selected: ${count}\n📈 Severity Chart: [${"⬛".repeat(count)}${"⬜".repeat(8 - count)}]`;
}
