<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <!-- Header -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">
            User Account Management
          </h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Manage all user accounts, roles, and statuses
          </p>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <!-- Search and Filter -->
        <div class="mb-6 flex items-center space-x-4">
          <div class="relative flex-1">
            <SearchIcon
              class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            />
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search by name or email..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
            />
          </div>
          <select
            v-model="filterRole"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
          >
            <option value="">All Roles</option>
            <option value="learner">Learner</option>
            <option value="skillprovider">Skill Provider</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <!-- User Table -->
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Email
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Role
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
              <tr v-if="filteredUsers.length === 0">
                <td
                  colspan="5"
                  class="px-6 py-4 whitespace-nowrap text-center text-gray-500"
                >
                  No users found matching your criteria.
                </td>
              </tr>
              <tr v-for="user in filteredUsers" :key="user.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <img
                        class="h-10 w-10 rounded-full"
                        :src="
                          user.avatar ? `http://127.0.0.1:5000/upload/avatar/${user.avatar}` : '/placeholder.svg?height=40&width=40'
                        "
                        :alt="user.name"
                      />
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">
                        {{ user.name }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">{{ user.email }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    :class="[
                      'px-2 inline-flex text-xs leading-5 font-semibold rounded-full',
                      getRoleClass(user.role),
                    ]"
                  >
                    {{ user.role }}
                  </span>
                </td>
                <td
                  class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
                >
                  <button
                    @click="editUser(user)"
                    class="text-gray-600 hover:text-gray-900 mr-3 p-2 rounded-md hover:bg-gray-100 transition-colors"
                    title="Edit User"
                  >
                    <Edit class="w-5 h-5" />
                  </button>
                  <button
                    @click="deleteUser(user)"
                    class="text-red-600 hover:text-red-900 p-2 rounded-md hover:bg-red-50 transition-colors"
                    title="Delete User"
                  >
                    <Trash2 class="w-5 h-5" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import TopNavbar from "../../component/Sidebar.vue";
import { useAuthStore } from '../../store/useAuthStore'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import {
  SearchIcon,
  Edit,
  Trash2,
  User,
  Mail,
  Briefcase,
  Clock,
} from "lucide-vue-next";

const authStore = useAuthStore()
const { providers: users } = storeToRefs(authStore)

// Filter state
const searchQuery = ref("");
const filterRole = ref("");

// Computed property for filtered users
const filteredUsers = computed(() => {
  let filtered = users.value || [];

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
  }

  if (filterRole.value) {
    filtered = filtered.filter((user) => user.role === filterRole.value);
  }

  return filtered;
});


const getRoleClass = (role) => {
  switch (role) {
    case "admin":
      return "bg-gray-200 text-gray-800";
    case "skillprovider":
      return "bg-blue-100 text-blue-800";
    case "learner":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};


const deleteUser = async (user) => {
  if (confirm(`Are you sure you want to delete ${user.username}?`)) {
    try {
      await authStore.deleteUser(user.id)  // 👈 use `user.id`
      alert(`Deleted user: ${user.username}`)
    } catch (err) {
      alert('Failed to delete user.')
      console.error(err)
    }
  }
}

const editUser = async (user) => {
  const newName = prompt('Enter new username:', user.username)
  if (!newName || newName === user.username) return

  try {
    await authStore.updateUser(user.id, { username: newName })  // 👈 use `user.id`
    alert(`Updated username to: ${newName}`)
  } catch (err) {
    alert('Failed to update user.')
    console.error(err)
  }
}


onMounted(() => {
  authStore.fetchAllUsers()
})

</script>

<style scoped>
/* Smooth transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}
</style>
