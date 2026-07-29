const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// In-memory state -- fine for a single live event, resets on server restart.
let state = {
  timer: { status: 'idle', totalSeconds: 3600, remainingSeconds: 3600, endTimestamp: null },
  overlay: { type: 'none', title: '', content: '', startedAt: null },
  cueLibrary: []
};

io.on('connection', (socket) => {
  // send the current state to whoever just connected
  socket.emit('state:full', state);

  socket.on('timer:update', (timer) => {
    state.timer = timer;
    io.emit('state:timer', state.timer);
  });

  socket.on('overlay:update', (overlay) => {
    state.overlay = overlay;
    io.emit('state:overlay', state.overlay);
  });

  socket.on('cues:update', (cueLibrary) => {
    state.cueLibrary = cueLibrary;
    io.emit('state:cues', state.cueLibrary);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Escape room console running on port ' + PORT));
