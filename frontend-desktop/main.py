import tkinter as tk
from tkinter import W, filedialog
import requests

SCREEN_WIDTH = 800
SCREEN_HEIGHT = 600

BACKGROUND_COLOR = "#F2F2F2"
TEXT_COLOR = "#333333"

def upload_file():
    file_path = filedialog.askopenfilename(filetypes=[("PDF/EPUB", "*.pdf *.epub")])
    if file_path:
        with open(file_path, "rb") as f:
            files = {"file": f}
            response = requests.post("http://127.0.0.1:8000/api/books/", files=files, data={"title": file_path})
        print(response.json())

window = tk.Tk()

window.title("EBarML")
window.resizable(False, False)

canvas = tk.Canvas(window, bg=BACKGROUND_COLOR, width=SCREEN_WIDTH, height=SCREEN_HEIGHT)
canvas.pack()

button = tk.Button(window, text="Upload Book", command=upload_file).pack()

window.update()

window_width = window.winfo_width()
window_height = window.winfo_height()
screen_width = window.winfo_screenwidth()
screen_height = window.winfo_screenheight()

x = int((screen_width / 2) - (window_width / 2))
y = int((screen_height / 2) - (window_height / 2))

window.geometry(f"{window_width}x{window_height}+{x}+{y}")

window.mainloop()
