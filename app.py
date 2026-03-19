from flask import Flask, render_template, request, jsonify
import json
import os
from datetime import datetime

app = Flask(__name__)

# En una aplicación real, usaríamos una base de datos
# Pero como queremos usar localStorage del navegador, 
# nuestras rutas servirán para renderizar la interfaz
# y el frontend se encargará de almacenar en localStorage

# Flask sirve los archivos HTML mediante su sistema de plantillas integrado
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    # En una implementación real con backend, obtendríamos de BD
    # Pero como usamos localStorage, este endpoint no es necesario
    # Lo dejamos por si se quiere implementar backend en el futuro
    return jsonify([])

@app.route('/api/tasks', methods=['POST'])
def create_task():
    # Similar al anterior, este endpoint no es necesario para localStorage puro
    return jsonify({'success': False, 'message': 'Use localStorage directamente'})

@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    return jsonify({'success': False, 'message': 'Use localStorage directamente'})

@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    return jsonify({'success': False, 'message': 'Use localStorage directamente'})

if __name__ == '__main__':
    app.run(debug=True)