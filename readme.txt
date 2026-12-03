# Monster Energy Drink Portal — Multi-Page Web Application

A responsive, multi-page front-end web application built with **HTML5, CSS3, and Vanilla JavaScript**, integrated with a simulated RESTful backend using **JSON Server** (mirroring Oracle REST Data Services / ORDS architecture) with automatic `localStorage` fallback.

## Folder Structure
```text
monster-energy-project/
├── db.json         # Mock REST API database
├── index.html      # Page 1: Hero banner, drink catalog, filters & shopping cart
├── admin.html      # Page 2: Inventory manager (Add & Delete drink records)
├── style.css       # Responsive dark-neon theme stylesheet
├── app.js          # Shared API logic, DOM rendering & cart state
└── README.md       # Project documentation
```

## Getting Started

### 1. Start the Mock Backend (JSON Server)
Open a terminal inside the project directory and run:
```bash
npx json-server --watch db.json --port 3000
```
API Endpoint: `http://localhost:3000/drinks`

### 2. Launch the Front-End
1. Open the project folder in **VS Code**.
2. Right-click `index.html` and select **Open with Live Server**.
3. Verify the status indicator displays **`● Live JSON Server API`** (falls back to **`● Local Storage Mode`** if JSON Server is not running).

## API Endpoints Reference

| HTTP Method | Endpoint | Description | Page Used |
| :--- | :--- | :--- | :--- |
| `GET` | `/drinks` | Fetches all energy drink records | `index.html`, `admin.html` |
| `POST` | `/drinks` | Creates a new drink flavor in `db.json` | `admin.html` |
| `DELETE` | `/drinks/:id` | Removes a drink record by ID | `admin.html` |
