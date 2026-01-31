# WasteWise

WasteWise allows users to connect to a backend web service to track their efforts towards making the Earth a better place, along with including "Milestones" to provide a sense of achievement for the user & progression, further incentivising their actions and encouraging them to keep making the world a better place.

---

## What is this app about?

This mobile application is developed as part of a team project.  
It connects to a backend **web service (API)** to retrieve and store data, ensuring that information persists across sessions and devices.
It tracks the user's activities and allocates points for them and stores the information in a database, totaling the user's accumulated points in a page where they can monitor their progress and growth as time goes on.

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

| Route | HTTP Method | Description | Request Body / Parameters |
|------|------------|-------------|---------------------------|
| `/addactivity/:id` | POST | Adds an item | JSON body                 |
| `/allactivities` | GET | Retrieves all items | None                      |
| `/allpoints` | GET | Retrieves all items | None                      |
| `/updateactivity/:id` | PUT | Updates an existing item | URL param + JSON body     |
| `/deleteactivity/:id` | DELETE | Deletes an item | URL param                 |

---

## Screenshots of the mobile app

The screenshots below showcase the key screens of the mobile application.

![Homepage](./screenshots/Homepage.jpeg)  
*Home Screen*

![Insights Screen](./screenshots/Insights%20Screen.jpeg)
*Insights Screen*

![Insights Screen (Cont.)](./screenshots/Insights%20Screen%20(Cont.).jpeg)
*Insights Screen (Cont.)*

![Add Activity Screen](./screenshots/Add%20New%20Activity.jpeg)  
*Add Activity Screen*

![Update Activity Screen](./screenshots/Update%20and%20Delete%20Activity.jpeg)  
*Update Activity Screen*

![Delete Activity Confirmation](./screenshots/Delete%20Activity.jpeg)  
*Delete Activity Confirmation*

![Search Filter Functionality](./screenshots/Search%20Filter%20Functionality.jpeg)
*Search Filter Functionality*

---

## Video walkthrough of the app

A short video demonstrating the features and flow of the application:  
![WasteWise App Demonstration](./screenshots/WasteWise%20App%20Demonstration.mp4)
*WasteWise App Demonstration*

---

## Team Contributions

As this is a team project, each member’s role and contributions are documented below.

| Name      | Role | Responsibilities |
|-----------|------|------------------|
| Paing Htet Zan | Frontend Developer | UI design, Home page and Insight Page, Functions integration |
| Ka Seng   | Backend Developer | API routes, database integration |
| Arshadha | Frontend Developer | Planning App structure, Design Ideation, Form creation for Add |
| Miguel | Project Manager | Error catching, coordination, documentation |

---
