# App Name

A brief description of the mobile application and its purpose.  
(Example: This app allows users to manage tasks and sync data with a backend web service.)

---

## What is this app about?

This mobile application is developed as part of a team project.  
It connects to a backend **web service (API)** to retrieve and store data, ensuring that information persists across sessions and devices.

---

## Notable features of the app

- User-friendly mobile interface
- Integration with a backend web service
- Data stored and retrieved via RESTful API calls
- Error handling and input validation

---

## Backend Web Service

This app communicates with a backend web service using HTTP requests.  
The table below documents the available API routes used by the mobile application.

Web Service Primary URL: https://c346-ca2-web.onrender.com

Web Service Repository URL : https://github.com/AY2025-S2-C346/c346-003-ca2mobileapp-c346-003_team2_mobileapp.git
### API Routes Documentation

| Route                | HTTP Method | Description                            | Request Body / Parameters                            |
|----------------------|-------------|----------------------------------------|------------------------------------------------------|
| `/allactivities`     | GET         | Retrieves all activities               | None                                                 |
| `/addactivity`       | POST        | Adds an activity                       | JSON (activity_name, key_pillar, points)             |
| `/updateactivity/:id` | PUT         | Updates an existing activity           | URL param + JSON (activity_name, key_pillar, points) |
| `/deleteactivity/:id` | DELETE      | Deletes an activity                    | URL param                                            |
| `/allpoints`      | GET         | Retrieves total points from activities | None                                                 |

---

## Screenshots of the mobile app

The screenshots below showcase the key screens of the mobile application.

![Login Screen](./docs/placeholder.jpg)  
*Login Screen*

![Home Screen](./docs/placeholder.jpg)  
*Home Screen*

![Add Item Screen](./docs/placeholder.jpg)  
*Add Item Screen*

---

## Video walkthrough of the app

A short video demonstrating the features and flow of the application:  
https://www.youtube.com/watch?v=somevideoplaceholder

---

## Team Contributions

As this is a team project, each member’s role and contributions are documented below.

| Name      | Role               | Responsibilities |
|-----------|--------------------|------------------|
| Student A | Frontend Developer | UI design, layout, screen navigation |
| Student B | Backend Developer  | API routes, database integration |
| Student C | Project Manager    | Planning, coordination, documentation |
| Ka Seng   | Backend Developer  | API routes, database integration |

---
