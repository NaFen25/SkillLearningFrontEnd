import { defineStore } from 'pinia'
import {
  findOrCreateThreadAPI,
  getThreadsForUserAPI,
  sendMessageAPI,
  getMessagesByThreadAPI
} from '../api/chat'

export const useChatStore = defineStore('chat', {
  state: () => ({
    threads: [],
    messages: [],
    currentThreadID: null,
    loadingThreads: false,
    loadingMessages: false,
    error: null
  }),

  actions: {
    async fetchThreads(userID) {
      this.loadingThreads = true
      this.error = null
      try {
        const res = await getThreadsForUserAPI(userID)
        this.threads = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to load threads'
      } finally {
        this.loadingThreads = false
      }
    },

    async fetchMessages(threadID) {
      this.loadingMessages = true
      this.error = null
      try {
        const res = await getMessagesByThreadAPI(threadID)
        this.messages = res.data
        this.currentThreadID = threadID
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to load messages'
      } finally {
        this.loadingMessages = false
      }
    },

    async sendMessage(messageData) {
      try {
        const res = await sendMessageAPI(messageData)
        if (this.currentThreadID === messageData.threadID) {
          this.messages.push(res.data) // Optimistically update
        }
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to send message'
        throw err
      }
    },

    async createOrGetThread(user1ID, user2ID) {
      try {
        console.log(user1ID, user2ID)
        const res = await findOrCreateThreadAPI(user1ID, user2ID)
        return res.data // returns thread object
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to start chat'
        throw err
      }
    },

    clearChat() {
      this.messages = []
      this.currentThreadID = null
    }
  }
})
