const loadRooms = async () => {
  const response = await fetch('http://localhost:3000/rooms');
  const rooms = await response.json();

  const roomsList = document.getElementById('rooms-list');

  rooms.forEach(room => {
    const div = document.createElement('div');
    div.textContent = room.name;
    div.onclick = () => loadMessages(room.name);
    roomsList.appendChild(div);
  });
};

let currentRoom = '';

const loadMessages = async (roomName) => {
  currentRoom = roomName;
  
  document.getElementById('current-room').textContent = roomName;

  const response = await fetch('http://localhost:3000/messages');
  const messages = await response.json();

  const roomMessages = messages.filter(msg => msg.room === roomName);

  const messagesList = document.getElementById('messages-list');
  messagesList.innerHTML = '';

  roomMessages.forEach(msg => {
    const div = document.createElement('div');
    div.textContent = `${msg.sentBy}: ${msg.text}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = async () => {
      await fetch(`http://localhost:3000/messages/${msg.id}`, {
        method: 'DELETE'
      });
      loadMessages(currentRoom);
    };

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = async () => {
      const newText = prompt('Edit your message:');
      if (!newText) return;

      await fetch(`http://localhost:3000/messages/${msg.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newText })
      });
      loadMessages(currentRoom);
    };

    div.appendChild(editBtn);
    div.appendChild(deleteBtn);
    messagesList.appendChild(div);
  });
}; // ← this was missing

document.getElementById('send-btn').onclick = async () => {
  const username = document.getElementById('username-input').value;
  const text = document.getElementById('message-input').value;

  if (!username || !text) return alert('Please enter name and message!');

  await fetch('http://localhost:3000/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, sentBy: username, room: currentRoom })
  });

  document.getElementById('message-input').value = '';
  loadMessages(currentRoom);
};

loadRooms();