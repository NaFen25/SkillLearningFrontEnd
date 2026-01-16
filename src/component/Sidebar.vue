<template>
  <div
    class="z-50 bg-gradient-to-r from-slate-900 via-gray-900 to-slate-800 shadow-2xl border-b border-gray-700/50 backdrop-blur-lg relative"
  >
    <div class="w-full px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <!-- Logo Section - Modern -->
        <div class="flex items-center flex-shrink-0">
          <div class="flex-shrink-0 flex items-center group">
            <div
              class="w-14 h-14 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40 transition-all duration-300 group-hover:scale-105"
            >
              <GraduationCapIcon class="w-8 h-8 text-white drop-shadow-sm" />
            </div>
            <span
              class="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
            >
              Skill<span
                class="bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent"
                >Learn</span
              >
            </span>
          </div>
        </div>

        <!-- Desktop Navigation - Modern -->
        <div class="hidden md:flex flex-grow justify-center">
          <div class="flex items-baseline gap-4">
            <!-- Adjusted gap and removed ml-10 -->
            <router-link
              v-for="item in sidebarItems"
              :key="item.label"
              :to="item.to"
              class="relative text-gray-300 hover:text-white px-4 py-3 rounded-2xl text-base font-medium transition-all duration-300 flex items-center space-x-3 group overflow-hidden"
              :class="{
                'bg-gradient-to-r from-emerald-500/20 to-green-500/20 text-white shadow-lg shadow-emerald-500/10 border border-emerald-500/30':
                  isActiveRoute(item.to),
                'hover:bg-gray-700/50 hover:from-gray-700/50 hover:to-gray-600/50 hover:shadow-lg hover:shadow-gray-500/10 hover:scale-105':
                  !isActiveRoute(item.to),
              }"
            >
              <i
                :class="item.icon"
                class="text-emerald-400 text-lg z-10 group-hover:scale-110 transition-transform duration-300"
              ></i>
              <span class="z-10">{{ item.label }}</span>
              <!-- Active indicator -->
              <div
                v-if="isActiveRoute(item.to)"
                class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full"
              ></div>
            </router-link>
          </div>
        </div>

        <!-- User Profile Section - Modern -->
        <div class="hidden md:block flex-shrink-0">
          <div class="ml-4 flex items-center md:ml-6 space-x-4">
            <!-- Profile dropdown - Modern -->
            <div class="relative">
              <div>
                <button
                  @click="showProfileMenu = !showProfileMenu"
                  class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center text-sm focus:outline-none p-2 hover:shadow-lg hover:shadow-gray-500/20 transition-all duration-300 hover:scale-105 group border border-gray-700/50"
                >
                  <div class="relative">
                    <img
                      class="h-12 w-12 rounded-2xl border-2 border-emerald-500 shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-all duration-300"
                      :src="`http://127.0.0.1:5000/upload/avatar/${user?.avatar}`"
                      alt="Profile"
                    />
                    <!-- Online status indicator -->
                    <div
                      class="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-gray-900 shadow-sm"
                    ></div>
                  </div>
                  <div class="ml-4 text-left">
                    <div
                      class="text-base font-medium text-white group-hover:text-emerald-300 transition-colors duration-300"
                    >
                      {{ user?.username || "User" }}
                    </div>
                    <div
                      class="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300"
                    >
                      {{ getRoleLabel(roleID) }}
                    </div>
                  </div>
                  <ChevronDownIcon
                    class="ml-3 h-5 w-5 text-gray-400 group-hover:text-emerald-400 transition-all duration-300 group-hover:rotate-180"
                  />
                </button>
              </div>
              <!-- Profile Dropdown Menu - Modern -->
              <div
                v-if="showProfileMenu"
                class="origin-top-right absolute right-0 mt-3 w-64 rounded-2xl shadow-2xl py-3 bg-white/95 backdrop-blur-lg ring-1 ring-black/5 focus:outline-none z-50 border border-gray-200/50"
              >
                <button
                  @click="handleLogout"
                  class="block w-full text-left px-6 py-4 text-base text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 flex items-center transition-all duration-300 hover:text-red-700 group rounded-xl mx-2"
                >
                  <LogOutIcon
                    class="w-5 h-5 mr-4 text-gray-500 group-hover:text-red-500 transition-colors duration-300"
                  />
                  <span class="font-medium">Sign out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <!-- Mobile menu button - Modern -->
        <div class="md:hidden">
          <button
            @click="showMobileMenu = !showMobileMenu"
            class="bg-gradient-to-br from-gray-800 to-gray-900 inline-flex items-center justify-center p-3 rounded-2xl text-gray-400 hover:text-white hover:shadow-lg hover:shadow-gray-500/20 focus:outline-none transition-all duration-300 hover:scale-105 border border-gray-700/50"
          >
            <MenuIcon
              v-if="!showMobileMenu"
              class="block h-7 w-7 transition-transform duration-300"
            />
            <XIcon
              v-else
              class="block h-7 w-7 transition-transform duration-300 rotate-90"
            />
          </button>
        </div>
      </div>
    </div>
    <!-- Mobile menu - Modern -->
    <div v-if="showMobileMenu" class="md:hidden backdrop-blur-lg">
      <div
        class="px-4 pt-4 pb-4 space-y-3 bg-gradient-to-b from-gray-900/95 to-slate-900/95 border-t border-gray-700/50"
      >
        <router-link
          v-for="item in sidebarItems"
          :key="item.label"
          :to="item.to"
          class="text-gray-300 hover:text-white block px-6 py-5 rounded-2xl text-lg font-medium transition-all duration-300 flex items-center space-x-4 group relative overflow-hidden"
          :class="{
            'bg-gradient-to-r from-emerald-500/20 to-green-500/20 text-white shadow-lg shadow-emerald-500/10 border border-emerald-500/30':
              isActiveRoute(item.to),
            'hover:bg-gradient-to-r hover:from-gray-700/50 hover:to-gray-600/50 hover:shadow-lg hover:shadow-gray-500/10':
              !isActiveRoute(item.to),
          }"
          @click="showMobileMenu = false"
        >
          <!-- Background glow effect -->
          <div
            class="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
          ></div>
          <i
            :class="item.icon"
            class="text-emerald-400 text-xl z-10 group-hover:scale-110 transition-transform duration-300"
          ></i>
          <span class="z-10">{{ item.label }}</span>
        </router-link>
      </div>
      <!-- Mobile Profile Section - Modern -->
      <div
        class="pt-6 pb-6 border-t border-gray-700/50 bg-gradient-to-b from-slate-900/95 to-gray-900/95 backdrop-blur-lg"
      >
        <div class="flex items-center px-6 mb-4">
          <div class="flex-shrink-0 relative">
            <img
              class="h-16 w-16 rounded-2xl border-2 border-emerald-500 shadow-lg shadow-emerald-500/20"
              :src="`http://127.0.0.1:5000/upload/avatar/${user?.avatar}`"
              alt="Profile"
            />
            <!-- Online status indicator -->
            <div
              class="absolute -bottom-1 -right-1 w-5 h-5 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-gray-900 shadow-sm"
            ></div>
          </div>
          <div class="ml-4 flex-1">
            <div class="text-xl font-medium text-white">
              {{ user?.username || "User" }}
            </div>
            <div class="text-base font-medium text-gray-400">
              {{ getRoleLabel(roleID) }}
            </div>
          </div>
        </div>
        <div class="mt-4 px-4 space-y-3">
          <button
            @click="handleLogout"
            class="block w-full text-left px-6 py-5 rounded-2xl text-lg font-medium text-gray-400 hover:text-white hover:bg-gradient-to-r hover:from-red-500/20 hover:to-pink-500/20 flex items-center space-x-4 transition-all duration-300 group"
          >
            <LogOutIcon
              class="w-6 h-6 text-red-400 group-hover:scale-110 transition-transform duration-300"
            />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from "vue";
