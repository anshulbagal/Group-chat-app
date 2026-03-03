import { useState, useEffect } from 'react';
import RoomList from './RoomList.jsx';
import MessageList from './MessageList.jsx';
import MessageForm from './MessageForm.jsx';

function App() {
  const [rooms, setRooms] = useState([]);
  const [messages, setMessages] = useState([]);
  const [currentRoom, setCurrentRoom] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/rooms')
      .then(res => res.json())
      .then(data => setRooms(data));
  }, []);

  const handleRoomClick = (roomName) => {
    setCurrentRoom(roomName);
    fetch('http://localhost:3000/messages')
      .then(res => res.json())
      .then(data => {
        const roomMessages = data.filter(msg => msg.room === roomName);
        setMessages(roomMessages);
      });
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:3000/messages/${id}`, {
      method: 'DELETE'
    });
    handleRoomClick(currentRoom);
  };

  const handleEdit = async (msg) => {
    const newText = prompt('Edit your message:');
    if (!newText) return;
    await fetch(`http://localhost:3000/messages/${msg.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newText })
    });
    handleRoomClick(currentRoom);
  };
  const handleAddRoom = async () => {
  const roomName = prompt('Enter room name:');
  if (!roomName) return;

  await fetch('http://localhost:3000/rooms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: roomName })
  });

  // reload rooms
  fetch('http://localhost:3000/rooms')
    .then(res => res.json())
    .then(data => setRooms(data));
};

  return (
    <div className="app">
      <div className="server-rail">
        <div className="server-icon active">C</div>
        <div className="server-divider" />
        <div className="server-icon" style={{ background: '#23a55a', fontSize: 22 }} onClick={handleAddRoom}>+</div>
      </div>
      <RoomList rooms={rooms} currentRoom={currentRoom} onRoomClick={handleRoomClick} onAddRoom={handleAddRoom} />
      <div className="main">
        <MessageList messages={messages} currentRoom={currentRoom} onDelete={handleDelete} onEdit={handleEdit} />
        <MessageForm currentRoom={currentRoom} onMessageSent={() => handleRoomClick(currentRoom)} />
      </div>
    </div>
  );
}

export default App;
