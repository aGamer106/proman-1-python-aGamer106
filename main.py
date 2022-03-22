from flask import Flask, render_template, url_for, request, redirect, session, jsonify
from dotenv import load_dotenv

import cryptography
import data_manager
from util import json_response
import mimetypes
import queries

mimetypes.add_type('application/javascript', '.js')
app = Flask(__name__)
load_dotenv()
app.secret_key = "32huifb1-9/?!-"


@app.route("/")
def index():
    """
    This is a one-pager which shows all the boards and cards
    """
    return render_template('design-2.html', username=session.get("username"))


@app.route("/api/boards")
@json_response
def get_boards():
    """
    All the boards
    """
    return queries.get_boards()


@app.route("/api/boards/<int:board_id>/cards/")
@json_response
def get_cards_for_board(board_id: int):
    """
    All cards that belongs to a board
    :param board_id: id of the parent board
    """
    return queries.get_cards_for_board(board_id)


@app.route("/login", methods=["GET", "POST"])
def login_form():
    message = None
    if request.method == "POST":
        info = {
            "username": request.form.get("username"),
            "password": request.form.get("password"),
        }
        user = data_manager.check_info(info)
        if user:
            if cryptography.verify_password(info["password"], user["password"]):
                session.update(
                    {
                        "username": user["username"],
                        "user_id": user["id"],
                    }
                )
                return redirect(url_for("index"))
            message = "Incorrect Password"
        else:
            message = "Incorrect Username."
    return render_template("login.html", message=message)


@app.route("/register", methods=["GET", "POST"])
def register_form():
    if request.method == "POST":
        username = request.form.get('username')
        user = data_manager.check_info({"username": username})
        if not user:
            data_manager.add_info_to_database(
                {
                    "username": username,
                    "password": cryptography.hash_password(request.form.get("password")),
                }
            )
            return redirect(url_for("index"))
        else:
            return render_template("register.html", message="User already exists.")
    return render_template("register.html")


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("index"))


@app.route('/api/delete-card/<card_id>', methods=['DELETE'])
def delete_card(card_id):
    data_manager.delete_card_from_board(card_id)




def main():
    app.run(debug=True)

    # Serving the favicon
    with app.app_context():
        app.add_url_rule('/favicon.ico', redirect_to=url_for('static', filename='favicon/favicon.ico'))

@app.route('/test/<id>')
def test(id):
    boards = data_manager.get_boards_by_id(id)
    return jsonify(boards)


if __name__ == '__main__':
    main()
