import { useState } from 'react';

function MessageForm({ currentRoom, onMessageSent }) {
  const [username, setUsername] = useState('');
  const [text, setText] = useState('');

  const handleSend = async () => {
    if (!currentRoom) return alert('Please select a channel first!');
    if (!username || !text) return alert('Please enter your name and message!');

    await fetch('http://localhost:3000/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, sentBy: username, room: currentRoom })
    });

    setText('');
    onMessageSent();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!currentRoom) {
    return (
      <div className="message-form">
        <div className="no-room-hint">Select a channel to start messaging</div>
      </div>
    );
  }

  return (
    <div className="message-form">
      <div className="input-wrap">
        <div className="input-top">
          <button className="input-attach">+</button>
          <input
            className="name-input"
            type="text"
            placeholder="Your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="message-input"
            type="text"
            placeholder={`Message #${currentRoom.toLowerCase()}`}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="input-actions">
            <button className="input-action-btn">😊</button>
            <button className="send-btn" onClick={handleSend}>➤</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MessageForm;