const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const noteRoutes = require('./routes/noteRoutes');

dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.json({ message: 'QuickNotes API is running' });
});

app.use('/api/notes', noteRoutes);

const PORT = process.env.PORT || 5000;
const mode = process.env.NODE_ENV === 'production' ? 'production' : 'development';

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${mode} mode`);
});
