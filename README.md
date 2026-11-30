

![Untitled](https://user-images.githubusercontent.com/44476743/182976781-1efc28b6-0906-4b16-973d-d5c4dbb94569.png)


Interactive Online System for Mathematical Learning (IOSMI)

An interactive web-based learning system designed to demonstrate and verify mathematical proofs using symbolic mathematical expressions.

Overview

The Interactive Online System for Mathematical Learning (IOSMI) provides an interactive environment for exploring mathematical induction.

The system allows users to enter mathematical expressions, submit proof steps for verification, and visualize mathematical expressions directly in the browser.

The initial implementation focuses on demonstrating the principle of mathematical induction through the following theorem:

[
\sum_{i=0}^{n} i = \frac{n(n+1)}{2}
]

Features

- Interactive Proof Input: Enter mathematical expressions using LaTeX syntax.
- Mathematical Rendering: Render mathematical expressions using MathJax.
- Proof Verification: Communicate with the backend to evaluate submitted proof steps.
- Step-by-Step Visualization: Display processed mathematical expressions in the browser.
- Error Handling: Display feedback when an expression or proof step cannot be verified.
- Backend Integration: Communicate with the IOSMI backend through asynchronous HTTP requests.

Technology Stack

Technology| Purpose
HTML5| Frontend structure
CSS3| User interface styling
JavaScript| Client-side functionality
MathJax 3| Mathematical expression rendering
Node.js| Backend runtime
Nearley| Grammar-based parsing
XMLHttpRequest| Frontend-backend communication

System Architecture

IOSMI uses a frontend-backend architecture.

Frontend

The frontend is responsible for:

- Displaying the mathematical theorem.
- Accepting user-provided mathematical expressions.
- Sending expressions to the backend.
- Receiving verification results.
- Rendering mathematical output using MathJax.

Backend

The backend processes incoming mathematical expressions, performs parsing and proof-related processing, and returns results to the frontend.

See the backend repository:

"IOSMI Backend" (https://github.com/fahad-ansar/IOSMI-Backend)

Project Structure

Interactive-Online-System-for-Mathematical-Learning/
│
├── index.html
├── main.css
├── main.js
├── package.json
├── package-lock.json
├── yarn.lock
├── README.md
└── node_modules/

Getting Started

Prerequisites

- Node.js and npm
- A modern web browser
- IOSMI Backend running locally

1. Clone the Repository

git clone https://github.com/fahad-ansar/Interactive-Online-System-for-Mathematical-Learning-.git

2. Navigate to the Project

cd Interactive-Online-System-for-Mathematical-Learning-

3. Install Dependencies

npm install

4. Start the Backend

Clone and configure the "IOSMI Backend" (https://github.com/fahad-ansar/IOSMI-Backend) separately.

The frontend currently sends requests to:

http://localhost:8001/

Ensure the backend is running on port 8001.

5. Launch the Frontend

Open "index.html" in a browser or serve the project using a local HTTP development server.

How It Works

1. The system displays a mathematical theorem.
2. The user enters a mathematical expression in the input field.
3. The JavaScript frontend sends the expression and theorem context to the backend.
4. The backend processes the submitted expression.
5. The frontend receives the JSON response.
6. MathJax converts the returned mathematical expression into a browser-rendered format.
7. The interface displays the result or an error message.

Example Mathematical Problem

Theorem:

[
\sum_{i=0}^{n}i=\frac{n(n+1)}{2}
]

The system demonstrates the mathematical induction process by working with the base case and the inductive step.

The user can submit mathematical expressions and receive feedback from the verification system.

Configuration

The backend address is currently configured in "main.js":

xmlhttp.open(
    "POST",
    "http://localhost:8001/",
    true
);

If the backend runs on another host or port, update this configuration accordingly.

Dependencies

The project uses the following npm packages:

- "nearley" – Grammar-based parsing support.
- "nodemon" – Development server monitoring.
- "gh-pages" – GitHub Pages deployment support.

MathJax is loaded through a CDN.

Development Status

This repository represents an initial implementation of IOSMI and is a work in progress.

The current implementation focuses on interactive mathematical induction and frontend-backend integration.

Related Repository

"IOSMI Backend – GitHub" (https://github.com/fahad-ansar/IOSMI-Backend)

License

MIT (as specified in the package configuration).
