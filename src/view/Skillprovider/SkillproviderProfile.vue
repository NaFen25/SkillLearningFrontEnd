<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />

    <!-- Header -->
    <div class="bg-white border-b border-gray-200 py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">
          Manage Your Profile
        </h1>
        <p class="text-lg text-gray-600 max-w-3xl mx-auto">
          Update your professional information and showcase your expertise to
          attract more students.
        </p>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <!-- Profile Form Card -->
      <div class="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <div class="space-y-10">
          <!-- Profile Picture Section -->
          <div class="pb-8 border-b border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              Profile Picture
            </h2>
            <div class="flex items-center space-x-6">
              <div class="relative">
                <img
                  :src="
                    profileForm.avatar ||
                    '/placeholder.svg?height=120&width=120'
                  "
                  alt="Profile Picture"
                  class="w-32 h-32 rounded-full border-4 border-gray-200 object-cover shadow-md"
                />
              </div>
              <!-- New Update Settings Button -->
              <!-- Update Settings Button + Description -->
              <div>
                <button
                  @click="goToSettings"
                  class="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-lg font-medium transition duration-200 shadow"
                >
                  Update Settings
                </button>
                <p class="text-sm text-gray-500 mt-2 max-w-xs">
                  Manage your login credentials, email, and other personal
                  preferences.
                </p>
              </div>
            </div>
          </div>

          <!-- Bio Section -->
          <div class="pb-8 border-b border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              Professional Bio
            </h2>
            <div>
              <textarea
                v-model="profileForm.bio"
                rows="5"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200"
                placeholder="Write a compelling bio that highlights your expertise, teaching approach, and what makes you unique as a skill provider..."
                aria-label="Professional Bio"
              ></textarea>
              <div class="flex justify-between items-center mt-2">
                <p class="text-sm text-gray-500">
                  Tell students about your background and teaching style.
                </p>
                <p class="text-sm text-gray-500">
                  {{ profileForm.bio?.length || 0 }} characters
                </p>
              </div>
            </div>
          </div>

          <!-- Skills Section -->
          <div class="pb-8 border-b border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              Skills & Expertise
            </h2>
            <div>
              <textarea
                v-model="profileForm.skills"
                rows="4"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200"
                placeholder="List your skills and areas of expertise. For example: JavaScript, Python, Web Development, React, Node.js, Database Design, etc."
                aria-label="Skills and Expertise"
              ></textarea>
              <p class="text-sm text-gray-500 mt-2">
                Separate skills with commas or list them on new lines.
              </p>
            </div>
          </div>

          <!-- Experience Section -->
          <div class="pb-8 border-b border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              Professional Experience
            </h2>
            <div>
              <textarea
                v-model="profileForm.experience"
                rows="6"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200"
                placeholder="Describe your professional experience, previous roles, projects, and achievements. Include company names, positions, and key accomplishments..."
                aria-label="Professional Experience"
              ></textarea>
              <p class="text-sm text-gray-500 mt-2">
                Provide details about your work history and relevant experience.
              </p>
            </div>
          </div>

          <!-- Education Section -->
          <div>
            <h2 class="text-2xl font-bold text-gray-900 mb-6">
              Education & Certifications
            </h2>
            <div>
              <textarea
                v-model="profileForm.education"
                rows="4"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200"
                placeholder="List your educational background, degrees, certifications, and relevant training. Include institution names, graduation years, and any notable achievements..."
                aria-label="Education and Certifications"
              ></textarea>
              <p class="text-sm text-gray-500 mt-2">
                Include degrees, certifications, and relevant training.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Save Button at the bottom -->
      <div class="mt-10 flex justify-end">
        <button
          @click="saveProfile"
          :disabled="saving"
          class="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 shadow-md"
        >
          <SaveIcon class="w-5 h-5" />
          <span>{{ saving ? "Saving..." : "Save Profile" }}</span>
        </button>
      </div>
    </div>

    <!-- Save Confirmation Modal -->
    <div
      v-if="showSaveModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="showSaveModal = false"
    >
      <div
        class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6"
      >
        <!-- Icon + Heading -->
        <div class="flex items-center space-x-4">
          <div
            class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"
          >
            <CheckIcon class="w-6 h-6 text-green-600" />
          </div>
          <h2 class="text-xl font-bold text-gray-900">Profile Updated!</h2>
        </div>

        <!-- Confirmation Text -->
        <p class="text-gray-700 leading-relaxed">
          Your profile has been successfully updated and is now live. Students
          can now see your updated information.
        </p>

        <!-- Action Buttons -->
        <div class="flex justify-end space-x-3 pt-4">
          <button
            @click="showSaveModal = false"
            class="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition font-semibold"
          >
            Continue Editing
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import TopNavbar from "../../component/Sidebar.vue";
import { useAuthStore } from "../../store/useAuthStore";
import { useProviderStore } from "../../store/useProviderStore";
import { EyeIcon, SaveIcon, CameraIcon, CheckIcon } from "lucide-vue-next";

const router = useRouter();
const authStore = useAuthStore();
const providerStore = useProviderStore();

// Reactive data
const saving = ref(false);
const showSaveModal = ref(false);
const originalForm = ref({});

const profileForm = ref({
  bio: "",
  skills: "",
  experience: "",
  education: "",
  avatar: "",
});

// Methods
const uploadAvatar = () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        profileForm.value.avatar = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };
  input.click();
};

const saveProfile = async () => {
  try {
    saving.value = true;

    const profileData = {
      userID: authStore.user.id, // ⚠️ make sure `userID` exists in authStore
      bio: profileForm.value.bio,
      skills: profileForm.value.skills,
      experience: profileForm.value.experience,
      education: profileForm.value.education,
    };

    // Create or update based on existence
    if (providerStore.currentProfile) {
      await providerStore.updateProfile(authStore.user.id, profileData);
    } else {
      await providerStore.createProfile(profileData);
    }

    originalForm.value = { ...profileForm.value };
    showSaveModal.value = true;
  } catch (err) {
    console.error("Failed to save profile:", err);
    alert("Failed to save profile. Please try again.");
  } finally {
    saving.value = false;
  }
};

const resetForm = () => {
  profileForm.value = { ...originalForm.value };
};

const previewProfile = () => {
  showSaveModal.value = false;
  router.push({
    name: "SkillProviderProfile",
    params: { providerId: authStore.user.id },
  });
};

const goToSettings = () => {
  router.push({ name: "Dashboard" }); // Replace with the actual route name if different
};

// Lifecycle
onMounted(async () => {
  try {
    const userID = authStore.user.id;
    await providerStore.fetchProfileByUserId(userID);
    const profile = providerStore.currentProfile;

    profileForm.value = {
      bio: profile?.bio || "",
      skills: profile?.skills || "",
      experience: profile?.experience || "",
      education: profile?.education || "",
      avatar: authStore.user.avatar
        ? `http://localhost:5000/upload/avatar/${authStore.user.avatar}`
        : "",
    };

    originalForm.value = { ...profileForm.value };
  } catch (err) {
    console.error("Failed to load provider profile:", err);
    // Still set avatar even if profile fetch fails
    profileForm.value = {
      bio: "",
      skills: "",
      experience: "",
      education: "",
      avatar: authStore.user.avatar
        ? `http://localhost:5000/upload/avatar/${authStore.user.avatar}`
        : "",
    };
    originalForm.value = { ...profileForm.value };
  }
});
</script>

<style scoped>
/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Smooth transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

/* Focus states */
input:focus,
select:focus,
textarea:focus,
button:focus {
  outline: none;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Textarea styling */
textarea {
  resize: vertical;
  min-height: 100px;
}
</style>
