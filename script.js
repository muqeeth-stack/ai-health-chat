const diseases = {
  headache: {
    name: "Migraine",
    solution: "Take rest, avoid bright light, use Ibuprofen"
  },
  fever: {
    name: "Viral Fever",
    solution: "Drink fluids, take Paracetamol"
  },
  cough: {
    name: "Common Cold",
    solution: "Warm fluids, cough syrup"
  }
};

function sendMessage() {
  const input = document.getElementById("userInput").value.toLowerCase();
  const chatBox = document.getElementById("chatBox");

  chatBox.innerHTML += `<div class="user">${input}</div>`;

  let response = "Sorry, I couldn't understand.";

  for (let key in diseases) {
    if (input.includes(key)) {
      response = `${diseases[key].name}: ${diseases[key].solution}`;
    }
  }

  chatBox.innerHTML += `<div class="bot">${response}</div>`;
}

function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.start();

  recognition.onresult = function(event) {
    document.getElementById("userInput").value = event.results[0][0].transcript;
  };
}