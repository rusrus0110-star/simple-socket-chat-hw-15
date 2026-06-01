## Network check

The application was tested in Chrome DevTools in the Network tab.

After opening `http://localhost:3000/`, the browser loaded the static files:

- `index.html`
- `style.css`
- `client.js`
- `socket.io.js`

Socket.io also created network requests such as:

- `socket.io/?EIO=4&transport=polling`
- `socket.io/?EIO=4&transport=websocket`

This confirms that the client successfully connects to the Express + Socket.io server and communicates with it in real time.
