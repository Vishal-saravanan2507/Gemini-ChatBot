
from flask import Flask, request, jsonify
from dotenv import load_dotenv
from google import genai
import os

load_dotenv()

app = Flask(__name__, static_folder="public", static_url_path="")

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

@app.route("/")
def home():
    return app.send_static_file("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        user_message = data.get("message", "").strip()

        if not user_message:
            return jsonify({"error": "Please enter a message"}), 400

        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=user_message
        )

        return jsonify({"reply": response.text})

    except Exception as error:
        print("Gemini API Error:", error)
        return jsonify({"error": str(error)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=3000)
