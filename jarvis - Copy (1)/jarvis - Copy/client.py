import os
import time
import pygame
from pathlib import Path
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

pygame.mixer.init()


def speak(text):
    """Uses OpenAI TTS for a high-quality human voice."""
    try:
        print(f"Assistant: {text}")

        speech_file_path = Path(__file__).parent / "speech.mp3"
        response = client.audio.speech.create(
            model="tts-1",
            voice="alloy",  # Options: alloy, echo, fable, onyx, nova, shimmer
            input=text
        )
        response.stream_to_file(speech_file_path)

        pygame.mixer.music.load(str(speech_file_path))
        pygame.mixer.music.play()

        while pygame.mixer.music.get_busy():
            time.sleep(0.1)

        os.remove(speech_file_path)

    except Exception as e:
        print(f"Speech Error: {e}")


def ask_ai(question):
    """Sends the user's prompt to OpenAI GPT-4o."""
    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "You are a helpful, witty voice assistant."},
                {"role": "user", "content": question}
            ]
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"I encountered an error connecting to the AI: {e}"