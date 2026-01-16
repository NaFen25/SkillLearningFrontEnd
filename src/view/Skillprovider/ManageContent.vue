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
                Course Management
              </h1>
              <p class="text-lg text-gray-600">
                Create, edit, and manage your courses
              </p>
            </div>
            <div class="mt-4 lg:mt-0">
              <button
                @click="showCreateModal = true"
                class="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium shadow-md transition-colors duration-200 flex items-center space-x-2"
              >
                <PlusIcon class="w-5 h-5" />
                <span>Create New Course</span>
              </button>
            </div>
          </div>
        </div>
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div
            class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center">
              <div class="p-3 rounded-xl bg-blue-500">
                <BookOpenIcon class="h-8 w-8 text-white" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-gray-900">
                  Total Courses
                </h3>
                <p class="text-3xl font-bold text-blue-600">
                  {{ courseStore.courses.length }}
                </p>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center">
              <div class="p-3 rounded-xl bg-green-500">
                <UsersIcon class="h-8 w-8 text-white" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-gray-900">
                  Total Students
                </h3>
                <p class="text-3xl font-bold text-green-600">
                  {{ totalEnrollments }}
                </p>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center">
              <div class="p-3 rounded-xl bg-purple-500">
                <StarIcon class="h-8 w-8 text-white" />
              </div>
              <div class="ml-4">
                <h3 class="text-lg font-semibold text-gray-900">Avg Rating</h3>
                <p class="text-3xl font-bold text-purple-600">
                  {{ !averageRating || isNaN(averageRating) ? 0 : averageRating }}
                </p>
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
                  placeholder="Search courses..."
                  class="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                />
              </div>
              <!-- Category Filter -->
              <select
                v-model="selectedCategory"
                class="px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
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
                class="px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              >
                <option value="">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="pending">Pending Review</option>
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
                @click="viewMode = 'list'"
                :class="[
                  'px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2',
                  viewMode === 'list'
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-600 hover:text-gray-900',
                ]"
              >
                <ListIcon class="w-4 h-4" />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>
        <!-- Courses Grid/List -->
        <div
          v-if="viewMode === 'grid'"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <CourseCard
            v-for="course in filteredCourses"
            :key="course.courseID"
            :course="course"
            @click="toCourseResources(course)"
            @edit="editCourse"
            @delete="deleteCourse"
          />
        </div>
        <!-- List View -->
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
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <!-- Course List Item Component -->
                <CourseListItem
                  v-for="course in filteredCourses"
                  :key="course.courseID"
                  :course="course"
                  @click="toCourseResources(course)"
                  @edit="editCourse"
                  @delete="deleteCourse"
                />
              </tbody>
            </table>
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
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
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
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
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
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                >
                  <option value="">Select Category</option>
                  <option value="programming">Programming</option>
                  <option value="design">Design</option>
                  <option value="business">Business</option>
                  <option value="marketing">Marketing</option>
                  <option value="data-science">Data Science</option>
                  <option value="cybersecurity">Cybersecurity</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <!-- Price -->
              <!-- Status -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Status</label
                >
                <select
                  v-model="courseForm.courseStatus"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                >
                  <option value="draft">Draft</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>
            <!-- Course Image -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Course Image</label
              >
              <div
                class="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-gray-400 hover:bg-gray-50 transition-colors duration-300"
                @click="triggerFileInput"
              >
                <UploadIcon class="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p class="text-gray-600 mb-2">
                  Click to upload or drag and drop
                </p>
                <p class="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
              </div>
              <input
                ref="fileInputRef"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleImageUpload"
              />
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
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import CourseCard from "../../component/CourseCard.vue";
import CourseListItem from "../../component/CourseListItem.vue";
import { useCourseStore } from "../../store/useCourseStore";
import TopNavbar from "../../component/Sidebar.vue";
import { useAuthStore } from "../../store/useAuthStore";
import { useFeedbackStore } from "../../store/useFeedbackStore";
import { useEnrollStore } from "../../store/useEnrollStore";
import {
  PlusIcon,
  BookOpenIcon,
  UsersIcon,
  StarIcon,
  TrendingUpIcon,
  SearchIcon,
  GridIcon,
  ListIcon,
  EditIcon,
  TrashIcon,
  ClockIcon,
  XIcon,
  UploadIcon,
} from "lucide-vue-next";

