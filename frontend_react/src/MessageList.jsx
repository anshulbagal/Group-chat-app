import { getColor } from './RoomList.jsx';

function getInitials(name) {
  return name ? name.slice(0, 2).toUpperCase() : '??';
}

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function MessageList({ messages, currentRoom, onDelete, onEdit }) {
  return (
    <>
      <div className="channel-header">
        {currentRoom ? (
          <>
            <span className="channel-header-hash">#</span>
            <span className="channel-header-name">{currentRoom.toLowerCase()}</span>
            <div className="channel-header-divider" />
            <span className="channel-header-topic">Welcome to #{currentRoom.toLowerCase()}!</span>
          </>
        ) : (
          <span className="channel-header-placeholder">Select a channel to start chatting</span>
        )}
        <div className="header-actions">
          <button className="header-btn">🔍</button>
          <button className="header-btn">📌</button>
          <button className="header-btn">👥</button>
        </div>
      </div>

      <div className="messages-area">
        {!currentRoom ? (
          <div className="empty-state">
            <div className="empty-icon-wrap">💬</div>
            <div className="empty-title">Welcome to ChatApp!</div>
            <div className="empty-sub">Select a channel from the sidebar to start chatting with your team.</div>
          </div>
        ) : messages.length === 0 ? (
          <>
            <div className="channel-welcome">
              <div className="welcome-icon">#</div>
              <div className="welcome-title">Welcome to #{currentRoom.toLowerCase()}!</div>
              <div className="welcome-sub">This is the start of the #{currentRoom.toLowerCase()} channel. Send a message to get the conversation going!</div>
            </div>
          </>
        ) : (
          <>
            <div className="date-divider">
              <span>Today</span>
            </div>
            {messages.map(msg => (
              <div key={msg.id} className="message-group">
                <div className="message-with-avatar">
                  <div className="message-avatar" style={{ background: getColor(msg.sentBy) }}>
                    {getInitials(msg.sentBy)}
                  </div>
                  <div className="message-content">
                    <div className="message-meta">
                      <span className="message-sender">{msg.sentBy}</span>
                      <span className="message-time">Today at {getTime()}</span>
                    </div>
                    <div className="message-text">{msg.text}</div>
                  </div>
                </div>
                <div className="message-actions">
                  <button className="action-btn" onClick={() => onEdit(msg)} title="Edit">✏️</button>
                  <button className="action-btn delete" onClick={() => onDelete(msg.id)} title="Delete">🗑️</button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </>
  );
}

export default MessageList;
