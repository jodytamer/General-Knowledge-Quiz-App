General Knowledge Quiz App

An interactive multiple-choice quiz web application built with **HTML**, **CSS**, and **JavaScript**. Users answer questions one by one, receive immediate visual feedback on their choices, track progress with a dynamic progress bar, and view their final score with an option to replay.

🔗 Live Demo:
https://jodytamer.github.io/General-Knowledge-Quiz-App/

Features

- **Dynamic Question Rendering:** Displays numbered questions and dynamically generated answer buttons from a structured JavaScript array.
- **Instant Answer Feedback:** Highlights selected answers as correct or incorrect, reveals the right answer, and disables remaining choices to prevent duplicate clicks.
- **Progress Tracking:** Updates a smooth progress bar from `0%` at the start to `100%` upon completing the quiz.
- **Score Summary & Replay:** Shows the final score out of the total number of questions and lets the user restart cleanly via a **Play Again** button.
- **Custom Styling:** Uses the Google `Poppins` font and responsive card styling.

Tech Stack

- **HTML5** — Page structure and semantic containers
- **CSS3** — Layout, button states, visual feedback classes (`.correct`, `.incorrect`), and progress bar styling
- **JavaScript (ES6+)** — State management, DOM manipulation, and event handling

Project Structure

```text
quiz-app/
├── index.html
├── style.css
└── script.js