const enrollStore = useEnrollStore();
const auth = useAuthStore();
const courseStore = useCourseStore();
const router = useRouter();
const feedBackStore = useFeedbackStore();

// Reactive data
const showCreateModal = ref(false);
const showEditModal = ref(false);
const viewMode = ref("grid");
const searchQuery = ref("");
const selectedCategory = ref("");
const selectedStatus = ref("");
const averageRating = ref(0);
const totalStudents = ref(0);
const uploadedFile = ref(null);
const fileInputRef = ref(null);

const triggerFileInput = () => {
  fileInputRef.value?.click();
};

// Course form data
const courseForm = ref({
  courseID: null,
  userID: "",
  roleID: null,
  courseTitle: "",
  description: "",
  category: "",
  price: null,
  courseStatus: "draft",
});

// Computed properties
const filteredCourses = computed(() => {
  return courseStore.courses.filter((course) => {
    const matchesSearch =
      course.courseTitle
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase()) ||
      course.description
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase());
    const matchesCategory =
      !selectedCategory.value || course.category === selectedCategory.value;
    const matchesStatus =
      !selectedStatus.value || course.courseStatus === selectedStatus.value;
    return matchesSearch && matchesCategory && matchesStatus;
  });
});

// Methods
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
    courseStatus: courseForm.value.courseStatus,
  };
  console.log(payload, fileInputRef.value?.files[0]);
  await courseStore.createCourse(payload, fileInputRef.value?.files[0]);
  await courseStore.fetchCoursesByUserID(auth.user.id);
  closeModal();
};

const updateCourse = async () => {
  const payload = {
    courseTitle: courseForm.value.courseTitle,
    description: courseForm.value.description,
    category: courseForm.value.category,
    courseStatus: courseForm.value.courseStatus,
  };

  const file = fileInputRef.value?.files[0] || null;

  await courseStore.updateCourse(courseForm.value.courseID, payload, file);
  await courseStore.fetchCoursesByUserID(auth.user.id); // Pass the file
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
    uploadedFile.value = file;
    courseForm.value.courseImage = URL.createObjectURL(file); // optional preview
  }
};

const toCourseResources = (course) => {
  router.push({
    name: "ManageCourseResource",
    params: {
      courseID: course.courseID
    },
  });
};

const totalEnrollments = ref(0);
import { fetchCourseEnrollmentsAPI } from "../../api/enroll";

const loading = ref(true);

onMounted(async () => {
  loading.value = true;
  await courseStore.fetchCoursesByUserID(auth.userID);
  await feedBackStore.fetchAllFeedbacks();

  const myCourseIDs = courseStore.courses.map((c) => c.courseID);

  const myFeedbacks = feedBackStore.feedbacks.filter(
    (f) => myCourseIDs.includes(f.courseID) && f.courseRating
  );
  const totalRating = myFeedbacks.reduce(
    (sum, f) => sum + Number(f.courseRating),
    0
  );
  averageRating.value = (totalRating / myFeedbacks.length).toFixed(1);
  let total = 0;
  for (const courseID of myCourseIDs) {
    try {
      const res = await fetchCourseEnrollmentsAPI(courseID);
      total += res.data.length; // Assuming the API returns an array of enrollments
    } catch (err) {
      console.error(`Failed to fetch enrollments for course ${courseID}`, err);
    }
  }

  totalEnrollments.value = total;
  loading.value = false;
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

/* Enhanced transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* Modern focus states */
input:focus,
select:focus,
textarea:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3); /* Blue-500 with opacity */
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9; /* Light gray for track */
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1; /* Gray-300 for thumb */
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8; /* Gray-400 on hover */
}
</style>
