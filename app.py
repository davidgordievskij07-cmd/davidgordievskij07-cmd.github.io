import os
from urllib.parse import urlencode

import requests
from flask import Flask, redirect, render_template, request, session, url_for

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "xbugulma-dev-secret-change-me")

YANDEX_CLIENT_ID = os.environ.get("YANDEX_CLIENT_ID", "")
YANDEX_CLIENT_SECRET = os.environ.get("YANDEX_CLIENT_SECRET", "")
YANDEX_REDIRECT_URI = os.environ.get("YANDEX_REDIRECT_URI", "")

AUTH_URL = "https://oauth.yandex.ru/authorize"
TOKEN_URL = "https://oauth.yandex.ru/token"
INFO_URL = "https://login.yandex.ru/info"


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/magic")
def magic():
    return render_template("magic.html", user=session.get("user"))


@app.route("/login")
def login():
    params = {
        "response_type": "code",
        "client_id": YANDEX_CLIENT_ID,
        "redirect_uri": YANDEX_REDIRECT_URI,
    }
    return redirect(AUTH_URL + "?" + urlencode(params))


@app.route("/callback")
def callback():
    code = request.args.get("code")
    error = request.args.get("error")
    if error or not code:
        return redirect(url_for("magic"))

    token_resp = requests.post(
        TOKEN_URL,
        data={
            "grant_type": "authorization_code",
            "code": code,
            "client_id": YANDEX_CLIENT_ID,
            "client_secret": YANDEX_CLIENT_SECRET,
        },
        timeout=15,
    )
    token_data = token_resp.json()
    access_token = token_data.get("access_token")
    if not access_token:
        return "Не удалось получить токен доступа", 400

    info_resp = requests.get(
        INFO_URL,
        params={"format": "json"},
        headers={"Authorization": "OAuth " + access_token},
        timeout=15,
    )
    info = info_resp.json()

    avatar_id = info.get("default_avatar_id")
    avatar = ""
    if avatar_id:
        avatar = "https://avatars.yandex.net/get-yapic/" + str(avatar_id) + "/islands-200"

    session["user"] = {
        "name": info.get("display_name") or info.get("real_name") or info.get("login"),
        "login": info.get("login"),
        "avatar": avatar,
    }
    return redirect(url_for("magic"))


@app.route("/logout")
def logout():
    session.pop("user", None)
    return redirect(url_for("magic"))


if __name__ == "__main__":
    app.run(debug=True)
