# Todo frontend

Needs Node.js (a current LTS release).

1. Start the backend from the `todo` folder (MySQL and Redis must be running):
   `./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`)
2. In this `frontend` folder:
   `npm install`
   `npm run dev`
3. Open http://localhost:5173

## Expected API

| Method | Path              |
|--------|-------------------|
| GET    | /api/todos        |
| POST   | /api/todos        |
| PUT    | /api/todos/{id}   |
| DELETE | /api/todos/{id}   |

Todo: `{ id, title, description, completed }`. Edit `src/api.js` if yours differs.
