// Your FastAPI backend endpoint
const API_URL = "http://127.0.0.1:8000/random-dog";
const REQUEST_TIMEOUT_MS = 10000;

const frame = document.getElementById("frame");
const image = document.getElementById("dog-image");
const errorBox = document.getElementById("error");
const errorMessage = document.getElementById("error-message");
const nextBtn = document.getElementById("next-btn");

// Tracks the latest request so an old response can't overwrite a newer one
let requestId = 0;

function setState(state) {
  frame.dataset.state = state;
  image.hidden = state !== "success";
  errorBox.hidden = state !== "error";
}

function showError(message) {
  errorMessage.textContent = message;
  setState("error");
  nextBtn.textContent = "Try again";
}

// Fetch the image URL from the backend
async function fetchDogUrl() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(API_URL, { signal: controller.signal });

    if (!response.ok) {
      throw new Error(`The server responded with status ${response.status}.`);
    }

    const data = await response.json();

    if (!data || typeof data.image !== "string" || !data.image) {
      throw new Error("The server returned an unexpected response.");
    }

    return data.image;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("The request timed out. Please try again.");
    }
    if (err instanceof TypeError) {
      throw new Error("Can't reach the server. Check that the backend is running at " + API_URL + ".");
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// Preload the image so the loading state stays visible until it's ready
function preloadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(url);
    img.onerror = () => reject(new Error("The dog image failed to load."));
    img.src = url;
  });
}

async function loadDog() {
  const currentRequest = ++requestId;

  nextBtn.disabled = true;
  nextBtn.textContent = "Loading…";
  setState("loading");

  try {
    const url = await fetchDogUrl();
    await preloadImage(url);

    if (currentRequest !== requestId) return;

    image.src = url;
    setState("success");
    nextBtn.textContent = "Next Dog";
  } catch (err) {
    if (currentRequest !== requestId) return;
    showError(err.message || "Something went wrong.");
  } finally {
    if (currentRequest === requestId) {
      nextBtn.disabled = false;
    }
  }
}

nextBtn.addEventListener("click", loadDog);

// Load the first dog on page load
loadDog();
