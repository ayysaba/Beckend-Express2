require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('./models/User');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const createCrudRouter = require('./routes/crudRouter');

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

// 3 რესურსის crud როუტები (mongodb)
app.use('/api/users', createCrudRouter(User, 'User'));
app.use('/api/projects', createCrudRouter(Project, 'Project'));
app.use('/api/skills', createCrudRouter(Skill, 'Skill'));

// სერვერის გაშვება
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
