require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('./models/User');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const createCrudRouter = require('./routes/crudRouter');
const authRouter = require('./routes/authRouter');
const aiRouter = require('./routes/aiRouter');
const { authenticateToken } = require('./middleware/authMiddleware');

const app = express();
const port = process.env.PORT || 3001;

// mongodb-სთან დაკავშირება mongoose-ის საშუალებით
const mongoURI = process.env.MONGO_URI;

if (mongoURI && !mongoURI.includes('your_mongodb_connection_string_here')) {
  mongoose.connect(mongoURI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch((err) => console.error('MongoDB connection error:', err));
} else {
  console.log('MongoDB URI არ არის მითითებული ან საჭიროებს განახლებას .env ფაილში');
}

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
});

// მთავარი გვერდი
app.get('/', (req, res) => {
  res.send('გამარჯობა სამყარო, hello hello');
});

// ავტორიზაციისა და რეგისტრაციის როუტები
app.use('/api/auth', authRouter);

// Gemini AI როუტი (დაცულია JWT ტოკენით)
app.use('/api/ai', authenticateToken, aiRouter);

// 3 რესურსის crud როუტები (mongodb) - დაცულია JWT ტოკენით
app.use('/api/users', authenticateToken, createCrudRouter(User, 'User'));
app.use('/api/projects', authenticateToken, createCrudRouter(Project, 'Project'));
app.use('/api/skills', authenticateToken, createCrudRouter(Skill, 'Skill'));

// სერვერის გაშვება
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
