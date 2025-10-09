PROJECT_ROOT="$HOME/programming/personal/ebarml"
BACKEND_DIR="$PROJECT_ROOT/server"
FRONTEND_WEB_DIR="$PROJECT_ROOT/frontend-web"
FRONTEND_DESKTOP_DIR="$PROJECT_ROOT/frontend-desktop"
VENV_DIR="$PROJECT_ROOT/ebarml_env"

activate_venv() {
    if [ -f "$VENV_DIR/bin/activate" ]; then
        source "$VENV_DIR/bin/activate"
    else
        echo "Virtual environment not found at $VENV_DIR"
        exit 1
    fi
}

run_server() {
    echo "Starting server..."
    cd "$BACKEND_DIR" || exit
    activate_venv
    python app.py
}

run_frontend_web() {
    echo "Starting web app..."
    cd "$FRONTEND_WEB_DIR" || exit
    npm run dev
}

run_frontend_desktop() {
    echo "Starting desktop app..."
    cd "$FRONTEND_DESKTOP_DIR" || exit
    activate_venv
    python main.py
}

choose_server() {
    echo "Which part of ebarml do you want to run?"
    echo "1) Backend"
    echo "2) Frontend Web"
    echo "3) Frontend Desktop"
    echo "4) Exit"
    read -rp "Enter choice [1-4]: " choice

    case $choice in
        1) run_server ;;
        2) run_frontend_web ;;
        3) run_frontend_desktop ;;
        4) echo "Exiting..."; exit 0 ;;
        *) echo "Invalid choice"; choose_server ;;
    esac
}

PARAM="$1"

case $PARAM in
    server) run_server ;;
    frontend:web) run_frontend_web ;;
    frontend:desktop) run_frontend_desktop ;;
    "" ) choose_server ;;
    *) echo "Invalid parameter. Use: server | frontend | desktop" ; exit 1 ;;
esac