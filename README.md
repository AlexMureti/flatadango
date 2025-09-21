# Flatadango Movie Theater

A web application for the Flatiron Movie Theater that allows users to browse movies, view details, and purchase tickets.

## Author
[Alex Mureti]

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- JSON Server

## Description
Flatadango is a movie theater ticket booking application that demonstrates proficiency in the three pillars of JavaScript:
- Handling Events - Responding to user interactions like button clicks and selections
- Manipulating the DOM - Dynamically creating and updating HTML elements
- Communicating with the Server - Making HTTP requests to fetch, update, and delete data

## Features
- Browse all available movies in the sidebar menu
- View detailed information about each movie including poster, runtime, showtime, and available tickets
- Purchase tickets for movies with real-time updates to available ticket counts
- Delete movies from the database
- Visual indicators for sold-out movies
- Responsive design that works on different screen sizes

## Setup Instructions

### Prerequisites
- Node.js installed on your machine
- A code editor (VS Code recommended)

### Installation
1. Clone this repository to your local machine
2. Navigate to the project directory
3. Install JSON Server globally (if not already installed):
   ```bash
   npm install -g json-server
4. start the json server:
    json-server --watch db.json
This will start the server at http://localhost:3000

## Running the Application
1.Open the index.html file in your web browser
2.The application will load with the first movie's details displayed
3.Interact with the application using the sidebar menu and buttons

## Project Structure
flatadango/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── app.js          # JavaScript application logic
├── db.json         # Database file with movie data
└── README.md       # This file

## API Endpoints Used
GET /films – Retrieve all movies
GET /films/:id – Retrieve a specific movie
PATCH /films/:id – Update movie details (ticket sales)
DELETE /films/:id – Delete a movie
POST /tickets – Record a ticket purchase

## Functionality Breakdown
## Core Features

Initial Movie Display – The first movie's details are displayed when the page loads

Movie Menu – All movies are listed in the sidebar with delete buttons

Ticket Purchasing – Users can buy tickets with real-time updates to available tickets

Movie Deletion – Movies can be removed from the database with confirmation

Sold-Out Indicators – Movies with no available tickets are visually marked

## Bonus Features

Click on any movie in the sidebar to view its details

Future Enhancements

User authentication system

Payment processing integration

Movie search and filtering

Seat selection interface

User reviews and ratings

## Acknowledgments

This project was created as part of the Flatiron School curriculum to demonstrate proficiency in JavaScript fundamentals and web development concepts.

## License

This project is licensed under the MIT License.