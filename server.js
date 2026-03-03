import express from 'express';
import cors from 'cors';
import messagesRouter from './routes/messages.js';
import usersRouter from './routes/users.js';
import roomRouter from './routes/rooms.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('frontend_vanilla'));

app.use('/messages', messagesRouter);
app.use('/users',usersRouter);
app.use('/rooms',roomRouter);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});