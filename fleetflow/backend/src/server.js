import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

import vehiclesRouter from './routes/vehicles.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.get('/health', (req,res)=>{
  res.json({ status: 'ok' });
});

app.use('/api/vehicles', vehiclesRouter);

app.use(errorHandler);

app.listen(process.env.PORT || 4000,()=>{
  console.log('Server running on port 4000');
});