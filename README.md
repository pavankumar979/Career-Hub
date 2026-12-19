# Career Hub – MERN Stack Job Portal

## Project Description
Career Hub is a MERN stack job portal that connects students with job opportunities. Students can create accounts, manage their profiles, upload resumes, search and save jobs, and track applications. Administrators can manage users, jobs, and application statuses.

## Features

### Student
- Register and log in securely.
- Manage profile information.
- Upload and manage resumes.
- Browse available jobs.
- Save jobs for later.
- Apply for jobs.
- Track application status.

### Admin
- Access the admin dashboard.
- Manage student accounts.
- Manage job listings.
- View applications.
- Update application statuses.

## Technologies Used
- **Frontend:** React.js, JavaScript, HTML, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **Tools:** Git, GitHub, VS Code

## Project Architecture

The application follows a client-server architecture.

1. React frontend handles the user interface.
2. Express.js provides REST API endpoints.
3. Node.js handles backend application logic.
4. MongoDB stores users, jobs, profiles, and applications.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/pavankumar979/Career-Hub.git
cd Career-Hub
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_new_secret
FRONTEND_URL=http://localhost:5173
```

### 3. Start the backend

```bash
npm start
```

If your backend uses a different start script, use the script listed in `backend/package.json`.

### 4. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

`http://localhost:5173`

## API Routes

| Module | Endpoint |
|---|---|
| Authentication | `/api/auth` |
| Profile | `/api/profile` |
| Resume | `/api/resume` |
| Jobs | `/api/jobs` |
| Applications | `/api/applications` |
| Saved Jobs | `/api/saved-jobs` |
| Admin | `/api/admin` |

## Security Improvements
- Password hashing using bcryptjs.
- Input validation for registration and login.
- Email normalization.
- Duplicate account handling.
- JWT-based authentication.
- Authentication rate limiting.
- Helmet security headers.
- Centralized error handling.

## Testing
The following authentication workflows were manually tested using API requests:

- Registration with invalid input.
- Successful user registration.
- Duplicate email registration.
- Successful login.
- Login with an incorrect password.
- Authentication rate limiting.
- Security response headers.

Further end-to-end testing of all student and admin workflows remains to be completed.

## AI-Assisted Development – Code0

Code0 was used during development for the following activities:

1. **Project analysis:** Reviewed the existing project structure and application modules.
2. **Authentication review:** Examined registration and login implementation to identify validation and security gaps.
3. **Security planning:** Helped organize improvements to authentication, validation, and backend security.

The suggested changes were reviewed against the source code. Authentication and security changes were implemented and manually tested.

## Known Limitations
- Complete end-to-end testing of all workflows is pending.
- Automated test coverage can be improved.
- Production deployment configuration is not included.

## GitHub Repository

https://github.com/pavankumar979/Career-Hub
