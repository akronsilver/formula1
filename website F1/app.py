from flask import Flask, render_template

app = Flask(__name__)

#для истории страница
@app.route('/')
def home():
    return render_template('index.html') 

#для запчастей страница
@app.route('/parts')
def parts():
    return render_template('parts.html')
    
#для пилотов страница
@app.route('/pilots')
def pilots():
    return render_template('pilots.html')

# для страницы с треками
@app.route('/treck')
def treck():
    return render_template('treck.html')
    
if __name__ == '__main__':
    app.run(debug=True)