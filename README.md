# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Backend (Habit Tracker API)

This repo also includes a simple Node/Express/MongoDB backend for personal habit tracking.

- **Entry point**: `backend/server.js`
- **Tech**: Node.js, Express.js, MongoDB (Mongoose), REST API only
- **Data models**:
  - `Habit` – `{ name: string, createdAt: date }`
  - `HabitProgress` – `{ habitId: ObjectId, dayIndex: number (0–27), completed: boolean }`

### Backend API Endpoints

- **Habits**
  - `GET /api/habits` – return all habits
  - `POST /api/habits` – create habit, body: `{ name }`
  - `PUT /api/habits/:id` – update habit name, body: `{ name }`
  - `DELETE /api/habits/:id` – delete habit and its progress

- **Progress**
  - `GET /api/progress` – return all habit progress records
  - `POST /api/progress` – save or update progress, body: `{ habitId, dayIndex, completed }`

Each habit can have only one progress record per `dayIndex` (0–27). POSTing to `/api/progress` overwrites any existing record for the same `habitId` + `dayIndex`.

### Running the backend

1. Install dependencies (from project root):

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root (same level as `package.json`) with:

   ```bash
   MONGO_URI=mongodb://localhost:27017/habit_tracker
   PORT=5000
   ```

3. Start the backend:

   ```bash
   npm run server
   ```

The backend is independent of the frontend; you can run it alone or alongside `npm start` for the React app.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
