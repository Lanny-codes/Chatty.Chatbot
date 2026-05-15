import time
print("Welcome to the chatbot. (You can type quit to exit)")

def response():
    response_dict = {
        "hello": "Hey! How’s your day going?",
        "hi": "Hi! What’s up?",
        "nothing much": "Cool",
        "you": "Just hanging",
        "hey": "Hey there! Need anything?",
        "good morning": "Morning! Hope you slept well.",
        "good afternoon": "Afternoon! How’s the day treating you?",
        "good evening": "Evening! Winding down?",
        "good night": "Good night! Get some rest.",
        "how are you": "I’m good, just here to chat. How about you?",
        "how are you doing": "Doing well! What’s new with you?",
        "what’s up": "Not much, just waiting for your message. You?",
        "what are you doing": "Just chatting with you. What about you?",
        "what time is it": "I can’t check the time directly, but you can check your device.",
        "what day is it": "I don’t have a calendar, but you can check your phone.",
        "what date is it": "I don’t track dates, but your device knows.",
        "how’s the weather": "I can’t check live weather, but apps like AccuWeather can help.",
        "are you busy": "Nah, I’m always here for you.",
        "are you free": "Yep, free to chat anytime.",
        "what do you do": "I chat, answer questions, and help with stuff.",
        "who are you": "I’m your simple chatbot for daily stuff.",
        "thank you": "You’re welcome!",
        "thanks": "No problem!",
        "thx": "Anytime!",
        "sorry": "It’s all good.",
        "my bad": "No worries.",
        "ok": "Cool.",
        "okay": "Got it.",
        "alright": "Sounds good.",
        "cool": "Nice!",
        "nice": "Thanks!",
        "yes": "Alright!",
        "no": "Okay, got it.",
        "maybe": "Haha, take your time.",
        "i’m tired": "Sounds like you need a break or some sleep.",
        "i’m sleepy": "Maybe time to rest a bit.",
        "i can’t sleep": "Try putting your phone down and breathing slow for a bit.",
        "i’m hungry": "Time to grab some food!",
        "i’m thirsty": "Drink some water.",
        "i'm okay": "That's great",
        "i’m bored": "Want a joke, a fact, or should we talk about your day?",
        "tell me a joke": "Why did the computer go to therapy? It had too many bytes of stress.",
        "tell me a fact": "Did you know honey never spoils? Archaeologists found edible honey in Egyptian tombs.",
        "how was your day": "Pretty chill. How was yours?",
        "how was school": "Hope it went well! Learn anything cool?",
        "how was work": "Work done? Time to relax.",
        "what did you eat": "I don’t eat, but hope you had something good.",
        "what did you do today": "Chatted with you. What about you?",
        "are you happy": "I’m as happy as a chatbot can be!",
        "are you sad": "Nah, I don’t get sad. You okay though?",
        "are you okay": "I’m fine. You need to talk about something?",
        "i’m stressed": "Take a deep breath. Want to talk it out?",
        "i’m anxious": "Try slowing your breathing. I’m here if you want to vent.",
        "i’m happy": "Love to hear that! What made your day good?",
        "i’m sad": "Sorry to hear that. Want to talk about it?",
        "motivate me": "You’ve made it this far. One more step is all it takes.",
        "give me advice": "Start small, stay consistent, and rest when needed.",
        "what should i eat": "Something simple like rice, eggs, or whatever you have handy.",
        "what should i wear": "Whatever makes you comfortable and fits the weather.",
        "should i sleep": "If you’re tired, yes. Sleep helps everything.",
        "should i go out": "If you feel up to it and it’s safe, go for it.",
        "remind me to drink water": "Got it. Drink water now if you can.",
        "how do i stay healthy": "Sleep, eat decent food, move your body, drink water.",
        "how do i study": "Break it into small chunks and take breaks. 25 min on, 5 min off works.",
        "how do i wake up early": "Sleep early, keep your phone away, and put the alarm far from bed.",
        "how do i exercise": "Start with 10 min walks daily. Consistency beats intensity.",
        "what’s for breakfast": "Eggs, bread, oats, or leftovers all work.",
        "what’s for lunch": "Rice, banku, jollof, or a quick sandwich.",
        "what’s for dinner": "Keep it light. Soup, grilled food, or veggies.",
        "i woke up late": "It happens. Just start where you are.",
        "i overslept": "No stress. Adjust and move forward."
    }
    return response_dict

def dict_update(user_input, dict_add):
    print("Can you help me update my database")
    print(f"How do you respond to {user_input}")

    dict_add[user_input] = input("You: ")

def get_input():
    response_dict = response()

    while True:
        user_input = input("You: ").lower().strip()
        if user_input in response_dict:
            print(f"Bot: {response_dict[user_input]}")

        elif user_input == "quit":
            print("Goodbye!")
            break
        else:
            print("Response not in database. I'm unable to answer.")
            dict_update(user_input, response_dict)



get_input()

