const COLORS = ['#5865f2','#e01e5a','#23a55a','#f0a232','#3ba55d','#eb459e','#faa61a','#3c45a5'];

function getColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

function RoomList({ rooms, currentRoom, onRoomClick,onAddRoom }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <span className="server-name">ChatApp</span>
        <span className="sidebar-chevron">⌄</span>
      </div>

      <div className="sidebar-body">
        <div className="channel-section">
          <div className="section-header">
            <span className="section-title">Text Channels</span>
            <span className="section-add" onClick={onAddRoom}>+</span>
          </div>
          {rooms.map(room => (
            <div
              key={room.id}
              className={`room-item ${currentRoom === room.name ? 'active' : ''}`}
              onClick={() => onRoomClick(room.name)}
            >
              <span className="room-hash">#</span>
              <span className="room-name">{room.name.toLowerCase()}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="user-panel">
        <div className="user-avatar">U</div>
        <div className="user-info">
          <div className="user-name">You</div>
          <div className="user-status">Online</div>
        </div>
        <div className="user-controls">
          <button className="control-btn">🎤</button>
          <button className="control-btn">⚙️</button>
        </div>
      </div>
    </div>
  );
}

export { getColor };
export default RoomList;
