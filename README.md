# Chatty.Chatbot
The project originally started as a Python-based command-line dictionary script, but has been completely reimagined and ported into an interactive, visually stunning frontend web application.  

Features
1. Interactive Chat Interface
Chatty functions just like a real messaging app. It features message bubbles, simulated typing animations, and timestamps for every interaction, making the conversation feel natural.

2. Real-time "Learning" Capabilities
Just like the original Python script, Chatty doesn't just reply—it learns!

If you ask Chatty a question or say a phrase it doesn't have in its database, it will enter a Learning State.
It will politely ask you, "Can you help me update my database? How do you respond to [your phrase]?"
Your next message will be securely saved, and Chatty will immediately start using your custom response in the future.
3. Local Storage Memory
Thanks to modern web technologies, Chatty has a persistent memory. When you teach it a new phrase, it saves the data to your browser's localStorage. Even if you close the tab, refresh the page, or shut down your computer, Chatty w
