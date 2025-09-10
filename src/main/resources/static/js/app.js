document.addEventListener('DOMContentLoaded', () => {

    let stompClient = null;
    let username = null;
    let currentRoomId = null;

    const roomSelectionForm = document.querySelector('#room-selection-form');
    const joinButton = document.querySelector('#joinButton');
    const createRoomButton = document.querySelector('#createRoomButton');
    const roomInput = document.querySelector('#roomInput');
    const usernameInput = document.querySelector('#usernameInput');
    const statusMessage = document.querySelector('#status-message');

    const chatPage = document.querySelector('#chat-page');
    const messageArea = document.querySelector('#message-area');
    const messageForm = document.querySelector('#messageForm');
    const messageInput = document.querySelector('#messageInput');
    const roomNameHeader = document.querySelector('#room-name');
    const connectionStatus = document.querySelector('#connection-status');

    function connect() {
        if (!username || !currentRoomId) {
            alert('Please enter a username and a room ID.');
            return;
        }

        const socket = new SockJS('/chat');
        stompClient = Stomp.over(socket);

        stompClient.connect({}, onConnected, onError);
    }

    function onConnected() {
        console.log('Connected to WebSocket');
        // Subscribe to the public topic for the current room
        stompClient.subscribe(`/topic/room/${currentRoomId}`, onMessageReceived);

        // Update UI
        roomSelectionForm.classList.add('hidden');
        chatPage.classList.remove('hidden');
        roomNameHeader.textContent = `Room: ${currentRoomId}`;
        connectionStatus.textContent = 'Connected';
        connectionStatus.className = 'status connected';

        // Load chat history
        loadChatHistory();
    }

    function onError(error) {
        console.error('Could not connect to WebSocket server. Please refresh this page to try again!', error);
        connectionStatus.textContent = 'Error: Connection Failed';
        connectionStatus.className = 'status error';
    }

    function loadChatHistory() {
        fetch(`/api/rooms/${currentRoomId}/messages`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to load chat history.');
                }
                return response.json();
            })
            .then(messages => {
                messages.forEach(message => {
                    displayMessage(message);
                });
                messageArea.scrollTop = messageArea.scrollHeight; // Scroll to bottom
            })
            .catch(error => {
                console.error('Error loading chat history:', error);
            });
    }

    function sendMessage(event) {
        event.preventDefault();

        const messageContent = messageInput.value.trim();
        if (!messageContent || !stompClient) {
            return;
        }

        const chatMessage = {
            sender: username,
            content: messageContent,
            roomId: currentRoomId
        };

        stompClient.send(`/app/sendMessage/${currentRoomId}`, {}, JSON.stringify(chatMessage));
        messageInput.value = '';
    }

    function onMessageReceived(payload) {
        const message = JSON.parse(payload.body);
        displayMessage(message);
    }

    function displayMessage(message) {
        const messageElement = document.createElement('li');
        messageElement.classList.add('message');

        const isSelf = message.sender === username;
        messageElement.classList.add(isSelf ? 'self' : 'other');

        const senderSpan = document.createElement('span');
        senderSpan.classList.add('sender');
        senderSpan.textContent = isSelf ? 'You' : message.sender;

        const contentSpan = document.createElement('p');
        contentSpan.classList.add('content');
        contentSpan.textContent = message.content;

        const timestampSpan = document.createElement('span');
        timestampSpan.classList.add('timestamp');
        const formattedTime = new Date(message.timeStamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        timestampSpan.textContent = formattedTime;

        messageElement.appendChild(senderSpan);
        messageElement.appendChild(contentSpan);
        messageElement.appendChild(timestampSpan);
        messageArea.appendChild(messageElement);

        messageArea.scrollTop = messageArea.scrollHeight;
    }

    // Event Listeners

    joinButton.addEventListener('click', () => {
        username = usernameInput.value.trim();
        const roomId = roomInput.value.trim();

        if (username && roomId) {
            // Check if room exists before connecting
            fetch(`/api/rooms/${roomId}`)
                .then(response => {
                    if (response.ok) {
                        currentRoomId = roomId;
                        connect();
                    } else {
                        statusMessage.textContent = 'Room not found. Please try another ID or create a new one.';
                        statusMessage.style.color = '#dc3545';
                    }
                })
                .catch(error => {
                    console.error('Error checking room:', error);
                    statusMessage.textContent = 'An error occurred while checking for the room.';
                    statusMessage.style.color = '#dc3545';
                });
        } else {
            statusMessage.textContent = 'Please enter both a username and a room ID.';
            statusMessage.style.color = '#dc3545';
        }
    });

    createRoomButton.addEventListener('click', () => {
        username = usernameInput.value.trim();
        const roomId = roomInput.value.trim();

        if (username && roomId) {
            // Create a new room
            fetch('/api/rooms', {
                method: 'POST',
                headers: {
                    'Content-Type': 'text/plain'
                },
                body: roomId
            })
            .then(response => {
                if (response.ok) {
                    currentRoomId = roomId;
                    connect();
                } else {
                    statusMessage.textContent = 'Failed to create room. It might already exist.';
                    statusMessage.style.color = '#dc3545';
                }
            })
            .catch(error => {
                console.error('Error creating room:', error);
                statusMessage.textContent = 'An error occurred while creating the room.';
                statusMessage.style.color = '#dc3545';
            });
        } else {
            statusMessage.textContent = 'Please enter both a username and a room ID to create a room.';
            statusMessage.style.color = '#dc3545';
        }
    });

    messageForm.addEventListener('submit', sendMessage, true);

});