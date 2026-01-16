import request from '../service/request'

// ✅ Create a new support ticket
export const createTicketAPI = (ticketData) => {
  return request({
    url: '/tickets',
    method: 'POST',
    data: ticketData
  })
}

// ✅ Fetch all tickets (admin view)
export const fetchAllTicketsAPI = () => {
  return request({
    url: '/tickets',
    method: 'GET'
  })
}

// ✅ Fetch a ticket by its ID
export const fetchTicketByIdAPI = (id) => {
  return request({
    url: `/tickets/${id}`,
    method: 'GET'
  })
}

// ✅ Fetch all tickets by a specific user (learner or skill provider)
export const fetchTicketsByUserIdAPI = (userID) => {
  return request({
    url: `/tickets/user/${userID}`,
    method: 'GET'
  })
}

// ✅ Update ticket status (e.g., to "Closed", "In Progress")
export const updateTicketStatusAPI = (id, statusData) => {
  return request({
    url: `/tickets/${id}`,
    method: 'PUT',
    data: statusData
  })
}

// ✅ Delete a ticket (optional, for admin)
export const deleteTicketAPI = (id) => {
  return request({
    url: `/tickets/${id}`,
    method: 'DELETE'
  })
}
