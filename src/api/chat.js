import request from '../service/request'

// 🧵 Find or create a chat thread between two users
export const findOrCreateThreadAPI = (user1ID, user2ID) => {
  return request({
    url: '/chat/thread',
    method: 'POST',
    data: { user1ID, user2ID }
  })
}

// 📂 Get all chat threads for a user
export const getThreadsForUserAPI = (userID) => {
  return request({
    url: `/chat/threads/${userID}`,
    method: 'GET'
  })
}

// 💬 Send a new chat message
export const sendMessageAPI = (messageData) => {
  // messageData = { threadID, senderID, receiverID, message }
  return request({
    url: '/chat/message',
    method: 'POST',
    data: messageData
  })
}

// 📜 Get all messages for a thread
export const getMessagesByThreadAPI = (threadID) => {
  return request({
    url: `/chat/messages/${threadID}`,
    method: 'GET'
  })
}
