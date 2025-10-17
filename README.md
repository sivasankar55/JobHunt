MERN Job Board Platform: Find Your Dream Code

Quick Look at What It Does

See the Latest Jobs: The homepage loads up a list of job cards showing the title, company, location, and category.
Search Bar: Right at the top, you can search the existing list of jobs by title or company name (client-side searching).
Filter by Category: Click a button (Design, Development, Marketing) to instantly filter the list.
Post a Job : The "Post a Job" button brings up a modal form. Fill it out, hit submit, and it sends the data straight to the Express backend and saves it to MongoDB.

The Tech Stack

Frontend

React: Functional components all the way, using useState, useEffect, and useMemo for state and logic.
Axios: Making those HTTP calls to the backend .
Tailwind CSS: For super-fast, utility-first styling and managing responsiveness.

Backend

Node.js & Express: The API layer—it handles the requests and serves up the data.
MongoDB (via Mongoose): Where all the job postings live.
CORS & dotenv: Essential for allowing the frontend and backend to talk nicely and keeping sensitive info out of the main code.


Run Locally

You'll need a couple of things ready before you start:

Node.js (v14+) and npm/yarn installed.

MongoDB: Either a local instance running or a connection URI from Atlas.

Step 1: Clone the Repo

First, grab the code:
code
Bash
git clone [repository-link]
cd job-board-mern
Step 2: Fire Up the Backend (API)
The backend is where the data lives and the API routes are defined.
Jump into the backend folder:
code
Bash
cd backend
Install all the Node dependencies:
code
Bash
npm install
 Create a file named .env in this backend folder. This is where your secrets go.
code
Code
# .env file in backend/
MONGO_URI='mongodb://localhost:27017/jobboardDB' 
Start the API server:
code
Bash
npm start # or node server.js

# You should see: "Server running on http://localhost:5000" and "MongoDB connected successfully."
Step 3: Launch the Frontend (React App)
Head back to the root and into the frontend folder:
code
Bash
cd ..
cd frontend
Install the React dependencies:
code
Bash
npm install
Start the development server:
code
Bash
npm run dev # or npm start

# The app should open automatically, usually at http://localhost:5173

API Routes

GET	/api/jobs	Gets all jobs, sorted by most recent first.
GET	/api/jobs?category=Design	Gets jobs filtered by the specified category.
POST	/api/jobs	Sends new job data to the database. (Requires a job object in the request body)
