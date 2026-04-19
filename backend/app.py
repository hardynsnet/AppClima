from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import requests

import os 

load_dotenv()

app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("API_KEY")
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

@app.route("/clima")
def get_clima():
    ciudad = request.args.get("ciudad")

    if not ciudad:
        return jsonify({"error":"Debes enviar una ciudad"}), 400

    response = requests.get(BASE_URL, params = {
        "q":ciudad,
        "appid": API_KEY,
        "units": "metric",
        "lang": "es"
    })

    if response.status_code != 200:
        return jsonify({"error":"Ciudad no encontrada"}), 404

    datos = response.json()

    return jsonify({
        "ciudad": datos["name"],
        "pais":datos["sys"]["country"],
        "temperatura":datos["main"]["temp"],
        "sensacion":datos["main"]["feels_like"],
        "humedad":datos["main"]["humidity"],
        "descripcion":datos["weather"][0]["description"],
        "icono": datos["weather"][0]["icon"]
    })

if __name__ == "__main__":
    app.run(debug=True)