# 🎮 Tic-Tac-Toe — AI vs Human & 1 vs 1

A modern and interactive **Tic-Tac-Toe web game** built using **HTML, CSS, and JavaScript**.

The game supports two modes:

* 👥 **1 vs 1** — Play against another person
* 🤖 **Human vs AI** — Play against an unbeatable AI powered by the **Minimax Algorithm**

## ✨ Features

* 👥 Player vs Player (1 vs 1)
* 🤖 Human vs Unbeatable AI
* 🧠 Minimax Algorithm
* 🏆 Automatic win detection
* 🤝 Draw detection
* 📊 Scoreboard
* 🔄 Restart round
* 🏠 Back to main menu
* ✨ Winning-cell animation
* 📱 Responsive design
* 🎨 Modern user interface

## 🛠️ Technologies Used

* **HTML5** — Game structure
* **CSS3** — Styling and responsive UI
* **JavaScript** — Game logic and AI
* **Minimax Algorithm** — Unbeatable AI

## 🎮 Game Modes

### 👥 1 vs 1

Two players play on the same device.

```text
Player X → ❌
Player O → ⭕
```

Players take turns until one player wins or the game ends in a draw.

### 🤖 Human vs AI

The human player controls **X**, while the AI controls **O**.

The AI uses the **Minimax Algorithm** to evaluate possible moves and select the best move.

```text
Human → ❌ X
AI    → ⭕ O
```

The AI cannot be forced to lose. The best possible result against it is a draw.

## 🧠 How Minimax Works

The AI evaluates possible future game states.

```text
AI Win  → +10
Draw    →  0
AI Lose → -10
```

The algorithm explores possible moves and chooses the move with the highest possible outcome.

```text
Current Board
      ↓
Generate Possible Moves
      ↓
Evaluate Future Moves
      ↓
Minimax Algorithm
      ↓
Choose Best Move
      ↓
AI Makes Move
```

## 📁 Project Structure

```text
tic-tac-toe/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 How to Run

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project folder.

3. Open `index.html` in your browser.

That's it! 🎉

No server or database is required.

## 🔮 Future Improvements

* 🔊 Sound effects
* 🌙 Dark/Light mode
* 🎚️ AI difficulty levels
* 🏆 Online leaderboard
* 👤 Player names
* 💾 Save game statistics
* 🌐 Online multiplayer
* ⚙️ n8n integration for game analytics and automation

## 👨‍💻 Author

**MD Kaisar Raza**

Built as a web development and AI-algorithm project.

---

⭐ If you like this project, consider giving the repository a star!
