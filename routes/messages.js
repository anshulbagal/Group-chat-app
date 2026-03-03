import express from 'express';
import fs from 'fs/promises';

const router = express.Router();

// GET all messages
router.get('/', async (req, res) => {
  try {
    const data = await fs.readFile('./data/messages.json');
    const messages = JSON.parse(data);
    res.json(messages);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});



// POST - add a new message
router.post('/', async (req, res) => {
  try {
    const data = await fs.readFile('./data/messages.json');
    const messages = JSON.parse(data);

    const newMessage = {
      id: messages.length + 1,
      text: req.body.text,
      sentBy: req.body.sentBy,
      room: req.body.room
    };

    messages.push(newMessage);
    await fs.writeFile('./data/messages.json', JSON.stringify(messages));
    res.json(newMessage);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
// PUT - edit a message
router.put('/:id', async (req, res) => {
  try {
    const data = await fs.readFile('./data/messages.json');
    const messages = JSON.parse(data);

    const id = parseInt(req.params.id);
    const message = messages.find(msg => msg.id === id);

    if (!message) return res.status(404).json({ error: 'Message not found' });

    message.text = req.body.text;

    await fs.writeFile('./data/messages.json', JSON.stringify(messages));
    res.json(message);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE - delete a message
router.delete('/:id', async (req, res) => {
  try {
    const data = await fs.readFile('./data/messages.json');
    const messages = JSON.parse(data);

    const id = parseInt(req.params.id);
    const updatedMessages = messages.filter(msg => msg.id !== id);

    await fs.writeFile('./data/messages.json', JSON.stringify(updatedMessages));
    res.json({ success: true, message: 'Message deleted!' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
export default router;