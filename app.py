
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("home.html")


@app.route("/explore")
def explore():
    return render_template("explore.html")


@app.route("/learning")
def learning():
    return render_template("learning.html")


@app.route("/scammer-desk")
def scammer_desk():
    return render_template("scammer_desk.html")


@app.route("/trust-meter")
def trust_meter():
    return render_template("trust_meter.html")


@app.route("/behind-curtain")
def behind_curtain():
    return render_template("behind_curtain.html")


@app.route("/campus-scanner")
def campus_scanner():
    return render_template("campus_scanner.html")


if __name__ == "__main__":
    app.run(debug=True)
