export const TASK_STATUS = {
    ASSIGNED: "assigned",
    COMPLETED: "completed",
    OPEN: "open",
}

const isDev = process.env.NODE_ENV === 'development';

export const DB_BASE_URL = isDev 
  ? 'http://127.0.0.1:8000'
  : 'https://fairtasker-4f03c.firebaseio.com/';
