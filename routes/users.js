import express from 'express';
import fs from 'fs/promises';

const router = express.Router();
// get
router.get('/', async (req, res) => {
  try {
    const data = await fs.readFile('./data/users.json');
    const users = JSON.parse(data);
    res.json(users);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// post 
router.post('/', async (req, res) => {
  try {
    const data = await fs.readFile('./data/users.json');
    const users = JSON.parse(data);

    const newUser = {
      id: users.length + 1,
      username: req.body.username,
      isOnline: req.body.isOnline,
      room: req.body.room
    };
    users.push(newUser);
    await fs.writeFile('./data/users.json', JSON.stringify(users));
    res.json(newUser);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});    

// put
router.put('/:id', async (req, res) => {
  try {
    const data = await fs.readFile('./data/users.json');
    const users = JSON.parse(data);

    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) return res.status(404).json({ error: 'User not found' });

    user.username = req.body.username;
    user.room = req.body.room;

    await fs.writeFile('./data/users.json', JSON.stringify(users));
    res.json(users);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
//delete
router.delete('/:id', async (req, res) => {
  try {
    const data = await fs.readFile('./data/users.json');
    const users = JSON.parse(data);

    const id = parseInt(req.params.id);
    const updatedUsers = users.filter(user => user.id !== id);

    await fs.writeFile('./data/users.json', JSON.stringify(updatedUsers));
    res.json({ success: true, message: 'User deleted!' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
export default router;