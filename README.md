# Academic Advisor Chatbot

This project is a conversational user interface (CUI) that helps college students choose courses for upcoming semesters. The chatbot provides personalized recommendations based on user input such as academic goals, interests, and requirements.

---

## Live Demo
https://academic-advisor-chatbot.vercel.app/

## GitHub Repository
https://github.com/charmi-koppolu/academic-advisor-chatbot

---

## Technologies Used
- Next.js (React framework)
- Material UI (MUI) for UI components
- Groq API (LLaMA 3.1 model)
- Vercel (deployment)
- GitHub (version control)

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/charmi-koppolu/academic-advisor-chatbot.git
cd academic-advisor-chatbot
```

### 2. Install dependencies
Run the following command to install all required packages:

```bash
npm install
```

### 3. Add environment variables
Create a `.env.local` file and add:

```bash
GROQ_API_KEY=your_api_key_here
```

Note: You will need your own Groq API key to run the chatbot locally.
You can get one from https://console.groq.com/

If you do not have an API key, you can still view the live deployed version here:
https://academic-advisor-chatbot.vercel.app/

### 4. Run the development server
Start the application locally by running:

```bash
npm run dev
```


### 5. Open the application

Open your browser and go to:

http://localhost:3000