import { useAuthStore } from "../store/useAuthStore";
import { useRoute, useRouter } from "vue-router";
import {
  GraduationCapIcon,
  UserIcon,
  SettingsIcon,
  LogOutIcon,
  MenuIcon,
  XIcon,
  ChevronDownIcon,
} from "lucide-vue-next";

const userStore = useAuthStore();
const route = useRoute();
const router = useRouter();

const user = computed(() => userStore.user);
const roleID = computed(() => userStore.roleID);

// UI State
const showProfileMenu = ref(false);
const showMobileMenu = ref(false);

// Navigation items based on user role
const sidebarItems = computed(() => {
  const role = user.value?.roleID;
  console.log(role);
  if (role === 1) {
    return [
      {
        label: "Manage Course",
        to: "/admin/managecourse",
      },
      {
        label: "Manage Users",
        to: "/admin/manageuser",
      },
      {
        label: "Support",
        to: "/admin/support",
      },
      {
        label: "Account Setting",
        to: "/dashboard",
      },
    ];
  }
  if (role === 2) {
    return [
      {
        label: "Manage Content",
        to: "/provider/managecontent",
      },
      {
        label: "Profile",
        to: "/provider/skillproviderprofile",
      },
      {
        label: "Communication Hub",
        to: "/provider/communicationhub",
      },
      {
        label: "View Feedback",
        to: "/provider/viewfeedback",
      },
      {
        label: "Ticket",
        to: "/main/ticket",
      },
      {
        label: "Account Setting",
        to: "/dashboard",
      },
    ];
  }
  // Default: Learner
  return [
    {
      label: "Explore Skills",
      to: "/learner/explore",
    },
    {
      label: "My Course",
      to: "/learner/course",
    },
    {
      label: "Communication Hub",
      to: "/learner/communicationhub",
    },
    {
      label: "Feedback",
      to: "/learner/feedback",
    },
    {
      label: "Ticket",
      to: "/main/ticket",
    },
    {
      label: "Account Setting",
      to: "/dashboard",
    },
  ];
});

// Helper functions
const getRoleLabel = (roleID) => {
  switch (roleID) {
    case 1:
      return "Admin";
    case 2:
      return "Skill Provider";
    case 3:
      return "Learner";
  }
};

const isActiveRoute = (to) => {
  return route.path === to;
};

const handleLogout = () => {
  userStore.logout();
  showProfileMenu.value = false;
  showMobileMenu.value = false;
  router.push("/login");
};

// Close dropdowns when clicking outside
const closeDropdowns = (event) => {
  if (!event.target.closest(".relative")) {
    showProfileMenu.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", closeDropdowns);
});

onUnmounted(() => {
  document.removeEventListener("click", closeDropdowns);
});
</script>

<style scoped>
/* Custom styles for PrimeVue icons */
.pi {
  font-size: 1.125rem;
}

/* Smooth transitions */
* {
  transition-property: color, background-color, border-color, transform,
    box-shadow;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

/* Active route indicator */
.router-link-active {
  background-color: rgb(55 65 81) !important;
  color: white !important;
}

/* Dropdown animation */
.origin-top-right {
  transform-origin: top right;
}

/* Enhanced hover effects */
button:hover,
.router-link:hover {
  transform: translateY(-1px);
}

/* Better focus states */
button:focus,
.router-link:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.3);
}
</style>
