# EcoTrack: Personal Carbon Footprint Tracker

## 1. Project Title

**EcoTrack: Personal Carbon Footprint Tracker for SDG 13 Climate Action**

## 2. Introduction

EcoTrack is a full-stack web application designed to help users understand and reduce their personal carbon footprint. The application allows users to record daily activities such as transport, energy use, food choices, and shopping habits. Based on these entries, EcoTrack calculates estimated carbon dioxide emissions and displays useful insights through a clean dashboard.

The project is connected to **Sustainable Development Goal 13: Climate Action**, which focuses on taking urgent action to combat climate change and its impacts.

## 3. Problem Statement

Many people are aware of climate change but do not know how their daily choices contribute to carbon emissions. Activities like using private vehicles, consuming electricity, buying new products, and certain food habits can increase an individual's carbon footprint.

The problem is that most people do not have a simple and understandable way to track these emissions. Without awareness, it becomes difficult to change habits or set personal sustainability goals.

EcoTrack solves this problem by providing a simple platform where users can:

- Track carbon-producing activities.
- View total estimated CO2 emissions.
- Understand which category contributes the most.
- Set weekly emission goals.
- Upload proof of sustainable actions.
- Receive practical tips to reduce their footprint.

## 4. Objectives

The main objectives of EcoTrack are:

- To create awareness about personal carbon emissions.
- To help users monitor daily activities that affect the environment.
- To calculate estimated CO2 emissions using fixed emission factors.
- To provide an Eco Score that makes sustainability progress easy to understand.
- To encourage users to take low-carbon actions.
- To support SDG 13: Climate Action through a practical digital solution.

## 5. Sustainable Development Goal Relevance

EcoTrack supports **SDG 13: Climate Action**.

Climate change is one of the biggest global challenges. Reducing carbon emissions is an important part of controlling climate change. EcoTrack encourages individuals to become more aware of their actions and make better choices in areas such as transportation, food, energy, and shopping.

The application promotes responsible behavior by showing users how small daily decisions can have environmental impact.

## 6. Scope of the Project

EcoTrack is designed as a personal tracking system. It is suitable for students, households, and individuals who want to monitor and reduce their carbon footprint.

The current version includes:

- User login system.
- Dashboard with total carbon emissions.
- Activity logging.
- Category-wise carbon breakdown.
- Eco Score calculation.
- Weekly carbon goal setting.
- Activity history.
- Proof upload section for sustainable actions.
- Simple backend storage.

## 7. Key Features

### 7.1 User Login

Users can enter their name, email, and password to access the dashboard. The login system is simple and suitable for demonstration purposes.

### 7.2 Dashboard

The dashboard displays:

- Total CO2 emissions.
- Number of activities logged.
- Highest emission category.
- Eco Score.
- Category-wise emission breakdown.
- Sustainability tips.

### 7.3 Add Activity

Users can add activities from different categories:

- Transport
- Energy
- Food
- Shopping

Each activity includes category, type, quantity, date, and optional note.

### 7.4 Carbon Calculation

The backend calculates carbon emissions using fixed emission factors.

Example:

If a user travels 10 km by car:

```
10 x 0.21 = 2.1 kg CO2
```

### 7.5 Activity History

All activities are displayed in the history section. Users can view previous entries and delete activities if required.

### 7.6 Weekly Goal

Users can set a weekly CO2 goal. The app shows how much of the goal has already been used.

### 7.7 Upload Proof

Users can upload proof of sustainable actions, such as planting trees, using public transport, cycling, or using reusable products. Images can be displayed in the proof wall.

### 7.8 Eco Score

Eco Score is a score from 0 to 100. It gives users a quick understanding of their environmental performance. Lower carbon emissions result in a better Eco Score.

## 8. Tools and Technologies Used

### Frontend

- **React.js**: Used to build the user interface.
- **Vite**: Used for fast React project setup and development server.
- **HTML, CSS, JavaScript**: Used for structure, styling, and logic.

### Backend

- **Node.js**: JavaScript runtime used for the backend.
- **Express.js**: Used to create backend APIs.
- **CORS**: Used to allow frontend and backend communication.

### Storage

- **JSON file storage**: Used as a simple database for demo purposes.

### Development Tools

