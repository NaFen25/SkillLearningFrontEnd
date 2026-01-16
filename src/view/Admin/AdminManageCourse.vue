<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Top Navigation -->
    <TopNavbar />
    <!-- Main Content -->
    <div class="p-6">
      <div class="max-w-7xl mx-auto">
        <!-- Header Section -->
        <div class="mb-8 py-8">
          <div
            class="flex flex-col lg:flex-row lg:items-center lg:justify-between overflow-visible"
          >
            <div>
              <h1 class="text-4xl font-bold text-gray-900 mb-2">
                Admin Control Center
              </h1>
              <p class="text-lg text-gray-600">
                Advanced course management & analytics dashboard
              </p>
            </div>
          </div>
        </div>
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div
            class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 rounded-xl bg-blue-100">
                <BookOpenIcon class="h-8 w-8 text-blue-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ totalCourses }}
                </div>
                <div class="text-gray-500 font-medium">TOTAL COURSES</div>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 rounded-xl bg-yellow-100">
                <ClockIcon class="h-8 w-8 text-yellow-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ pendingCourses }}
                </div>
                <div class="text-gray-500 font-medium">PENDING REVIEW</div>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 rounded-xl bg-green-100">
                <CheckCircleIcon class="h-8 w-8 text-green-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ publishedCourses }}
                </div>
                <div class="text-gray-500 font-medium">PUBLISHED</div>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 rounded-xl bg-red-100">
                <XCircleIcon class="h-8 w-8 text-red-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ rejectedCourses }}
                </div>
                <div class="text-gray-500 font-medium">REJECTED</div>
              </div>
            </div>
          </div>
        </div>
        <!-- Filters and Search -->
        <div
          class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8"
        >
          <div
            class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4"
          >
            <div
              class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1"
            >
              <!-- Search -->
              <div class="relative flex-1">
                <SearchIcon
                  class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                />
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search courses, instructors..."
                  class="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500"
                />
              </div>
              <!-- Category Filter -->
              <select
                v-model="selectedCategory"
                class="px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-700"
              >
                <option value="">All Categories</option>  
                <option value="programming">Programming</option>
                <option value="design">Design</option>
                <option value="business">Business</option>
                <option value="marketing">Marketing</option>
                <option value="data-science">Data Science</option>
                <option value="cybersecurity">Cybersecurity</option>
                <option value="other">Other</option>
              </select>
              <!-- Status Filter -->
              <select
                v-model="selectedStatus"
                class="px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-700"
              >
                <option value="">All Status</option>
                <option value="published">Published</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <!-- View Toggle -->
            <div class="flex bg-gray-100 rounded-xl p-1">
              <button
                @click="viewMode = 'grid'"
                :class="[
                  'px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2',
                  viewMode === 'grid'
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-600 hover:text-gray-900',
                ]"
              >
                <GridIcon class="w-4 h-4" />
                <span>Grid</span>
              </button>
              <button
                @click="viewMode = 'table'"
                :class="[
                  'px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2',
                  viewMode === 'table'
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-600 hover:text-gray-900',
                ]"
              >
                <ListIcon class="w-4 h-4" />
                <span>Table</span>
              </button>
            </div>
          </div>
        </div>
        <!-- Courses Grid/List -->
        <div
          v-if="viewMode === 'grid'"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AdminCourseCard
            v-for="course in filteredCourses"
            :key="course.courseID"
            :course="course"
            @view-details="toResources(course)"
            @approve="approveCourse"
            @reject="rejectCourse"
            @suspend="suspendCourse"
            @edit="editCourse"
            @delete="deleteCourse"
          />
        </div>
        <!-- Table View -->
        <div
          v-else
          class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
        >
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Course
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Instructor
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Category
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Status
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Students
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Rating
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <AdminCourseListItem
                  v-for="course in filteredCourses"
                  :key="course.courseID"
                  :course="course"
                  @view-details="toResources(course)"
                  @approve="approveCourse"
                  @reject="rejectCourse"
                  @delete="deleteCourse"
                />
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <!-- Course Details Modal -->
      <div
        v-if="showDetailsModal"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        @click.self="closeModal"
      >
        <div
          class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div class="p-8">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-3xl font-bold text-gray-900">
                Course Review Terminal
              </h2>
              <button
                @click="closeModal"
                class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <XIcon class="w-6 h-6" />
              </button>
            </div>
            <div v-if="selectedCourse" class="space-y-8">
              <!-- Course Header -->
              <div class="flex items-start space-x-8">
                <img
                  :src="selectedCourse.courseImage"
                  :alt="selectedCourse.courseTitle"
                  class="w-40 h-40 rounded-2xl object-cover border-2 border-gray-200 shadow-md"
                />
                <div class="flex-1">
                  <h3 class="text-3xl font-bold text-gray-900 mb-4">
                    {{ selectedCourse.courseTitle }}
                  </h3>
                  <p class="text-lg text-gray-600 mb-6">
                    {{ selectedCourse.description }}
                  </p>
                  <div class="flex items-center space-x-6">
                    <span
                      :class="[
                        'px-4 py-2 rounded-full text-sm font-medium border',
                        getStatusColor(selectedCourse.courseStatus),
                      ]"
                    >
                      {{ selectedCourse.courseStatus.toUpperCase() }}
                    </span>
                    <div class="flex items-center space-x-2">
                      <StarIcon class="w-6 h-6 text-yellow-400 fill-current" />
                      <span class="text-xl font-semibold text-gray-700">{{
                        selectedCourse.rating || "NEW"
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Instructor Section -->
              <div class="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <h4 class="text-xl font-bold text-gray-900 mb-4">
                  Skill Provider Data
                </h4>
                <div class="flex items-center space-x-6">
                  <img
                    :src="selectedCourse.user.avatar"
                    :alt="selectedCourse.user.name"
                    class="w-16 h-16 rounded-full border-4 border-gray-200 shadow-md"
                  />
                  <div>
                    <h5 class="text-xl font-bold text-gray-900">
                      {{ selectedCourse.user.name }}
                    </h5>
                    <p class="text-gray-600">
                      {{ selectedCourse.user.email }}
                    </p>
                    <p class="text-gray-500 mt-2">
                      {{
                        selectedCourse.instructor.bio ||
                        "Professional Instructor"
                      }}
                    </p>
                  </div>
                </div>
              </div>
              <!-- Stats Grid -->
              <div class="grid grid-cols-3 gap-6">
                <div
                  class="bg-blue-50 rounded-2xl p-6 border border-blue-200 text-center"
                >
                  <div class="text-3xl font-bold text-blue-600">
                    {{ selectedCourse.students }}
                  </div>
                  <div class="text-blue-600 font-medium">STUDENTS</div>
                </div>
                <div
                  class="bg-green-50 rounded-2xl p-6 border border-green-200 text-center"
                >
                  <div class="text-3xl font-bold text-green-600">
                    {{ selectedCourse.lessons || 12 }}
                  </div>
                  <div class="text-green-600 font-medium">LESSONS</div>
                </div>
                <div
                  class="bg-purple-50 rounded-2xl p-6 border border-purple-200 text-center"
                >
                  <div class="text-3xl font-bold text-purple-600">
                    {{ selectedCourse.duration || "8W" }}
                  </div>
                  <div class="text-purple-600 font-medium">DURATION</div>
                </div>
              </div>
              <!-- Action Buttons -->
              <div
                class="flex justify-end space-x-4 pt-6 border-t border-gray-200"
              >
                <button
                  v-if="selectedCourse.courseStatus === 'pending'"
                  @click="rejectCourse(selectedCourse.courseID)"
                  class="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-all duration-300 shadow-md"
                >
                  Reject Course
                </button>
                <button
                  v-if="selectedCourse.courseStatus === 'pending'"
                  @click="approveCourse(selectedCourse.courseID)"
                  class="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium transition-all duration-300 shadow-md"
                >
                  Approve Course
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Create/Edit Course Modal -->
      <div
        v-if="showCreateModal || showEditModal"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        @click.self="closeModal"
      >
        <div
          class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div class="p-8">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-3xl font-bold text-gray-900">
                {{ showEditModal ? "Edit Course" : "Create New Course" }}
              </h2>
              <button
                @click="closeModal"
                class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <XIcon class="w-6 h-6" />
              </button>
            </div>
            <form @submit.prevent="saveCourse" class="space-y-6">
              <!-- Course Title -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Course Title</label
                >
                <input
                  v-model="courseForm.courseTitle"
                  type="text"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500"
                  placeholder="Enter course title"
                />
              </div>
              <!-- Course Description -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Description</label
                >
                <textarea
                  v-model="courseForm.description"
                  rows="4"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500"
                  placeholder="Enter course description"
                ></textarea>
              </div>
              <!-- Course Details Grid -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Category -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Category</label
                  >
                  <select
                    v-model="courseForm.category"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-700"
                  >
                    <option value="">Select Category</option>
                    <option value="programming">Programming</option>
                    <option value="design">Design</option>
                    <option value="business">Business</option>
                    <option value="marketing">Marketing</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <!-- Price -->
                <div>
                  <input
                    v-model="courseForm.price"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500"
                    placeholder="0.00"
                  />
                </div>
                <!-- Status -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Status</label
                  >
                  <select
                    v-model="courseForm.courseStatus"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-gray-700"
                  >
                    <option value="pending">Pending</option>
                    <option value="published">Published</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
              <!-- Course Image -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Course Image</label
                >
                <div
                  class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-gray-400 hover:bg-gray-50 transition-colors duration-300"
                >
                  <UploadIcon class="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p class="text-gray-600 mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p class="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  <input
                    type="file"
                    accept="image/*"
                    class="hidden"
                    @change="handleImageUpload"
                  />
                </div>
              </div>
              <!-- Action Buttons -->
              <div
                class="flex justify-end space-x-4 pt-6 border-t border-gray-200"
              >
                <button
                  type="button"
                  @click="closeModal"
                  class="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="px-6 py-3 bg-black hover:bg-gray-800 text-white rounded-xl font-medium transition-colors duration-200"
                >
                  {{ showEditModal ? "Update Course" : "Create Course" }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Reactive data
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import AdminCourseCard from "../../component/AdminCourseCard.vue";
import AdminCourseListItem from "../../component/AdminCourseListItem.vue";
import { useCourseStore } from "../../store/useCourseStore";
import { useAuthStore } from "../../store/useAuthStore";
import TopNavbar from "../../component/Sidebar.vue";
import { useEnrollStore } from "../../store/useEnrollStore";
import { useFeedbackStore } from "../../store/useFeedbackStore";
import {
  SearchIcon,
  GridIcon,
  ListIcon,
  PlusIcon,
  BookOpenIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "lucide-vue-next";

const auth = useAuthStore();
const courseStore = useCourseStore();
const router = useRouter();
const enrollStore = useEnrollStore();
const feedbackStore = useFeedbackStore();

const showCreateModal = ref(false);
const showEditModal = ref(false);
const showDetailsModal = ref(false);
const viewMode = ref("grid");
const searchQuery = ref("");
const selectedCategory = ref("");
const selectedStatus = ref("");

const courseForm = ref({
  courseID: null,
  userID: "",
  roleID: null,
  courseTitle: "",
  description: "",
  category: "",
  price: null,
  courseStatus: "draft",
  courseImage: "/placeholder.svg?height=200&width=300",
});

const totalCourses = computed(
  () =>
    courseStore.courses.filter((course) => course.courseStatus !== "draft")
      .length
);

const pendingCourses = computed(
  () =>
    courseStore.courses.filter((course) => course.courseStatus === "pending")
      .length
);

const publishedCourses = computed(
  () =>
    courseStore.courses.filter((course) => course.courseStatus === "published")
      .length
);

const rejectedCourses = computed(
  () =>
    courseStore.courses.filter((course) => course.courseStatus === "rejected")
      .length
);

const filteredCourses = computed(() => {
  return courseStore.courses
    .filter((course) => course.courseStatus !== "draft") // Exclude drafts first
    .filter((course) => {
      const matchesSearch =
        course.courseTitle
          .toLowerCase()
          .includes(searchQuery.value.toLowerCase()) ||
        course.description
          .toLowerCase()
          .includes(searchQuery.value.toLowerCase()) ||
        course.instructor?.name
          ?.toLowerCase()
          ?.includes(searchQuery.value.toLowerCase()) ||
        "";

      const matchesCategory =
        !selectedCategory.value || course.category === selectedCategory.value;
      const matchesStatus =
        !selectedStatus.value || course.courseStatus === selectedStatus.value;

      return matchesSearch && matchesCategory && matchesStatus;
    });
});

const editCourse = (course) => {
  courseForm.value = { ...course };
  showEditModal.value = true;
};

const deleteCourse = async (courseId) => {
  if (confirm("Are you sure you want to delete this course?")) {
    try {
      await courseStore.deleteCourse(courseId);
    } catch (error) {
      alert("Failed to delete course. Please try again.");
    }
  }
};

const createCourse = async () => {
  const payload = {
    userID: auth.userID,
    roleID: auth.roleID,
    courseTitle: courseForm.value.courseTitle,
    description: courseForm.value.description,
    category: courseForm.value.category,
    price: courseForm.value.price,
    courseStatus: courseForm.value.courseStatus,
    courseImage: courseForm.value.courseImage,
  };
  await courseStore.createCourse(payload);
  closeModal();
};

const updateCourse = async () => {
  const payload = {
    courseTitle: courseForm.value.courseTitle,
    description: courseForm.value.description,
    category: courseForm.value.category,
    price: courseForm.value.price,
    courseStatus: courseForm.value.courseStatus,
    courseImage: courseForm.value.courseImage,
  };
  await courseStore.updateCourse(courseForm.value.courseID, payload);
  closeModal();
};

const saveCourse = async () => {
  try {
    if (showEditModal.value) {
      await updateCourse();
    } else {
      await createCourse();
    }
  } catch (err) {
    alert(`Failed to save course: ${err.message}`);
  }
};

const closeModal = () => {
  showCreateModal.value = false;
  showEditModal.value = false;
  showDetailsModal.value = false;
  courseForm.value = {
    courseID: null,
    courseTitle: "",
    description: "",
    category: "",
    price: "",
    courseStatus: "draft",
    courseImage: "/placeholder.svg?height=200&width=300",
  };
};

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    courseForm.value.image = "/placeholder.svg?height=200&width=300";
  }
};

const toResources = (course) => {
  router.push({
    name: "AdminManageResource",
    params: {
      courseID: course.courseID,
      courseTitle: course.courseTitle,
    },
  });
};

onMounted(async () => {
  await feedbackStore.fetchAllFeedbacks();
  await courseStore.fetchCourses();
  for (const course of courseStore.courses) {
    await enrollStore.fetchEnrollmentsByCourseAdmin(course.courseID);
  }
  console.log(courseStore.courses);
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
