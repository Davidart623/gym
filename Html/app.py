from flask import Flask, request, jsonify, send_from_directory
import os

app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/')
def index():
    return send_from_directory('.', 'gym.html')

@app.route('/<path:path>')
def static_files(path):
    if os.path.exists(path):
        return send_from_directory('.', path)
    return send_from_directory('.', 'gym.html')

@app.route('/api/contact', methods=['POST'])
def contact():
    data = request.get_json(silent=True) or {}
    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip()
    message = (data.get('message') or '').strip()

    if not name or not email or not message:
        return jsonify(error='Name, email, and message are required.'), 400

    print('Contact submission:', {'name': name, 'email': email, 'message': message})

    return jsonify(status='success', message='Thanks! Your message has been received.')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
