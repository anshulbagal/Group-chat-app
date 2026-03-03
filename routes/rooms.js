import express from 'express';
import fs from 'fs/promises';

const router = express.Router();

// GET 
router.get('/', async (req, res) => {
  try {
    const data = await fs.readFile('./data/rooms.json');
    const rooms = JSON.parse(data);
    res.json(rooms);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST - add a new room
router.post('/', async (req, res) => {
  try {
    const data = await fs.readFile('./data/rooms.json');
    const rooms = JSON.parse(data);

    const newRooms = {
      id: rooms.length + 1,
      name : req.body.name
    };

    rooms.push(newRooms);
    await fs.writeFile('./data/rooms.json', JSON.stringify(rooms));
    res.json(newRooms);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
// PUT - edit a room
router.put('/:id', async (req, res) => {
  try {
    const data = await fs.readFile('./data/rooms.json');
    const rooms = JSON.parse(data);

    const id = parseInt(req.params.id);
    const room = rooms.find(room => room.id === id);

    if (!room) return res.status(404).json({ error: 'Room not found' });

    room.name = req.body.name;

    await fs.writeFile('./data/rooms.json', JSON.stringify(rooms));
    res.json(rooms);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE - delete a message
router.delete('/:id', async (req, res) => {
  try {
    const data = await fs.readFile('./data/rooms.json');
    const rooms = JSON.parse(data);

    const id = parseInt(req.params.id);
    const updatedRooms = rooms.filter(room => room.id !== id);

    await fs.writeFile('./data/rooms.json', JSON.stringify(updatedRooms));
    res.json({ success: true, message: 'User deleted!' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
export default router;