<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <!-- Header -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">Helpdesk System</h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Provide support to users and manage their inquiries
          </p>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <!-- Support Tickets Section -->
        <div>
          <h2 class="text-2xl font-semibold text-gray-900 mb-4">
            Support Tickets
          </h2>
          <div class="mb-6 flex items-center space-x-4">
            <div class="relative flex-1">
              <SearchIcon
                class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              />
              <input
                type="text"
                v-model="supportSearchQuery"
                placeholder="Search tickets..."
                class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
              />
            </div>
            <select
              v-model="supportFilterStatus"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
            >
              <option value="">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    ID
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Subject
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    User
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Date
                  </th>
                  <th
                    scope="col"
                    class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-if="filteredTickets.length === 0">
                  <td
                    colspan="6"
                    class="px-6 py-4 whitespace-nowrap text-center text-gray-500"
                  >
                    No support tickets found.
                  </td>
                </tr>
                <tr v-for="ticket in filteredTickets" :key="ticket.id">
                  <td
                    class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                  >
                    #{{ ticket.id }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {{ ticket.subject }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm">
                    <div class="flex items-center space-x-3">
                      <!-- Placeholder avatar using initials -->
                      <div
                        class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-700"
                      >
                        {{ getUserInitials(ticket.user?.username || "U") }}
                      </div>
                      <div class="text-gray-900">
                        <div class="font-medium">
                          {{ ticket.user?.username || "Unknown" }}
                        </div>
                        <div class="text-gray-500 text-xs">
                          {{ ticket.user?.email || "No email" }}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      :class="[
                        'px-2 inline-flex text-xs leading-5 font-semibold rounded-full',
                        getTicketStatusClass(ticket.status),
                      ]"
                    >
                      {{ ticket.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ formatDate(ticket.createdAt) }}
                  </td>
                  <td
                    class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
                  >
                    <!-- View Ticket -->
                    <button
                      @click="viewTicket(ticket)"
                      class="text-gray-600 hover:text-gray-900 mr-3 p-2 rounded-md hover:bg-gray-100 transition-colors"
                      title="View Ticket"
                    >
                      <Eye class="w-5 h-5" />
                    </button>

                    <!-- Mark as In Progress -->
                   <!-- Mark as In Progress -->
                    <button
                      v-if="ticket.status === 'Open'"
                      @click="markInProgress(ticket)"
                      class="text-yellow-600 hover:text-yellow-900 mr-3 p-2 rounded-md hover:bg-yellow-50 transition-colors"
                      title="Mark as In Progress"
                    >
                      <Hourglass class="w-5 h-5" />
                    </button>
                    <!-- Close Ticket -->
                    <button
                      @click="closeTicket(ticket)"
                      v-if="ticket.status !== 'Closed'"
                      class="text-green-600 hover:text-green-900 p-2 rounded-md hover:bg-green-50 transition-colors"
                      title="Close Ticket"
                    >
                      <CheckCircle class="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    <!-- Ticket View Modal -->
    <div
      v-if="selectedTicket"
      class="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center"
    >
      <div class="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 relative">
        <!-- Close Button -->
        <button
          @click="selectedTicket = null"
          class="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <h3 class="text-xl font-semibold text-gray-900 mb-4">
          Ticket #{{ selectedTicket.id }} - {{ selectedTicket.subject }}
        </h3>

        <div class="space-y-2 text-sm text-gray-700">
          <p>
            <strong>User:</strong> {{ selectedTicket.user?.username || "N/A" }}
          </p>
          <p>
            <strong>Status:</strong>
            <span
              :class="[
                'text-xs px-2 py-1 rounded-full',
                getTicketStatusClass(selectedTicket.status),
              ]"
            >
              {{ selectedTicket.status }}
            </span>
          </p>
          <p><strong>Date:</strong> {{ formatDate(selectedTicket.date) }}</p>
        </div>

        <div class="mt-4 border-t pt-4">
          <p class="text-sm text-gray-800 whitespace-pre-line">
            {{ selectedTicket.description }}
          </p>
        </div>

        <div class="mt-6 flex justify-end">
          <button
            @click="selectedTicket = null"
            class="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import TopNavbar from "../../component/Sidebar.vue";
import { Loader, SearchIcon, Eye, CheckCircle, Hourglass} from "lucide-vue-next";
import { useTicketStore } from "../../store/useTicketStore";
import { onBeforeUnmount } from "vue";

// Store
const ticketStore = useTicketStore();

const supportSearchQuery = ref("");
const supportFilterStatus = ref("");
const selectedTicket = ref(null);

const handleEscape = (e) => {
  if (e.key === "Escape") selectedTicket.value = null;
};
// Fetch tickets on load
onMounted(async () => {
  await ticketStore.fetchAllTickets(); // Load all tickets (admin)
  window.addEventListener("keydown", handleEscape);
});

onBeforeUnmount(() => window.removeEventListener("keydown", handleEscape));

// Computed list of filtered tickets
const filteredTickets = computed(() => {
  let filtered = ticketStore.tickets;

  if (supportSearchQuery.value) {
    const query = supportSearchQuery.value.toLowerCase();
    filtered = filtered.filter(
      (ticket) =>
        ticket.subject.toLowerCase().includes(query) ||
        ticket.user?.username?.toLowerCase().includes(query) ||
        ticket.description?.toLowerCase().includes(query)
    );
  }

  if (supportFilterStatus.value) {
    filtered = filtered.filter(
      (ticket) => ticket.status === supportFilterStatus.value
    );
  }

  return filtered;
});

const getUserInitials = (name) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Utility: Color badge based on status
const getTicketStatusClass = (status) => {
  switch (status) {
    case "Open":
      return "bg-red-100 text-red-800";
    case "In Progress":
      return "bg-yellow-100 text-yellow-800";
    case "Closed":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Format date
const formatDate = (dateStr) => {
  if (!dateStr) return "N/A";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// View ticket details
const viewTicket = (ticket) => {
  selectedTicket.value = ticket;
};

const markInProgress = async (ticket) => {
  const confirmed = confirm(`Mark ticket #${ticket.ticketID} as In Progress?`);
  if (!confirmed) return;

  try {
    await ticketStore.updateTicketStatus(ticket.ticketID, "In Progress");

    await ticketStore.fetchAllTickets(); // Refresh ticket list
  } catch (err) {
    console.error("Error updating ticket:", err);
    alert("Failed to update the ticket status.");
  }
};


// Close ticket (update status)
const closeTicket = async (ticket) => {
  const confirmed = confirm(
    `Are you sure you want to close ticket #${ticket.ticketID}?`
  );
  if (!confirmed) return;

  try {
    await ticketStore.updateTicketStatus(ticket.ticketID, "Closed" );
    await ticketStore.fetchAllTickets(); // Refresh list
  } catch (err) {
    console.error("Error closing ticket:", err);
    alert("Failed to close the ticket. Please try again.");
  }
};
</script>

<style scoped>
/* Smooth transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}
</style>