- **Visual Studio Code**: Used as the code editor.
- **PowerShell Terminal**: Used to run frontend and backend servers.
- **Browser**: Used to test and view the application.

## 9. System Architecture

EcoTrack follows a simple full-stack architecture:

```
User
  |
  v
React Frontend
  |
  v
Express Backend API
  |
  v
JSON File Storage
```

The React frontend sends requests to the backend. The Express backend processes the requests, calculates carbon emissions, and stores data in a JSON file.

## 10. Modules

### 10.1 Authentication Module

This module allows users to enter login credentials and access their personal dashboard.

### 10.2 Activity Module

This module allows users to add, view, and delete carbon-related activities.

### 10.3 Dashboard Module

This module displays total emissions, Eco Score, highest category, and category-wise progress.

### 10.4 Goal Module

This module allows users to set and update a weekly carbon goal.

### 10.5 Upload Module

This module allows users to upload proof of sustainable activities.

## 11. User Guide Manual

### Step 1: Start the Backend

Open a terminal in VS Code and run:

```powershell
cd C:\Users\User\Desktop\Projects\ecoTrack\ecotrack\server
npm.cmd run dev
```

The backend will run on:

```text
http://localhost:5000
```

### Step 2: Start the Frontend

Open another terminal in VS Code and run:

```powershell
cd C:\Users\User\Desktop\Projects\ecoTrack\ecotrack\client
npm.cmd run dev
```

The frontend will run on:

```text
http://localhost:5173
```

### Step 3: Login

Open the frontend URL in the browser. Enter:

- Full name
- Email
- Password

Click **Enter dashboard**.

### Step 4: View Dashboard

After login, the dashboard will show:

- Eco Score
- Total CO2 emissions
- Number of activities
- Highest emission category
- Smart reduction tips

### Step 5: Add Activity

Go to the **Add** page.

Select:

- Category
- Activity type
- Quantity
- Date
- Optional note

Click **Save activity**.

### Step 6: Check History

Go to the **History** page to view all saved activities. Activities can also be deleted from this page.

### Step 7: Set Weekly Goal

Go to the **Goals** page and enter a weekly CO2 goal in kilograms.

Click **Update goal**.

### Step 8: Upload Proof

Go to the **Uploads** page.

Enter:

- Proof title
- Description
- Optional image or file

Click **Save proof**.

## 12. Backend API Endpoints

### Login

```text
POST /login
```

Used to create or login a user.

### Get Activities

```text
GET /activities?email=user@example.com
```

Used to fetch activities for a user.

### Add Activity

```text
POST /activities
```

Used to add a new activity and calculate CO2 emissions.

### Delete Activity

```text
DELETE /activities/:id
```

Used to delete an activity.

### Get Goal

```text
GET /goal?email=user@example.com
```

Used to fetch the user's weekly goal.

### Update Goal

```text
POST /goal
```

Used to save or update the weekly carbon goal.

### Get Uploads

```text
GET /uploads?email=user@example.com
```

Used to fetch proof uploads.

### Add Upload

```text
POST /uploads
```

Used to add proof of sustainable action.

## 13. Advantages

- Simple and easy to use.
- Helps users understand personal environmental impact.
- Provides visual progress tracking.
- Encourages sustainable habits.
- Works as a full-stack application.
- Does not require complex database setup.
- Suitable for student project demonstration.

## 14. Limitations

- The login system is simple and not production-level secure.
- Carbon emission values are estimated using fixed factors.
- JSON file storage is used instead of a real database.
- It is designed for demonstration and educational purposes.

## 15. Future Enhancements

Possible future improvements include:

- Add MongoDB database.
- Add secure authentication using JWT.
- Add charts using Recharts.
- Add monthly reports.
- Add leaderboard between users.
- Add AI-based personalized carbon reduction suggestions.
- Add real file upload storage.
- Add admin dashboard.
- Add carbon offset suggestions.

## 16. Conclusion

EcoTrack is a practical and user-friendly carbon footprint tracking application. It helps users become aware of their daily carbon emissions and encourages them to make sustainable choices. By connecting personal habits with climate impact, the project supports SDG 13: Climate Action.

The project is simple enough to understand and demonstrate, while still showing important full-stack development concepts such as frontend design, backend APIs, data storage, user login, and dynamic dashboard updates.

