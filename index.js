import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import authRoutes from './routes/auth.js';
import kbRoutes from './routes/kb.js';
import ticketRoutes from './routes/tickets.js';
import agentRoutes from './routes/agent.js';
import auditRoutes from './routes/audit.js';

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(morgan('tiny'));
app.use(rateLimit({ windowMs: 60_000, max: 120 }));

app.get('/healthz', (_req,res) => res.json({ ok:true }));

app.use('/api/auth', authRoutes);
app.use('/api/kb', kbRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/agent', agentRoutes);
app.use('/api', auditRoutes);

const { MONGO_URI, PORT=8080 } = process.env;
mongoose.connect(MONGO_URI).then(()=>{
  app.listen(PORT, ()=> console.log('API listening on :' + PORT));
}).catch(err=>{
  console.error('Mongo connect error', err);
  process.exit(1);
});

export default app;
