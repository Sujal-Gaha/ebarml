import tkinter as tk
from tkinter import filedialog
import requests

def upload_file():
    file_path = filedialog.askopenfilename(filetypes=[("PDF/EPUB", "*.pdf *.epub")])
    if file_path:
        with open(file_path, "rb") as f:
            files = {"file": f}
            response = requests.post("http://127.0.0.1:8000/api/books/", files=files, data={"title": file_path})
        print(response.json())

root = tk.Tk()
root.title("ebarml Desktop")
tk.Button(root, text="Upload Book", command=upload_file).pack()
root.mainloop()
