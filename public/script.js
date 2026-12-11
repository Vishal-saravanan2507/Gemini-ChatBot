
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");

// Display messages
function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender);

    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Send message to backend
async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // Display user message
    addMessage(message, "user");

    userInput.value = "";

    sendButton.disabled = true;

    // Show loading message
    const loadingMessage = document.createElement("div");

    loadingMessage.classList.add("message", "bot");

    loadingMessage.textContent = "Gemini is thinking...";

    chatBox.appendChild(loadingMessage);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        // Send request to backend
        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        loadingMessage.remove();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        // Display Gemini response
        addMessage(data.reply, "bot");

    } catch (error) {

        loadingMessage.textContent = "Error: " + error.message;

    } finally {

        sendButton.disabled = false;

        userInput.focus();

    }
}

// Send button click
sendButton.addEventListener("click", sendMessage);

// Press Enter to send
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
