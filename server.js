const express = require('express');
const app = express();
const port = 3001;

// Body Parser - აუცილებელია POST და PUT/PATCH მოთხოვნებისთვის JSON-ის წასაკითხად
app.use(express.json());

// ლოგერი
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
});

// საწყისი მონაცემები
let user = {
  name: 'Saba',
  age: 20,
  role: 'Student Developer'
};

let projects = [
  { id: 1, name: 'Portfolio Website', status: 'completed' },
  { id: 2, name: 'Todo App', status: 'in_progress' }
];

let skills = [
  { id: 1, name: 'HTML' },
  { id: 2, name: 'CSS' },
  { id: 3, name: 'JavaScript' },
  { id: 4, name: 'React' },
  { id: 5, name: 'Node.js' }
];

// მთავარი გვერდი
app.get('/', (req, res) => {
  res.send('გამარჯობა სამყარო, hello hello');
});

// ==========================================
// 1. USER CRUD ოპერაციები
// ==========================================

// GET: მომხმარებლის წაკითხვა
app.get('/user', (req, res) => {
  res.json(user);
});

// POST: მომხმარებლის შექმნა / დამატება
app.post('/user', (req, res) => {
  const newUser = req.body;
  user = newUser;
  res.status(201).json({ message: 'User created successfully', data: user });
});

// PUT / PATCH: მომხმარებლის რედაქტირება
app.put('/user', (req, res) => {
  user = { ...user, ...req.body };
  res.json({ message: 'User updated successfully', data: user });
});

// DELETE: მომხმარებლის წაშლა
app.delete('/user', (req, res) => {
  user = {};
  res.json({ message: 'User deleted successfully' });
});


// ==========================================
// 2. PROJECTS CRUD ოპერაციები
// ==========================================

// GET: ყველა პროექტის წაკითხვა
app.get('/projects', (req, res) => {
  res.json(projects);
});

// POST: ახალი პროექტის დამატება
app.post('/projects', (req, res) => {
  const newProject = {
    id: projects.length > 0 ? projects[projects.length - 1].id + 1 : 1,
    name: req.body.name || 'New Project',
    status: req.body.status || 'in_progress'
  };
  projects.push(newProject);
  res.status(201).json({ message: 'Project added successfully', data: newProject });
});

// PUT / PATCH: კონკრეტული პროექტის რედაქტირება id-ით
app.put('/projects/:id', (req, res) => {
  const projectId = parseInt(req.params.id);
  const projectIndex = projects.findIndex(p => p.id === projectId);

  if (projectIndex === -1) {
    return res.status(404).json({ error: 'Project not found' });
  }

  projects[projectIndex] = { ...projects[projectIndex], ...req.body };
  res.json({ message: 'Project updated successfully', data: projects[projectIndex] });
});

// DELETE: კონკრეტული პროექტის წაშლა id-ით
app.delete('/projects/:id', (req, res) => {
  const projectId = parseInt(req.params.id);
  const projectIndex = projects.findIndex(p => p.id === projectId);

  if (projectIndex === -1) {
    return res.status(404).json({ error: 'Project not found' });
  }

  const deletedProject = projects.splice(projectIndex, 1);
  res.json({ message: 'Project deleted successfully', data: deletedProject[0] });
});


// ==========================================
// 3. SKILLS CRUD ოპერაციები
// ==========================================

// GET: ყველა უნარის წაკითხვა
app.get('/skills', (req, res) => {
  res.json(skills);
});

// POST: ახალი უნარის დამატება
app.post('/skills', (req, res) => {
  const newSkill = {
    id: skills.length > 0 ? skills[skills.length - 1].id + 1 : 1,
    name: req.body.name || 'New Skill'
  };
  skills.push(newSkill);
  res.status(201).json({ message: 'Skill added successfully', data: newSkill });
});

// PUT: კონკრეტული უნარის რედაქტირება id-ით
app.put('/skills/:id', (req, res) => {
  const skillId = parseInt(req.params.id);
  const skillIndex = skills.findIndex(s => s.id === skillId);

  if (skillIndex === -1) {
    return res.status(404).json({ error: 'Skill not found' });
  }

  skills[skillIndex] = { ...skills[skillIndex], ...req.body };
  res.json({ message: 'Skill updated successfully', data: skills[skillIndex] });
});

// DELETE: კონკრეტული უნარის წაშლა id-ით
app.delete('/skills/:id', (req, res) => {
  const skillId = parseInt(req.params.id);
  const skillIndex = skills.findIndex(s => s.id === skillId);

  if (skillIndex === -1) {
    return res.status(404).json({ error: 'Skill not found' });
  }

  const deletedSkill = skills.splice(skillIndex, 1);
  res.json({ message: 'Skill deleted successfully', data: deletedSkill[0] });
});


// სერვერის გაშვება
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
