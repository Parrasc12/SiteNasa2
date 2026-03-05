import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
from dotenv import load_dotenv
import urllib3

# Desativa avisos de segurança para o modo verify=False
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

NASA_API_KEY = os.getenv("NASA_API_KEY")
NASA_APOD_URL = "https://api.nasa.gov/planetary/apod"

@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "NASA APOD Backend is running!"})

@app.route('/api/apod', methods=['GET'])
def get_apod():
    date = request.args.get('date')
    
    if not date:
        return jsonify({"error": "Date parameter is required"}), 400
    
    params = {
        "api_key": NASA_API_KEY,
        "date": date
    }
    
    response = None
    try:
        # verify=False ignora erros de certificado SSL (comum em redes corporativas)
        response = requests.get(NASA_APOD_URL, params=params, verify=False)
        response.raise_for_status()
        data = response.json()
        return jsonify(data)
    except requests.exceptions.RequestException as e:
        error_msg = f"Error fetching data from NASA API: {str(e)}"
        if response is not None:
             try:
                 error_details = response.json()
                 error_msg = error_details.get("msg", error_msg)
             except:
                 pass
        return jsonify({"error": error_msg}), 500

if __name__ == '__main__':
    # Using port 5001 to avoid common Windows port 5000 conflicts
    app.run(debug=True, port=5001)
