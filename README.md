# 🎯 Learning Path Generator

A structured roadmap builder that creates personalized learning paths based on a user's goal, current skill level, and weekly availability.

The aim is simple: remove confusion, eliminate random tutorials, and give learners a clear, step-by-step path to mastery.

---

## 🚀 Problem

Most learners struggle with:

* Not knowing where to start
* Jumping between random YouTube videos
* No structured progression
* No milestone tracking
* Information overload

This project solves that by generating a structured, progressive roadmap tailored to the user.

---

## 🧠 Core Features (MVP)

* Input goal (e.g., Data Science, DSA, Web Development)
* Select current skill level (Beginner / Intermediate / Advanced)
* Enter available study hours per week
* Generate structured roadmap
* Weekly milestones
* Ordered topic progression
* Save user progress

---

## 🏗 Tech Stack

Backend:

* Python (Flask / FastAPI)
* MongoDB

Frontend:

* HTML / CSS / JavaScript (or React in future versions)

Version Control:

* Git + GitHub

---

## 📂 Project Structure

```
learning-path-generator/
│
├── backend/
│   ├── app.py
│   ├── models/
│   └── routes/
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
├── requirements.txt
└── README.md
```

---

## ⚙️ How It Works

1. User enters:

   * Goal
   * Skill Level
   * Weekly Time Commitment

2. The system:

   * Maps the goal to a structured topic tree
   * Adjusts difficulty based on level
   * Splits content into weekly milestones
   * Outputs a clear roadmap

---

## 🔮 Future Improvements

* AI-powered personalization
* Adaptive difficulty adjustment
* Performance tracking dashboard
* Weakness detection
* Smart revision planner
* Gamification (XP system, streak tracking)
* SaaS deployment

---

## 🎯 Vision

To build a scalable learning system that adapts to users and eliminates chaos from self-learning.

This is not just a roadmap tool.
It is a structured skill-building engine.

---

## 🛠 Setup Instructions

### 1. Clone Repository

```
git clone https://github.com/yourusername/learning-path-generator.git
cd learning-path-generator
```

### 2. Create Virtual Environment

```
python -m venv venv
source venv/bin/activate   # Mac/Linux
```

### 3. Install Dependencies

```
pip install -r requirements.txt
```

### 4. Run Application

```
python app.py
```

---

## 👨‍💻 Author

Srihith Rao
Computer Science Graduate
Focused on AI, Automation & Scalable Software Systems

---

## 📌 Status

Currently in MVP Development Phase.

---

If you found this useful or interesting, feel free to fork and contribute.
