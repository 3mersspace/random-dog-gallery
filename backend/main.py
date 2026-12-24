import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/random-dog")
def get_random_dog():
    try:
        response = requests.get(
            "https://dog.ceo/api/breeds/image/random",
            timeout=5,
        )
        response.raise_for_status()
        return {"image": response.json()["message"]}
    except (requests.RequestException, KeyError, ValueError):
        raise HTTPException(status_code=502, detail="Could not fetch a dog image.")
