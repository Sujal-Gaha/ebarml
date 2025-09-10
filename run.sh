PROJECT_ROOT="$HOME/programming/personal/ebarml"
BACKEND_DIR="$PROJECT_ROOT/backend"
FRONTEND_WEB_DIR="$PROJECT_ROOT/frontend-web"
FRONTEND_DESKTOP_DIR="$PROJECT_ROOT/frontend-desktop"
VENV_DIR="$PROJECT_ROOT/ebarml_env"

# ------------------------------
# Activate virtual environment
# ------------------------------
activate_venv() {
    if [ -f "$VENV_DIR/bin/activate" ]; then
        source "$VENV_DIR/bin/activate"
    else
        echo "Virtual environment not found at $VENV_DIR"
        exit 1
    fi
}

# ------------------------------
# Functions for each app
# ------------------------------
run_backend() {
    echo "Starting Django backend..."
    cd "$BACKEND_DIR" || exit
    activate_venv
    python manage.py runserver
}

run_frontend_web() {
    echo "Starting React frontend..."
    cd "$FRONTEND_WEB_DIR" || exit
    npm run dev
}

run_frontend_desktop() {
    echo "Starting Tkinter desktop app..."
    cd "$FRONTEND_DESKTOP_DIR" || exit
    activate_venv
    python main.py
}

# ------------------------------
# Prompt user
# ------------------------------
choose_server() {
    echo "Which part of ebarml do you want to run?"
    echo "1) Django Backend"
    echo "2) React Frontend"
    echo "3) Tkinter Desktop App"
    echo "4) Exit"
    read -rp "Enter choice [1-4]: " choice

    case $choice in
        1) run_backend ;;
        2) run_frontend_web ;;
        3) run_frontend_desktop ;;
        4) echo "Exiting..."; exit 0 ;;
        *) echo "Invalid choice"; exit 1 ;;
    esac
}

PARAM="$1"

case $PARAM in
    backend) run_backend ;;
    frontend:web) run_frontend_web ;;
    frontend:desktop) run_frontend_desktop ;;
    "" ) choose_server ;;
    *) echo "Invalid parameter. Use: backend | frontend | desktop" ; exit 1 ;;
esac