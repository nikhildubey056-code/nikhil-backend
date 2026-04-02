const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors({ origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'], allowedHeaders: ['Content-Type'] }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

app.use('/api/articles', require('./routes/articles'));
app.use('/api/profile',  require('./routes/profile'));

app.get('/', (req, res) => {
  res.json({ status: 'running', message: 'Nikhil Dubey API is live ✦' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('🚀 Server running on http://localhost:' + PORT));
