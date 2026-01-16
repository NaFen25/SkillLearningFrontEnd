<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <!-- Header - Enhanced with Gradient and Illustration -->
    <div
      class="relative bg-cover bg-center text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
      :style="{ backgroundImage: `url(${banner})` }"
    >
      <!-- Overlay gradient -->
      <div
        class="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700 opacity-80 z-0"
      ></div>

      <!-- Content -->
      <div
        class="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between"
      >
        <!-- Left Text Section -->
        <div class="text-center lg:text-left lg:w-1/2 mb-10 lg:mb-0">
          <h1 class="text-5xl font-extrabold leading-tight mb-4 drop-shadow-lg">
            Learn. Share. Grow – Together.
          </h1>
          <p class="text-xl text-blue-100 mb-8 max-w-2xl mx-auto lg:mx-0">
            A free peer-to-peer skill-sharing platform helping job seekers
            unlock practical skills through community-led learning.
          </p>

          <!-- Highlight Banner -->
          <div
            class="bg-yellow-100 border-l-4 border-yellow-400 text-yellow-800 p-4 text-center font-medium rounded-lg mb-6"
          >
            100% Free – Join as a learner or share your skills as a community
            mentor!
          </div>

          <!-- Search Bar -->
          <div class="relative max-w-2xl lg:max-w-xl mx-auto lg:mx-0">
            <SearchIcon
              class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
            />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search courses, instructors, topics..."
              class="w-full pl-12 pr-4 py-3 text-lg border border-gray-300 rounded-xl bg-white shadow-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:shadow-lg transition-all duration-200 text-gray-900"
            />
          </div>
        </div>

        <!-- Optional Right Side (can be empty or another visual) -->
        <div class="lg:w-1/2 hidden lg:block"></div>
      </div>

      <!-- Animated blobs for background decoration -->
      <div class="absolute inset-0 z-0 opacity-30">
        <div
          class="absolute top-1/4 left-1/4 w-48 h-48 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"
        ></div>
        <div
          class="absolute top-1/2 right-1/4 w-48 h-48 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"
        ></div>
        <div
          class="absolute bottom-1/4 left-1/2 w-48 h-48 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"
        ></div>
      </div>
    </div>

    <!-- Featured Categories Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 class="text-3xl font-bold text-gray-900 text-center mb-8">
        Popular Skill Categories
      </h2>
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        <button
          v-for="category in featuredCategories"
          :key="category.value"
          @click="selectedCategory = category.value"
          class="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center text-center hover:shadow-lg hover:border-blue-300 transition-all duration-300 group"
          :class="{
            'shadow-lg border-blue-500 bg-blue-50':
              selectedCategory === category.value,
          }"
        >
          <component
            :is="category.icon"
            class="w-12 h-12 text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300"
          />
          <span class="text-lg font-semibold text-gray-900">{{
            category.label
          }}</span>
          <p class="text-sm text-gray-600 mt-1">{{ category.description }}</p>
        </button>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Filters and Controls -->
      <div class="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <div
          class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-6"
        >
          <!-- Category Filters -->
          <div class="flex flex-wrap gap-2">
            <button
              v-for="category in categories"
              :key="category.value"
              @click="
                selectedCategory =
                  selectedCategory === category.value ? '' : category.value
              "
              :class="[
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                selectedCategory === category.value
                  ? 'bg-black text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300',
              ]"
            >
              {{ category.label }}
            </button>
          </div>
          <!-- Controls -->
          <div class="flex items-center space-x-4">
            <select
              v-model="sortBy"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white text-gray-700"
            >
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
            </select>
            <div class="flex border border-gray-200 rounded-lg overflow-hidden">
              <button
                @click="viewMode = 'grid'"
                :class="[
                  'p-2 transition-colors duration-200',
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50',
                ]"
              >
                <GridIcon class="w-4 h-4" />
              </button>
              <button
                @click="viewMode = 'list'"
                :class="[
                  'p-2 transition-colors duration-200 border-l border-gray-200',
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50',
                ]"
              >
                <ListIcon class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <!-- Loading State -->
      <div v-if="courseStore.loading" class="text-center py-20">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
        ></div>
        <p class="text-gray-600">Loading courses...</p>
      </div>
      <!-- Course Grid/List -->
      <div v-else-if="filteredCourses.length > 0">
        <div
          :class="[
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4',
          ]"
        >
          <div
            v-for="course in filteredCourses"
            :key="course.courseID"
            :class="[
              'bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer',
              viewMode === 'list' ? 'flex flex-row' : '',
            ]"
          >
            <!-- Course Image -->
            <div :class="viewMode === 'list' ? 'w-64 flex-shrink-0' : ''">
              <div class="relative overflow-hidden">
                <img
                  :src="
                    course.courseImage
                      ? `http://localhost:5000/upload/course-image/${course.courseImage}`
                      : ''
                  "
                  :alt="course.courseTitle"
                  :class="[
                    'object-cover group-hover:scale-105 transition-transform duration-300',
                    viewMode === 'list' ? 'w-full h-32' : 'w-full h-48',
                  ]"
                />
                <!-- Price Badge -->
                <div class="absolute top-3 right-3"></div>
                <!-- Category Badge -->
                <div class="absolute top-3 left-3">
                  <span
                    class="bg-white/90 text-gray-700 px-2 py-1 rounded-full text-xs font-medium border"
                  >
                    {{ course.category.toUpperCase() }}
                  </span>
                </div>
              </div>
            </div>
            <!-- Course Content -->
            <div :class="['p-6', viewMode === 'list' ? 'flex-1' : '']">
              <h3
                class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors"
                :title="course.courseTitle"
              >
                {{ course.courseTitle }}
              </h3>
              <p class="text-gray-600 text-sm mb-4 line-clamp-2">
                {{ course.description }}
              </p>
              <!-- Instructor -->
              <div
                class="flex items-center mb-4"
                v-if="course.instructor || course.user"
              >
                <img
                  :src="
                    course.instructor?.avatar || course.user?.avatar
                      ? `http://localhost:5000/upload/avatar/${course.user?.avatar}`
                      : ''
                  "
                  :alt="
                    course.instructor?.name || course.user?.name || 'Instructor'
                  "
                  class="w-8 h-8 rounded-full mr-3 border-2 border-gray-200"
                />
                <span class="text-sm font-medium text-gray-700">
                  {{
                    course.instructor?.username ||
                    course.user?.username ||
                    "Unknown Instructor"
                  }}
                </span>
              </div>
              <!-- Stats -->
              <div
                class="flex items-center justify-between text-sm text-gray-500 mb-4"
              >
                <div class="flex items-center space-x-4">
                  <div class="flex items-center space-x-1">
                    <StarIcon class="w-4 h-4 text-yellow-400 fill-current" />
                    <span class="font-medium">{{
                      feedbackStore.getAverageRatingByCourse(course.courseID) ||
                      "NEW"
                    }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UsersIcon class="w-4 h-4" />
                    <span>{{
                      enrollStore.getStudentCountByCourse(course.courseID)
                    }}</span>
                  </div>
                </div>
              </div>
              <!-- Actions -->
              <div class="space-y-2">
                <button
                  @click.stop="viewCourse(course)"
                  class="w-full bg-black hover:bg-gray-800 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                >
                  View Course
                </button>
                <button
                  @click.stop="confirmEnroll(course)"
                  class="w-full bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Empty State -->
      <div v-else class="text-center py-20">
        <SearchIcon class="w-24 h-24 text-gray-300 mx-auto mb-6" />
        <h3 class="text-2xl font-semibold text-gray-900 mb-4">
          No courses found
        </h3>
        <p class="text-gray-600 mb-8 max-w-md mx-auto">
          Try adjusting your search criteria or browse different categories.
        </p>
        <button
          @click="clearFilters"
          class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
        >
          Clear Filters
        </button>
      </div>
      <!-- Load More -->
      <div
        v-if="filteredCourses.length > 0 && hasMoreCourses"
        class="text-center mt-12"
      >
        <button
          @click="loadMoreCourses"
          class="bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-medium transition-colors duration-200"
        >
          Load More Courses
        </button>
      </div>
    </div>
    <!-- Course Details Modal -->
    <div
      v-if="showDetailsModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="closeDetailsModal"
    >
      <div class="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="bg-white rounded-2xl shadow-2xl">
          <div class="p-8">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-3xl font-bold text-gray-900">Course Details</h2>
              <button
                @click="closeDetailsModal"
                class="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition-all duration-200"
              >
                <XIcon class="w-6 h-6" />
              </button>
            </div>
            <div v-if="selectedCourse" class="space-y-6">
              <!-- Course Header -->
              <div class="flex items-start space-x-6">
                <img
                  :src="
                    selectedCourse.courseImage
                      ? `http://localhost:5000/upload/course-image/${selectedCourse.courseImage}`
                      : ''
                  "
                  :alt="selectedCourse.courseTitle"
                  class="w-32 h-32 rounded-xl object-cover border border-gray-200"
                />
                <div class="flex-1">
                  <h3 class="text-2xl font-bold text-gray-900 mb-2">
                    {{ selectedCourse.courseTitle }}
                  </h3>
                  <p class="text-gray-600 mb-4">
                    {{ selectedCourse.description }}
                  </p>
                  <div class="flex items-center space-x-4">
                    <div class="flex items-center space-x-1">
                      <StarIcon class="w-5 h-5 text-yellow-400 fill-current" />
                      <span class="font-medium">{{
                        feedbackStore.getAverageRatingByCourse(selectedCourse.courseID) || "NEW"
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Instructor Section -->
              <div
                class="bg-gray-50 rounded-xl p-6"
                v-if="selectedCourse.instructor || selectedCourse.user"
              >
                <h4 class="text-lg font-semibold text-gray-900 mb-4">
                  Skill Provider
                </h4>

                <div class="flex items-center space-x-4">
                  <div class="flex items-center justify-between w-full">
                    <!-- Avatar and Info -->
                    <div class="flex items-center space-x-4">
                      <img
                        :src="
                          selectedCourse.instructor?.avatar ||
                          selectedCourse.user?.avatar
                            ? `http://localhost:5000/upload/avatar/${selectedCourse.user?.avatar}`
                            : ''
                        "
                        :alt="
                          selectedCourse.instructor?.name ||
                          selectedCourse.user?.name ||
                          'Instructor'
                        "
                        class="w-12 h-12 rounded-full border-2 border-gray-200"
                      />
                      <div>
                        <h5 class="font-semibold text-gray-900">
                          {{
                            selectedCourse.instructor?.username ||
                            selectedCourse.user.username ||
                            "Unknown Instructor"
                          }}
                        </h5>
                        <p class="text-gray-600">
                          {{
                            selectedCourse.instructor?.email ||
                            selectedCourse.user.email ||
                            "Professional Instructor"
                          }}
                        </p>
                      </div>
                    </div>
                    <!-- View Profile Button -->
                    <button
                      @click="
                        viewProviderProfile(
                          selectedCourse.instructor || selectedCourse.user
                        )
                      "
                      class="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg transition-colors duration-200 flex items-center space-x-2"
                    >
                      <EyeIcon class="w-5 h-5" />
                      <span class="hidden sm:inline">View Profile</span>
                    </button>
                  </div>
                </div>
              </div>
              <transition name="fade">
                <div
                  v-if="showProfileModal"
                  class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                  @click.self="closeProfileModal"
                >
                  <div
                    class="bg-white rounded-2xl shadow-2xl min-w-4xl max-w-md w-full p-6 min-h-[80vh] overflow-y-auto"
                  >
                    <div class="flex items-center justify-between mb-4">
                      <h2 class="text-2xl font-bold text-gray-900">
                        Provider Profile
                      </h2>
                      <button
                        @click="closeProfileModal"
                        class="text-gray-400 hover:text-gray-600"
                      >
                        <XIcon class="w-6 h-6" />
                      </button>
                    </div>
                    <div v-if="profileLoading" class="text-center py-8">
                      Loading profile...
                    </div>
                    <div
                      v-else-if="profileError"
                      class="text-center text-red-500 py-8"
                    >
                      {{ profileError }}
                    </div>
                    <div v-else-if="selectedProvider" class="space-y-6">
                      <div class="flex items-center space-x-4">
                        <img
                          :src="selectedProvider.avatarUrl"
                          :alt="selectedProvider.username"
                          class="w-16 h-16 rounded-full border border-gray-200"
                        />
                        <div>
                          <h3 class="text-xl font-semibold text-gray-900">
                            {{ selectedProvider.username }}
                          </h3>
                          <p class="text-gray-600">
                            {{ selectedProvider.profession }}
                          </p>
                        </div>
                      </div>
                      <p class="text-gray-700">{{ selectedProvider.bio }}</p>
                      <div>
                        <h4 class="font-semibold text-gray-900">
                          Skills & Expertise
                        </h4>
                        <ul
                          class="list-disc list-inside text-gray-700"
                          v-if="selectedProvider.skills.length"
                        >
                          <li
                            v-for="skill in selectedProvider.skills"
                            :key="skill"
                          >
                            {{ skill }}
                          </li>
                        </ul>
                        <div v-else class="text-gray-400">—</div>
                      </div>
                      <div>
                        <h4 class="font-semibold text-gray-900">
                          Education & Certifications
                        </h4>
                        <ul
                          class="list-disc list-inside text-gray-700"
                          v-if="selectedProvider.education.length"
                        >
                          <li
                            v-for="edu in selectedProvider.education"
                            :key="edu"
                          >
                            {{ edu }}
                          </li>
                        </ul>
                        <div v-else class="text-gray-400">—</div>
                      </div>
                      <div>
                        <h4 class="font-semibold text-gray-900">
                          Professional Experience
                        </h4>
                        <ul
                          class="list-disc list-inside text-gray-700"
                          v-if="selectedProvider.experience.length"
                        >
                          <li
                            v-for="exp in selectedProvider.experience"
                            :key="exp"
                          >
                            {{ exp }}
                          </li>
                        </ul>
                        <div v-else class="text-gray-400">—</div>
                      </div>
                    </div>
                  </div>
                </div>
              </transition>
              <!-- Stats -->
              <div class="grid grid-cols-3 gap-4">
                <div class="bg-blue-50 rounded-xl p-4 text-center">
                  <div class="text-2xl font-bold text-blue-600">
                    {{
                      enrollStore.getStudentCountByCourse(
                        selectedCourse.courseID
                      ) || 0
                    }}
                  </div>
                  <div class="text-blue-600 font-medium">Students</div>
                </div>
                <div class="bg-green-50 rounded-xl p-4 text-center">
                  <div class="text-2xl font-bold text-green-600">
                    {{ selectedCourse.lessons.length || 0 }}
                  </div>
                  <div class="text-green-600 font-medium">Lessons</div>
                </div>
              </div>
              <!-- Action Buttons -->
              <div
                class="flex justify-end space-x-4 pt-6 border-t border-gray-200"
              >
                <button
                  @click="closeDetailsModal"
                  class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Close
                </button>
                <button
                  @click="confirmEnroll(selectedCourse)"
                  class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Enroll Confirmation Modal -->
    <div
      v-if="showEnrollConfirmModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="showEnrollConfirmModal = false"
    >
      <div
        class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6"
      >
        <!-- Icon + Heading -->
        <div class="flex items-center space-x-4">
          <svg
            class="w-10 h-10 text-blue-600"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 12l2 2l4 -4m-2 -6a9 9 0 1 0 0 18a9 9 0 0 0 0 -18z"
            />
          </svg>
          <h2 class="text-xl font-bold text-gray-900">Confirm Enrollment</h2>
        </div>
        <!-- Confirmation Text -->
        <p class="text-gray-700 leading-relaxed">
          Are you sure you want to enroll in
          <strong class="text-gray-900">{{
            courseToEnroll?.courseTitle
          }}</strong
          >? This action will add the course to your learning dashboard.
        </p>
        <!-- Action Buttons -->
        <div class="flex justify-end space-x-3 pt-4">
          <button
            @click="showEnrollConfirmModal = false"
            class="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            @click="enrollConfirmedCourse"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import TopNavbar from "../../component/Sidebar.vue";
import { useCourseStore } from "../../store/useCourseStore";
import { useEnrollStore } from "../../store/useEnrollStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useLessonStore } from "../../store/useLessonStore";
import { useProgressStore } from "../../store/useProgressStore";
import { useFeedbackStore } from "../../store/useFeedbackStore";
import banner from "../../assets/coderus-media-and-entertainment-technology-trends-2021.jpg";
import {
  EyeIcon,
  SearchIcon,
  StarIcon,
  UsersIcon,
  ClockIcon,
  Grid as GridIcon,
  List as ListIcon,
  X as XIcon,
  Code, // For Programming
  Palette, // For Design
  Briefcase, // For Business
  Megaphone, // For Marketing
  BarChart2, // For Data Science
  Shield, // For Cybersecurity
  MoreHorizontal, // For Other
} from "lucide-vue-next";
import { fetchProviderProfileByUserIdAPI } from "../../api/provider";

const router = useRouter();
const courseStore = useCourseStore();
const enrollStore = useEnrollStore();
const authStore = useAuthStore();
const lessonStore = useLessonStore();
const progressStore = useProgressStore();
const feedbackStore = useFeedbackStore();

const categories = [
  { value: "", label: "All Categories" },
  { value: "programming", label: "Programming" },
  { value: "design", label: "Design" },
  { value: "business", label: "Business" },
  { value: "marketing", label: "Marketing" },
  { value: "data-science", label: "Data Science" },
  { value: "cybersecurity", label: "Cybersecurity" },
  { value: "other", label: "Other" },
];

const featuredCategories = [
  {
    value: "programming",
    label: "Programming",
    icon: Code,
    description: "Master coding languages & development.",
  },
  {
    value: "design",
    label: "Design",
    icon: Palette,
    description: "Create stunning visuals & user experiences.",
  },
  {
    value: "business",
    label: "Business",
    icon: Briefcase,
    description: "Develop entrepreneurial & management skills.",
  },
  {
    value: "data-science",
    label: "Data Science",
    icon: BarChart2,
    description: "Analyze data & build predictive models.",
  },
];

// Reactive data
const searchQuery = ref("");
const selectedCategory = ref("");
const sortBy = ref("newest");
const viewMode = ref("grid");
const currentPage = ref(1);
const coursesPerPage = 12;
const showDetailsModal = ref(false);
const showEnrollConfirmModal = ref(false);
const courseToEnroll = ref(null);
const selectedCourse = ref(null);
const showProfileModal = ref(false);
const selectedProvider = ref(null);
const profileLoading = ref(false);
const profileError = ref(null);

const viewProviderProfile = async (provider) => {
  showProfileModal.value = true;
  profileLoading.value = true;
  profileError.value = null;
  selectedProvider.value = null;
  try {
    // Call the API directly
    const res = await fetchProviderProfileByUserIdAPI(provider.userID);
    const profile = res.data || {};
    selectedProvider.value = {
      avatarUrl: provider.avatar
        ? `http://localhost:5000/upload/avatar/${provider.avatar}`
        : "",
      username: provider.username || provider.name || "Unknown Instructor",
      profession: provider.profession || "",
      bio: profile.bio || "",
      skills: profile.skills ? profile.skills.split(",") : [],
      education: profile.education ? profile.education.split(",") : [],
      experience: profile.experience ? profile.experience.split(",") : [],
    };
  } catch (err) {
    // If error, still show the modal with empty content
    selectedProvider.value = {
      avatarUrl: provider.avatar
        ? `http://localhost:5000/upload/avatar/${provider.avatar}`
        : "",
      username: provider.username || provider.name || "Unknown Instructor",
      profession: provider.profession || "",
      bio: "",
      skills: [],
      education: [],
      experience: [],
    };
    profileError.value = null; // Don't show error, just show empty content
  } finally {
    profileLoading.value = false;
  }
};

const closeProfileModal = () => {
  showProfileModal.value = false;
  selectedProvider.value = null;
};

// Computed properties
const filteredCourses = computed(() => {
  let courses = courseStore.courses.filter((course) => {
    const isPublished = course.courseStatus === "published";
    const isEnrolled = enrollStore.userEnrollments.some(
      (enrollment) => enrollment.courseID === course.courseID
    );
    return isPublished && !isEnrolled;
  });
  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    courses = courses.filter(
      (course) =>
        course.courseTitle.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        (course.instructor?.name || course.user?.name || "")
          .toLowerCase()
          .includes(query)
    );
  }

  // Apply category filter
  if (selectedCategory.value) {
    courses = courses.filter(
      (course) => course.category === selectedCategory.value
    );
  }
  // Apply sorting
  switch (sortBy.value) {
    case "popular":
      courses.sort((a, b) => (b.students || 0) - (a.students || 0));
      break;
    case "rating":
      courses.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case "newest":
    default:
      courses.sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
      break;
  }
  return courses.slice(0, currentPage.value * coursesPerPage);
});

const hasMoreCourses = computed(() => {
  const totalFiltered = courseStore.courses.filter((course) => {
    let matches = course.courseStatus === "published";
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      matches =
        matches &&
        (course.courseTitle.toLowerCase().includes(query) ||
          course.description.toLowerCase().includes(query) ||
          course.category.toLowerCase().includes(query) ||
          (course.instructor?.name || course.user?.name || "")
            .toLowerCase()
            .includes(query));
    }
    if (selectedCategory.value) {
      matches = matches && course.category === selectedCategory.value;
    }
    return matches;
  }).length;
  return totalFiltered > currentPage.value * coursesPerPage;
});

// Methods
const viewCourse = (course) => {
  selectedCourse.value = course;
  showDetailsModal.value = true;
};

const closeDetailsModal = () => {
  showDetailsModal.value = false;
  selectedCourse.value = null;
};

const confirmEnroll = (course) => {
  courseToEnroll.value = course;
  showEnrollConfirmModal.value = true;
};

const enrollConfirmedCourse = async () => {
  const payload = {
    userID: authStore.userID,
    courseID: courseToEnroll.value.courseID,
  };
  try {
    const response = await enrollStore.enrollInCourse(payload);
    console.log(response);
    await lessonStore.fetchLessonsByCourse(courseToEnroll.value.courseID);
    for (const lesson of lessonStore.lessons) {
      await progressStore.initLessonProgress(
        response.data.enrollmentID, // from backend
        courseToEnroll.value.courseID,
        lesson.lessonID,
        "not started"
      );
    }
    alert("Enrollment successful!");
    showEnrollConfirmModal.value = false;
    courseToEnroll.value = null;
  } catch (err) {
    console.error("Enroll error:", err);
    alert("Failed to enroll in the course.");
  }
};

const clearFilters = () => {
  searchQuery.value = "";
  selectedCategory.value = "";
  sortBy.value = "newest";
  currentPage.value = 1;
};

const loadMoreCourses = () => {
  currentPage.value++;
};

// Lifecycle
const fetchCoursesData = async () => {
  if (authStore.userID) {
    await Promise.all([
      enrollStore.fetchEnrollmentsByUser(authStore.userID),
      courseStore.fetchCourses(),
    ]);
  }
  await feedbackStore.fetchAllFeedbacks();
  for (const course of courseStore.courses) {
    await enrollStore.fetchEnrollmentsByCourseAdmin(course.courseID);
  }
};

onMounted(fetchCoursesData);
onUnmounted(() => {
  // Cleanup code if needed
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
button:focus {
  outline: none;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #f1f5f9; /* gray-100 */
  border-radius: 10px;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1; /* gray-300 */
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8; /* gray-400 */
}

/* Blob animation for header */
@keyframes blob {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  100% {
    transform: translate(0px, 0px) scale(1);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}
</style>
