import { defineStore } from 'pinia'
import {
  createTicketAPI,
  fetchAllTicketsAPI,
  fetchTicketByIdAPI,
  fetchTicketsByUserIdAPI,
  updateTicketStatusAPI,
  deleteTicketAPI
} from '../api/ticket'

export const useTicketStore = defineStore('ticket', {
  state: () => ({
    tickets: [],
    selectedTicket: null,
    loading: false,
    error: null,
  }),

  actions: {
    async createTicket(ticketData) {
      try {
        this.loading = true
        const response = await createTicketAPI(ticketData)
        this.tickets.push(response.data)
        return response.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchAllTickets() {
      try {
        this.loading = true
        const response = await fetchAllTicketsAPI()
        this.tickets = response.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async fetchTicketsByUser(userID) {
      try {
        this.loading = true
        const response = await fetchTicketsByUserIdAPI(userID)
        this.tickets = response.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
      } finally {
        this.loading = false
      }
    },

    async fetchTicketById(id) {
      try {
        this.loading = true
        const response = await fetchTicketByIdAPI(id)
        this.selectedTicket = response.data
        return response.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateTicketStatus(id, newStatus) {
      try {
        this.loading = true
        const response = await updateTicketStatusAPI(id, { status: newStatus })
        const index = this.tickets.findIndex(t => t.ticketID === id)
        if (index !== -1) this.tickets[index].status = newStatus
        return response.data
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteTicket(id) {
      try {
        this.loading = true
        await deleteTicketAPI(id)
        this.tickets = this.tickets.filter(ticket => ticket.ticketID !== id)
      } catch (err) {
        this.error = err.response?.data?.message || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    clearSelectedTicket() {
      this.selectedTicket = null
    },

    clearError() {
      this.error = null
    }
  }
})
