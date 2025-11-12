from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/supervised')
def supervised():
    return render_template('supervised.html')

@app.route('/unsupervised')
def unsupervised():
    return render_template('unsupervised.html')

@app.route('/finetuning')
def finetuning():
    return render_template('finetuning.html')

@app.route('/validation')
def validation():
    return render_template('validation.html')

if __name__ == '__main__':
    app.run(debug=True)