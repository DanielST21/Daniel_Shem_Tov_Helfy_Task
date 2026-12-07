\## Task Manager



A small task manager built with React and Express. Tasks are displayed in an infinite carousel, with options to add, edit, delete, change completion status and filter by status.



\## Run locally



You need Node.js and npm installed.



Start the backend:



cd backend

npm install

node server.js





start frontend:



cd frontend

npm install

npm run dev -- --port 3000 --strictPort



frontend runs on http://localhost:3000.

backend runs on http://localhost:4000.





\## Task Management:

For adding or editing a task, send a JSON body:



json

{

&#x20; "title": "Buy groceries",

&#x20; "description": "Milk and bread",

&#x20; "priority": "low"

}





The available priorities are low, medium and high.



\## Known issues



1. Changing from pending to complete is not refreshing the data shown.





Time Spent:



* Backend: 97 Minutes
* Frontend: 65 Minutes
* Styling: 25 Minutes
* Testing and Fixes: 35 Minutes
* GitHub and README file: 15 Minutes.

