// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Users, Plus, LogIn, Vote, Trophy, MessageSquare, TrendingUp, Crown, Circle, Send, X, Check, Clock, ArrowLeft } from 'lucide-react';
import io from 'socket.io-client';

const API_URL = 'http://localhost:3000';

// Components
const RoomListPage = ({ onCreateRoom, onJoinRoom, currentUser }) => {
  const [rooms, setRooms] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await fetch(`${API_URL}/api/rooms`);
      const data = await response.json();
      setRooms(data.rooms || []);
    } catch (error) {
      console.error('Failed to fetch rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRooms = rooms.filter(room =>
    room.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = async () => {
    if (newRoomName.trim()) {
      try {
        const response = await fetch(`${API_URL}/api/rooms`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: newRoomName,
            hostId: currentUser.id,
            isPublic
          })
        });
        const data = await response.json();
        onCreateRoom(data.room);
        setShowCreateModal(false);
        setNewRoomName('');
      } catch (error) {
        console.error('Failed to create room:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
              <Users className="text-indigo-600" />
              Virtual Study Rooms
            </h1>
            <p className="text-gray-600 mt-2">Collaborate, learn, and grow together</p>
            <p className="text-sm text-gray-500 mt-1">Logged in as: {currentUser.name}</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition"
          >
            <Plus size={20} />
            Create Room
          </button>
        </div>

        <input
          type="text"
          placeholder="Search rooms..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="text-gray-600 mt-4">Loading rooms...</p>
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="text-center py-12">
            <Users size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No rooms found. Create one to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map(room => (
              <div key={room.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{room.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <Users size={16} />
                  <span>{room.members.length} / {room.settings.maxMembers} members</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <TrendingUp size={16} />
                  <span>{room.topics.length} topics</span>
                </div>
                <button
                  onClick={() => onJoinRoom(room.id)}
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-700 transition"
                >
                  <LogIn size={18} />
                  Join Room
                </button>
              </div>
            ))}
          </div>
        )}

        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Create New Room</h2>
                <button onClick={() => setShowCreateModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>
              <input
                type="text"
                placeholder="Room name..."
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <label className="flex items-center gap-2 mb-6 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  className="w-5 h-5"
                />
                <span className="text-gray-700">Public room</span>
              </label>
              <button
                onClick={handleCreate}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
              >
                Create Room
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const StudyRoomMain = ({ room, currentUser, socket, onLeave }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [showTopicInput, setShowTopicInput] = useState(false);
  const [localRoom, setLocalRoom] = useState(room);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    // Connection status
    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('room:join', { roomId: room.id, user: currentUser });
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    // Room updates
    socket.on('room:update', ({ room: updatedRoom }) => {
      setLocalRoom(updatedRoom);
    });

    socket.on('topic:updated', ({ topic }) => {
      setLocalRoom(prev => ({
        ...prev,
        topics: prev.topics.map(t => t.id === topic.id ? topic : t).sort((a, b) => b.votes - a.votes)
      }));
    });

    socket.on('progress:updated', ({ progress }) => {
      setLocalRoom(prev => ({ ...prev, progress }));
    });

    socket.on('chat:new', ({ message }) => {
      setMessages(prev => [...prev, message]);
    });

    socket.on('challenge:updated', ({ challenge }) => {
      setLocalRoom(prev => ({
        ...prev,
        challenges: [...prev.challenges.filter(c => c.id !== challenge.id), challenge]
      }));
    });

    socket.on('presence:update', ({ users }) => {
      setOnlineUsers(users);
    });

    socket.on('error', ({ message }) => {
      console.error('Socket error:', message);
      alert(message);
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('room:update');
      socket.off('topic:updated');
      socket.off('progress:updated');
      socket.off('chat:new');
      socket.off('challenge:updated');
      socket.off('presence:update');
      socket.off('error');
    };
  }, [socket, room.id, currentUser]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() && socket) {
      const message = {
        id: 'm' + Date.now(),
        userId: currentUser.id,
        text: newMessage,
        createdAt: new Date().toISOString()
      };
      socket.emit('chat:message', { roomId: localRoom.id, message });
      setNewMessage('');
    }
  };

  const handleVote = (topicId, vote) => {
    if (socket) {
      socket.emit('topic:vote', { roomId: localRoom.id, topicId, userId: currentUser.id, vote });
    }
  };

  const handleProgressUpdate = (percent) => {
    const topicId = localRoom.progress.topicId || localRoom.topics[0]?.id;
    if (topicId && socket) {
      socket.emit('progress:update', { roomId: localRoom.id, topicId, percent });
    }
  };

  const handleAddTopic = async () => {
    if (newTopic.trim()) {
      try {
        const response = await fetch(`${API_URL}/api/rooms/${localRoom.id}/topics`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: newTopic, createdBy: currentUser.id })
        });
        const data = await response.json();
        setLocalRoom(prev => ({ ...prev, topics: [...prev.topics, data.topic] }));
        setNewTopic('');
        setShowTopicInput(false);
      } catch (error) {
        console.error('Failed to add topic:', error);
      }
    }
  };

  const handleCreateChallenge = (opponentId) => {
    const topicId = localRoom.topics[0]?.id;
    if (topicId && socket) {
      socket.emit('challenge:create', {
        roomId: localRoom.id,
        challengerId: currentUser.id,
        opponentId,
        topicId
      });
    }
  };

  const handleAcceptChallenge = (challengeId) => {
    if (socket) {
      socket.emit('challenge:accept', { roomId: localRoom.id, challengeId });
    }
  };

  const roomMembers = onlineUsers.length > 0 ? onlineUsers : [];
  const currentTopic = localRoom.topics.find(t => t.id === localRoom.progress.topicId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={onLeave}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ArrowLeft size={24} />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">{localRoom.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <Circle
                    size={12}
                    className={isConnected ? 'text-green-500 fill-green-500' : 'text-red-500 fill-red-500'}
                  />
                  <span className="text-sm text-gray-600">
                    {isConnected ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onLeave}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Leave Room
            </button>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-700">
                {currentTopic ? currentTopic.title : 'No topic selected'}
              </span>
              <span className="text-sm text-gray-600">{localRoom.progress.percent}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
              <div
                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full transition-all duration-500 flex items-center justify-center"
                style={{ width: `${localRoom.progress.percent}%` }}
              >
                {localRoom.progress.percent > 10 && (
                  <span className="text-white text-xs font-bold">{localRoom.progress.percent}%</span>
                )}
              </div>
            </div>
            {currentUser.id === localRoom.hostId && (
              <div className="mt-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={localRoom.progress.percent}
                  onChange={(e) => handleProgressUpdate(parseInt(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Host controls: Drag to update progress</p>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <Vote size={20} className="text-indigo-600" />
                  Topics ({localRoom.topics.length})
                </h2>
                <button
                  onClick={() => setShowTopicInput(!showTopicInput)}
                  className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              {showTopicInput && (
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    placeholder="New topic..."
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTopic()}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    onClick={handleAddTopic}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    <Check size={18} />
                  </button>
                </div>
              )}

              {localRoom.topics.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Vote size={32} className="mx-auto mb-2 opacity-50" />
                  <p>No topics yet. Add one to get started!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {localRoom.topics.sort((a, b) => b.votes - a.votes).map(topic => (
                    <div key={topic.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <div className="flex-1">
                        <span className="font-medium text-gray-800">{topic.title}</span>
                        <span className="text-xs text-gray-500 ml-2">
                          by {onlineUsers.find(u => u.id === topic.createdBy)?.name || 'Unknown'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleVote(topic.id, 1)}
                          className="px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition"
                        >
                          +
                        </button>
                        <span className="font-bold text-gray-700 w-8 text-center">{topic.votes}</span>
                        <button
                          onClick={() => handleVote(topic.id, -1)}
                          className="px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition"
                        >
                          -
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MessageSquare size={20} className="text-indigo-600" />
                Chat
              </h2>
              <div className="h-64 overflow-y-auto mb-4 space-y-2 bg-gray-50 rounded-lg p-3">
                {messages.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    <MessageSquare size={32} className="mx-auto mb-2 opacity-50" />
                    <p>No messages yet. Start the conversation!</p>
                  </div>
                ) : (
                  messages.map(msg => {
                    const user = onlineUsers.find(u => u.id === msg.userId);
                    const isCurrentUser = msg.userId === currentUser.id;
                    return (
                      <div key={msg.id} className={`flex gap-2 ${isCurrentUser ? 'justify-end' : ''}`}>
                        <div className={`${isCurrentUser ? 'bg-indigo-600 text-white' : 'bg-white'} px-3 py-2 rounded-lg max-w-xs`}>
                          <span className={`font-semibold text-sm ${isCurrentUser ? 'text-indigo-200' : 'text-indigo-600'}`}>
                            {user?.name || 'Unknown'}:
                          </span>
                          <span className={`ml-2 ${isCurrentUser ? 'text-white' : 'text-gray-700'}`}>
                            {msg.text}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={!isConnected}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!isConnected}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Users size={20} className="text-indigo-600" />
                Members ({roomMembers.length})
              </h2>
              <div className="space-y-3">
                {roomMembers.length === 0 ? (
                  <div className="text-center text-gray-500 py-4">
                    <Users size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No members online</p>
                  </div>
                ) : (
                  roomMembers.map(member => (
                    <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                            {member.name[0].toUpperCase()}
                          </div>
                          <Circle
                            size={12}
                            className={`absolute bottom-0 right-0 ${
                              member.status === 'online' ? 'text-green-500 fill-green-500' : 'text-gray-400 fill-gray-400'
                            }`}
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-800">{member.name}</span>
                            {member.id === localRoom.hostId && (
                              <Crown size={14} className="text-yellow-500" />
                            )}
                          </div>
                          <span className="text-xs text-gray-500">{member.status}</span>
                        </div>
                      </div>
                      {currentUser.id !== member.id && isConnected && (
                        <button
                          onClick={() => handleCreateChallenge(member.id)}
                          className="text-purple-600 hover:text-purple-700 transition"
                          title="Challenge"
                        >
                          <Trophy size={18} />
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {localRoom.challenges && localRoom.challenges.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Trophy size={20} className="text-purple-600" />
                  Challenges
                </h2>
                <div className="space-y-3">
                  {localRoom.challenges.map(challenge => {
                    const challenger = onlineUsers.find(u => u.id === challenge.challengerId);
                    const opponent = onlineUsers.find(u => u.id === challenge.opponentId);
                    const canAccept = challenge.opponentId === currentUser.id && challenge.status === 'pending';
                    
                    return (
                      <div key={challenge.id} className="p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-800">
                            {challenger?.name || 'Unknown'} vs {opponent?.name || 'Unknown'}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            challenge.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            challenge.status === 'active' ? 'bg-green-100 text-green-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {challenge.status}
                          </span>
                        </div>
                        {canAccept && (
                          <button
                            onClick={() => handleAcceptChallenge(challenge.id)}
                            className="w-full mt-2 px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition"
                          >
                            Accept Challenge
                          </button>
                        )}
                        <div className="flex items-center gap-1 text-xs text-gray-600 mt-2">
                          <Clock size={12} />
                          <span>{new Date(challenge.createdAt).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [currentView, setCurrentView] = useState('list');
  const [currentRoom, setCurrentRoom] = useState(null);
  const [socket, setSocket] = useState(null);
  const [currentUser] = useState({
    id: 'u' + Math.random().toString(36).substr(2, 9),
    name: 'User' + Math.floor(Math.random() * 1000),
    avatarUrl: null,
    status: 'online'
  });

  const handleCreateRoom = async (room) => {
    // Join the newly created room
    try {
      const response = await fetch(`${API_URL}/api/rooms/${room.id}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id })
      });
      const data = await response.json();
      
      setCurrentRoom(data.room);
      const newSocket = io(API_URL);
      setSocket(newSocket);
      setCurrentView('room');
    } catch (error) {
      console.error('Failed to join room:', error);
      alert('Failed to join room. Please try again.');
    }
  };

  const handleJoinRoom = async (roomId) => {
    try {
      const response = await fetch(`${API_URL}/api/rooms/${roomId}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id })
      });
      const data = await response.json();
      
      setCurrentRoom(data.room);
      const newSocket = io(API_URL);
      setSocket(newSocket);
      setCurrentView('room');
    } catch (error) {
      console.error('Failed to join room:', error);
      alert('Failed to join room. Please try again.');
    }
  };

  const handleLeaveRoom = async () => {
    if (socket) {
      socket.emit('room:leave', { roomId: currentRoom.id, userId: currentUser.id });
      socket.disconnect();
    }

    try {
      await fetch(`${API_URL}/api/rooms/${currentRoom.id}/leave`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id })
      });
    } catch (error) {
      console.error('Failed to leave room:', error);
    }

    setCurrentRoom(null);
    setSocket(null);
    setCurrentView('list');
  };

  return (
    <div>
      {currentView === 'list' ? (
        <RoomListPage
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          currentUser={currentUser}
        />
      ) : (
        <StudyRoomMain
          room={currentRoom}
          currentUser={currentUser}
          socket={socket}
          onLeave={handleLeaveRoom}
        />
      )}
    </div>
  );
}