from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import threading
import speech_recognition as sr
import webbrowser
import os
from client import speak, ask_ai
import musicLibary

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

assistant_running = [False]


def processCommand(c):
    c = c.lower()

    if "open google" in c:
        speak("Opening Google")
        webbrowser.open("https://google.com")

    elif "open youtube" in c:
        speak("Opening YouTube")
        webbrowser.open("https://youtube.com")

    elif "open camera" in c:
        speak("Opening camera")
        os.system("start microsoft.windows.camera:")

    elif "play" in c:
        song = c.replace("play", "").strip()
        if song in musicLibary.music:
            speak(f"Playing {song}")
            webbrowser.open(musicLibary.music[song])
        else:
            speak("Song not found in your library.")

    else:
        # Everything else goes to OpenAI
        answer = ask_ai(c)
        speak(answer)


def assistant_loop():
    recognizer = sr.Recognizer()
    speak("System online. Say google to wake me up.")

    while assistant_running[0]:
        try:
            with sr.Microphone() as source:
                print("🎧 Listening for wake word...")
                recognizer.adjust_for_ambient_noise(source, duration=0.5)
                audio = recognizer.listen(source, timeout=5, phrase_time_limit=5)

            word = recognizer.recognize_google(audio)
            print("Heard:", word)

            if word.lower() == "google":
                speak("I am listening.")
                with sr.Microphone() as source:
                    audio = recognizer.listen(source, timeout=5, phrase_time_limit=8)
                    command = recognizer.recognize_google(audio)
                    print("Command:", command)
                    processCommand(command)

        except sr.UnknownValueError:
            pass
        except Exception as e:
            print(f"Loop Error: {e}")


# --- API Routes ---
@app.get("/")
def root():
    return {
        "status": "online",
        "message": "JARVIS Voice Assistant API is running",
        "version": "1.0",
        "assistant_active": assistant_running[0]
    }

@app.post("/start")
def start():
    if not assistant_running[0]:
        assistant_running[0] = True
        threading.Thread(target=assistant_loop, daemon=True).start()
        return {"status": "success", "message": "Jarvis started", "assistant_active": True}
    return {"status": "info", "message": "Jarvis already running", "assistant_active": True}

@app.post("/stop")
def stop():
    if assistant_running[0]:
        assistant_running[0] = False
        speak("Jarvis stopped.")
        return {"status": "success", "message": "Jarvis stopped", "assistant_active": False}
    return {"status": "info", "message": "Jarvis not running", "assistant_active": False}

@app.get("/status")
def status():
    return {
        "assistant_active": assistant_running[0],
        "status": "active" if assistant_running[0] else "inactive"
    }


if __name__ == "__main__":
    import uvicorn
    print("=" * 50)
    print("🤖 JARVIS Voice Assistant API")
    print("=" * 50)
    print("📡 Starting server on http://localhost:8000")
    print("📚 API Docs: http://localhost:8000/docs")
    print("=" * 50)
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)