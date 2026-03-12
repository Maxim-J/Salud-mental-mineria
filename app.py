from flask import Flask, render_template

# Inicializamos la aplicación Flask
app = Flask(__name__)

# Definimos una "ruta". Esto significa que cuando alguien vaya a la página principal ('/')
# se ejecutará la función 'home'.
@app.route('/')
def home():
    # Renderizamos (mostramos) el archivo HTML
    return render_template('index.html')

# Esta condición asegura que el servidor solo se ejecute si ejecutamos este archivo directamente
if __name__ == '__main__':
    # debug=True permite que el servidor se reinicie si haces cambios en el código
    app.run(debug=True)
