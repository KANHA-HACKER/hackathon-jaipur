import speech_recognition as sr
from openai import OpenAI
import webbrowser
import time
import os
from pathlib import Path
import pygame
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    raise ValueError("OPENAI_API_KEY not found in environment variables.")

client = OpenAI(api_key=api_key)

music_library = {
    "skyfall": "https://www.youtube.com/watch?v=sZrTJesvJeE",
    "blinding lights": "https://www.youtube.com/watch?v=4NRXx6ff67Q"
}

pygame.mixer.init()

recognizer = sr.Recognizer()
recognizer.energy_threshold = 2000
recognizer.dynamic_energy_threshold = True
recognizer.pause_threshold = 1.0
recognizer.non_speaking_duration = 0.5


def speak(text):
    print(f"\n[SPEAK] Trying to say: {text}")
    try:
        speech_file_path = Path(__file__).parent / "speech.mp3"

        print("[SPEAK] Calling OpenAI TTS...")
        response = client.audio.speech.create(
            model="tts-1",
            voice="onyx",
            speed=0.95,
            input=text
        )
        print("[SPEAK] TTS response received, saving file...")
        response.stream_to_file(speech_file_path)
        print("[SPEAK] File saved, loading into pygame...")

        pygame.mixer.music.load(str(speech_file_path))
        pygame.mixer.music.play()
        print("[SPEAK] Playing audio...")

        while pygame.mixer.music.get_busy():
            time.sleep(0.1)

        pygame.mixer.music.unload()
        time.sleep(0.5)

        if os.path.exists(speech_file_path):
            os.remove(speech_file_path)

        print("[SPEAK] Done speaking.\n")

    except Exception as e:
        print(f"[SPEAK ERROR] {e}")


def listen(prompt_label="", timeout=10, phrase_time_limit=12):
    print(f"\n[LISTEN] {prompt_label}")
    try:
        with sr.Microphone() as source:
            print("[LISTEN] Adjusting for noise...")
            recognizer.adjust_for_ambient_noise(source, duration=1)
            print("[LISTEN] ✅ Ready — speak now!")
            audio = recognizer.listen(source, timeout=timeout, phrase_time_limit=phrase_time_limit)

        print("[LISTEN] Processing speech...")
        text = recognizer.recognize_google(audio)
        print(f"[LISTEN] You said: {text}")
        return text

    except sr.UnknownValueError:
        print("[LISTEN] ❌ Could not understand.")
        return None
    except sr.WaitTimeoutError:
        print("[LISTEN] ⏱️ No speech detected.")
        return None
    except Exception as e:
        print(f"[LISTEN ERROR] {e}")
        return None


def ask_ai(question):
    print(f"\n[AI] Sending to OpenAI: {question}")
    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "You are Jarvis, a helpful voice assistant. Keep answers to 2-3 sentences max since this is voice."},
                {"role": "user", "content": question}
            ]
        )
        answer = response.choices[0].message.content
        print(f"[AI] Response: {answer}")
        return answer
    except Exception as e:
        print(f"[AI ERROR] {e}")
        return "Sorry, I had trouble connecting to the AI."


def processCommand(c):
    print(f"\n[COMMAND] Processing: {c}")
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
        if song in music_library:
            speak(f"Playing {song}")
            webbrowser.open(music_library[song])
        else:
            speak("Song not found in your library.")

    else:
        speak("Let me think...")
        answer = ask_ai(c)
        speak(answer)


if __name__ == "__main__":
    print("="*50)
    print("🤖 JARVIS STARTING...")
    print("="*50)

    speak("System online. Say google to wake me up.")

    while True:
        print("\n" + "="*50)
        print("🎧 Waiting for wake word 'google'...")
        print("="*50)

        word = listen(prompt_label="Wake word detection", timeout=5, phrase_time_limit=5)

        if word and "google" in word.lower():
            speak("I am listening.")

            command = listen(prompt_label="Command detection", timeout=5, phrase_time_limit=5)

            if command:
                processCommand(command)
            else:
                speak("I did not catch that. Please try again.")