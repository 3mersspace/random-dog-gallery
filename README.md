# Random Dog Gallery

A small web app that shows a random dog image on every click.
FastAPI backend, plain HTML/CSS/JavaScript frontend. Images come from the [Dog CEO API](https://dog.ceo/dog-api/).

## Features
- Loading and error states
- Request timeout and retry
- Responsive layout

## Run locally
```bash
pip install -r requirements.txt
cd backend
uvicorn main:app --reload
```
Then open `frontend/index.html` in your browser.

## Structure
```
backend/main.py
frontend/index.html
frontend/style.css
frontend/script.js
requirements.txt
```
<img width="1918" height="932" alt="Screenshot 2026-12-24 195209" src="https://github.com/user-attachments/assets/730bd034-43fd-45ec-82c4-15c8812e79f8" />
