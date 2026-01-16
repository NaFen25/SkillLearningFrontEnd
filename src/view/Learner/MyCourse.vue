<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <!-- Hero Header -->
    <div
      class="bg-gradient-to-br from-gray-50 to-gray-100 border-b border-gray-200"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="text-center">
          <div
            class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full mb-6 shadow-xl animate-bounce-slow"
          >
            <BookOpenIcon class="w-10 h-10 text-white" />
          </div>
          <h1 class="text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            My Learning Hub
          </h1>
          <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Your personal collection of enrolled courses and learning materials.
            Continue your journey to master new skills!
          </p>
          <!-- Search Bar -->
          <div class="relative max-w-xl mx-auto">
            <div
              class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
            >
              <SearchIcon class="h-5 w-5 text-gray-400" />
            </div>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search your courses..."
              class="block w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-full focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200 bg-white shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Quick Stats -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div
          class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <div class="flex items-center justify-between">
            <div>
              <p
                class="text-sm font-semibold text-gray-500 uppercase tracking-wide"
              >
                Total Courses
              </p>
              <p class="text-3xl font-bold text-gray-900 mt-1">
                {{ totalEnrolled }}
              </p>
            </div>
            <div class="p-3 bg-green-100 rounded-xl">
              <BookOpenIcon class="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div
          class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <div class="flex items-center justify-between">
            <div>
              <p
                class="text-sm font-semibold text-gray-500 uppercase tracking-wide"
              >
                Categories
              </p>
              <p class="text-3xl font-bold text-gray-900 mt-1">
                {{ uniqueCategories }}
              </p>
            </div>
            <div class="p-3 bg-green-100 rounded-xl">
              <TagIcon class="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div
          class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <div class="flex items-center justify-between">
            <div>
              <p
                class="text-sm font-semibold text-gray-500 uppercase tracking-wide"
              >
                Instructors
              </p>
              <p class="text-3xl font-bold text-gray-900 mt-1">
                {{ uniqueInstructors }}
              </p>
            </div>
            <div class="p-3 bg-green-100 rounded-xl">
              <UsersIcon class="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>
      <!-- Filters -->
      <div
        class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8"
      >
        <div
          class="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0"
        >
          <!-- Category Filters -->
          <div class="flex flex-wrap gap-3">
            <button
              v-for="category in categoryFilters"
              :key="category.value"
              @click="
                selectedCategory =
                  selectedCategory === category.value ? '' : category.value
              "
              :class="[
                'px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 border-2',
                selectedCategory === category.value
                  ? 'bg-black text-white shadow-md'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50',
              ]"
            >
              {{ category.label }}
            </button>
          </div>
          <!-- Sort and View Controls -->
          <div class="flex items-center space-x-4">
            <select
              v-model="sortBy"
              class="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-green-500/20 focus:border-green-500 bg-white text-gray-700 font-medium"
            >
              <option value="recent">Recently Added</option>
              <option value="alphabetical">A-Z</option>
            </select>
            <div class="flex bg-gray-50 rounded-xl p-1">
              <button
                @click="viewMode = 'grid'"
                :class="[
                  'p-3 rounded-lg transition-all duration-200',
                  viewMode === 'grid'
                    ? 'bg-white text-green-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700',
                ]"
              >
                <GridIcon class="w-5 h-5" />
              </button>
              <button
                @click="viewMode = 'list'"
                :class="[
                  'p-3 rounded-lg transition-all duration-200',
                  viewMode === 'list'
                    ? 'bg-white text-green-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700',
                ]"
              >
                <ListIcon class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <!-- Loading State -->
      <div
        v-if="enrollStore.loading || courseStore.loading"
        class="text-center py-20"
      >
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-6 animate-pulse"
        >
          <BookOpenIcon class="w-8 h-8 text-white" />
        </div>
        <p class="text-xl text-gray-600">Loading your courses...</p>
      </div>
      <!-- Courses Grid/List -->
      <div v-else-if="filteredEnrolledCourses.length > 0">
        <!-- Grid View -->
        <div
          v-if="viewMode === 'grid'"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <div
            v-for="enrollment in filteredEnrolledCourses"
            :key="enrollment.enrollmentID"
            class="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <!-- Course Image -->
            <div class="relative overflow-hidden h-48">
              <img
                :src="
                  enrollment.course?.courseImage
                    ? `http://localhost:5000/upload/course-image/${enrollment.course?.courseImage}`
                    : ''
                "
                :alt="enrollment.course?.courseTitle"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
              ></div>
              <!-- Price Badge -->
              <div class="absolute top-4 right-4"></div>
              <!-- Category Badge -->
              <div class="absolute bottom-4 left-4">
                <span
                  class="bg-black text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide"
                >
                  {{ enrollment.course?.category }}
                </span>
              </div>
            </div>
            <!-- Course Content -->
            <div class="p-6">
              <h3
                class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-green-600 transition-colors"
              >
                {{ enrollment.course?.courseTitle }}
              </h3>
              <p class="text-gray-600 text-sm mb-4 line-clamp-3">
                {{ enrollment.course?.description }}
              </p>
              <!-- Progress Section -->
              <div class="mb-4">
                <div class="flex justify-between text-sm text-gray-600 mb-1">
                  <span class="font-medium">Progress</span>
                  <span class="font-bold text-black"
                    >{{ enrollment.progressPercentage || 0 }}%</span
                  >
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div
                    class="bg-black h-2 rounded-full transition-all duration-300"
                    :style="{ width: `${enrollment.progressPercentage}%` }"
                  ></div>
                </div>
              </div>
              <!-- Instructor -->
              <div
                class="flex items-center mb-6"
                v-if="enrollment.course?.instructor || enrollment.course?.user"
              >
                <img
                  :src="
                    enrollment.course?.instructor?.avatar ||
                    enrollment.course?.user?.avatar
                      ? `http://localhost:5000/upload/avatar/${enrollment.course?.user?.avatar}`
                      : ''
                  "
                  :alt="
                    enrollment.course?.instructor?.username ||
                    enrollment.course?.user?.username ||
                    'Instructor'
                  "
                  class="w-10 h-10 rounded-full mr-3 border-2 border-gray-200"
                />
                <div>
                  <p class="text-sm font-semibold text-gray-900">
                    {{
                      enrollment.course?.instructor?.username ||
                      enrollment.course?.user?.username ||
                      "Unknown Instructor"
                    }}
                  </p>
                  <p class="text-xs text-gray-500">Skill Provider</p>
                </div>
              </div>
              <!-- Course Stats -->
              <div
                class="flex items-center justify-between text-sm text-gray-500 mb-6"
              >
                <div class="flex items-center space-x-1">
                  <StarIcon class="w-4 h-4 text-yellow-400 fill-current" />
                  <span class="font-medium">{{
                    feedbackStore.getAverageRatingByCourse(
                      enrollment.course.courseID
                    ) || "NEW"
                  }}</span>
                </div>
                <div class="flex items-center space-x-1">
                  <UsersIcon class="w-4 h-4" />
                  <span
                    >{{
                      enrollStore.getStudentCountByCourse(
                        enrollment.course.courseID
                      )
                    }}
                    students</span
                  >
                </div>
              </div>
              <!-- Actions -->
              <div class="space-y-3">
                <button
                  @click="startLearning(enrollment)"
                  class="w-full bg-black hover:bg-green-600 text-white py-3 px-4 rounded-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Start Learning
                </button>
                <button
                  @click="viewCourseDetails(enrollment.course)"
                  class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-xl font-semibold transition-all duration-200"
                >
                  Course Details
                </button>
              </div>
            </div>
          </div>
        </div>
        <!-- List View -->
        <div v-else class="space-y-6">
          <div
            v-for="enrollment in filteredEnrolledCourses"
            :key="enrollment.enrollmentID"
            class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div class="flex flex-col sm:flex-row">
              <!-- Course Image -->
              <div class="w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
                <img
                  :src="
                    enrollment.course?.courseImage
                      ? `http://localhost:5000/upload/course-image/${enrollment.course?.courseImage}`
                      : ''
                  "
                  :alt="enrollment.course?.courseTitle"
                  class="w-full h-full object-cover"
                />
              </div>
              <!-- Course Content -->
              <div class="flex-1 p-6">
                <div class="flex justify-between items-start mb-4">
                  <div class="flex-1">
                    <h3 class="text-xl font-bold text-gray-900 mb-2">
                      {{ enrollment.course?.courseTitle }}
                    </h3>
                    <p class="text-gray-600 text-sm line-clamp-2">
                      {{ enrollment.course?.description }}
                    </p>
                  </div>
                  <div class="ml-6 text-right">
                    <p class="text-xs text-gray-500 mt-1">Course Value</p>
                  </div>
                </div>
                <div
                  class="flex flex-col sm:flex-row sm:items-center sm:justify-between"
                >
                  <div
                    class="flex items-center space-x-6 text-sm text-gray-500 mb-4 sm:mb-0"
                  >
                    <div class="flex items-center space-x-1">
                      <StarIcon class="w-4 h-4 text-yellow-400 fill-current" />
                      <span>{{ enrollment.course?.rating || "NEW" }}</span>
                    </div>
                    <div class="flex items-center space-x-1">
                      <UsersIcon class="w-4 h-4" />
                      <span>{{
                        (enrollment.course?.students || 0).toLocaleString()
                      }}</span>
                    </div>
                    <div class="flex items-center space-x-1">
                      <TagIcon class="w-4 h-4" />
                      <span class="capitalize">{{
                        enrollment.course?.category
                      }}</span>
                    </div>
                  </div>
                  <div class="flex space-x-3">
                    <button
                      @click="viewCourseDetails(enrollment.course)"
                      class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors duration-200"
                    >
                      Details
                    </button>
                    <button
                      @click="startLearning(enrollment)"
                      class="px-6 py-2 bg-black hover:bg-green-600 text-white rounded-lg font-semibold transition-all duration-200"
                    >
                      Start Learning
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Empty State -->
      <div v-else class="text-center py-20">
        <div
          class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full mb-8"
        >
          <BookOpenIcon class="w-12 h-12 text-gray-400" />
        </div>
        <h3 class="text-3xl font-bold text-gray-900 mb-4">
          {{
            searchQuery || selectedCategory
              ? "No courses match your filters"
              : "No enrolled courses yet"
          }}
        </h3>
        <p class="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          {{
            searchQuery || selectedCategory
              ? "Try adjusting your search or filter criteria."
              : "Start your learning journey by exploring our course catalog."
          }}
        </p>
        <div class="flex justify-center space-x-4">
          <button
            v-if="searchQuery || selectedCategory"
            @click="clearFilters"
            class="px-8 py-4 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-semibold transition-colors duration-200"
          >
            Clear Filters
          </button>
          <button
            @click="goToExplore"
            class="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-all duration-200 shadow-md"
          >
            Explore Courses
          </button>
        </div>
      </div>
    </div>
    <!-- Course Details Modal -->
    <div
      v-if="showDetailsModal"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="closeDetailsModal"
    >
      <div class="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="bg-white rounded-3xl shadow-2xl">
          <div class="p-8">
            <div class="flex items-center justify-between mb-8">
              <h2 class="text-3xl font-bold text-gray-900">Course Overview</h2>
              <button
                @click="closeDetailsModal"
                class="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-200"
              >
                <XIcon class="w-6 h-6" />
              </button>
            </div>
            <div v-if="selectedCourse" class="space-y-8">
              <!-- Course Header -->
              <div
                class="flex flex-col sm:flex-row items-start space-y-6 sm:space-y-0 sm:space-x-8"
              >
                <div class="relative flex-shrink-0">
                  <img
                    :src="
                      selectedCourse.courseImage
                        ? `http://localhost:5000/upload/course-image/${selectedCourse.courseImage}`
                        : ''
                    "
                    :alt="selectedCourse.courseTitle"
                    class="w-40 h-40 rounded-2xl object-cover shadow-lg"
                  />
                </div>
                <div class="flex-1">
                  <h3 class="text-3xl font-bold text-gray-900 mb-4">
                    {{ selectedCourse.courseTitle }}
                  </h3>
                  <p class="text-lg text-gray-600 mb-6 leading-relaxed">
                    {{ selectedCourse.description }}
                  </p>
                  <div class="flex items-center space-x-6">
                    <div class="flex items-center space-x-2">
                      <StarIcon class="w-6 h-6 text-yellow-400 fill-current" />
                      <span class="text-xl font-bold text-gray-900">{{
                        feedbackStore.getAverageRatingByCourse(selectedCourse.courseID) || "NEW"
                      }}</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <UsersIcon class="w-6 h-6 text-green-500" />
                      <span class="text-lg font-semibold text-gray-700"
                        >{{
                      enrollStore.getStudentCountByCourse(
                        selectedCourse.courseID
                      ) || 0
                    }}
                        students</span
                      >
                    </div>
                  </div>
                </div>
              </div>
              <!-- Instructor Section -->
              <div
                class="bg-gray-50 rounded-2xl p-6"
                v-if="selectedCourse.instructor || selectedCourse.user"
              >
                <h4 class="text-xl font-bold text-gray-900 mb-4">
                  Meet Your Instructor
                </h4>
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
                    class="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                  />
                  <div>
                    <h5 class="text-xl font-bold text-gray-900">
                      {{
                        selectedCourse.instructor?.name ||
                        selectedCourse.user?.username ||
                        "Unknown Instructor"
                      }}
                    </h5>
                    <p class="text-gray-600">
                      {{
                        selectedCourse.instructor?.email ||
                        selectedCourse.user?.email ||
                        "Professional Instructor"
                      }}
                    </p>
                  </div>
                </div>
              </div>
              <!-- Action Buttons -->
              <div
                class="flex justify-end space-x-4 pt-6 border-t border-gray-200"
              >
                <button
                  @click="closeDetailsModal"
                  class="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors duration-200"
                >
                  Close
                </button>
                <button
                  @click="startLearningFromModal"
                  class="px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-all duration-200 shadow-md"
                >
                  Start Learning
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import TopNavbar from "../../component/Sidebar.vue";
import { useCourseStore } from "../../store/useCourseStore";
import { useEnrollStore } from "../../store/useEnrollStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useProgressStore } from "../../store/useProgressStore";
import { useFeedbackStore } from "../../store/useFeedbackStore";
import {
  SearchIcon,
  StarIcon,
  ClockIcon,
  Grid as GridIcon,
  List as ListIcon,
  X as XIcon,
  BookOpenIcon,
  UsersIcon,
  TagIcon,
  DollarSignIcon,
} from "lucide-vue-next";

const router = useRouter();
const courseStore = useCourseStore();
const enrollStore = useEnrollStore();
const authStore = useAuthStore();
const progressStore = useProgressStore();
const feedbackStore = useFeedbackStore();

// Reactive data
const searchQuery = ref("");
const selectedCategory = ref("");
const sortBy = ref("recent");
const viewMode = ref("grid");
const showDetailsModal = ref(false);
const selectedCourse = ref(null);

// Computed properties
const enrolledCoursesWithDetails = computed(() => {
  return enrollStore.userEnrollments.map((enrollment) => {
    const course = courseStore.courses.find(
      (c) => c.courseID === enrollment.courseID
    );
    const progressData = progressStore.progress.filter(
      (p) => p.enrollmentID === enrollment.enrollmentID
    );
    const totalLessons = progressData.length;
    const completedLessons = progressData.filter(
      (p) => p.status === "completed"
    ).length;
    const progressPercentage =
      totalLessons === 0
        ? 0
        : Math.round((completedLessons / totalLessons) * 100);
    return {
      ...enrollment,
      course: course || {},
      progressPercentage,
    };
  });
});

const categoryFilters = computed(() => {
  const categories = new Set([""]);
  enrolledCoursesWithDetails.value.forEach((enrollment) => {
    if (enrollment.course?.category) {
      categories.add(enrollment.course.category);
    }
  });
  return Array.from(categories).map((cat) => ({
    value: cat,
    label:
      cat === ""
        ? "All Categories"
        : cat.charAt(0).toUpperCase() + cat.slice(1),
  }));
});

const filteredEnrolledCourses = computed(() => {
  let courses = enrolledCoursesWithDetails.value;
  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    courses = courses.filter(
      (enrollment) =>
        enrollment.course?.courseTitle?.toLowerCase().includes(query) ||
        enrollment.course?.description?.toLowerCase().includes(query) ||
        enrollment.course?.category?.toLowerCase().includes(query)
    );
  }
  // Apply category filter
  if (selectedCategory.value) {
    courses = courses.filter(
      (enrollment) => enrollment.course?.category === selectedCategory.value
    );
  }
  // Apply sorting
  switch (sortBy.value) {
    case "alphabetical":
      courses.sort((a, b) =>
        (a.course?.courseTitle || "").localeCompare(b.course?.courseTitle || "")
      );
      break;
    case "recent":
    default:
      courses.sort((a, b) => (b.enrollmentID || 0) - (a.enrollmentID || 0));
      break;
  }
  return courses;
});

const totalEnrolled = computed(() => enrollStore.userEnrollments.length);

const uniqueCategories = computed(() => {
  const categories = new Set();
  enrolledCoursesWithDetails.value.forEach((enrollment) => {
    if (enrollment.course?.category) {
      categories.add(enrollment.course.category);
    }
  });
  return categories.size;
});

const uniqueInstructors = computed(() => {
  const instructors = new Set();
  enrolledCoursesWithDetails.value.forEach((enrollment) => {
    const instructorName =
      enrollment.course?.instructor?.name || enrollment.course?.user?.username;
    if (instructorName) {
      instructors.add(instructorName);
    }
  });
  return instructors.size;
});


// Methods
const startLearning = (enrollment) => {
  // Navigate to course learning page
  router.push({
    name: "CourseContent", // Adjust route name as needed
    params: {
      courseID: enrollment.courseID,
      enrollmentID: enrollment.enrollmentID,
    },
  });
};

const viewCourseDetails = (course) => {
  selectedCourse.value = course;
  showDetailsModal.value = true;
};

const closeDetailsModal = () => {
  showDetailsModal.value = false;
  selectedCourse.value = null;
};

const startLearningFromModal = () => {
  const enrollment = enrolledCoursesWithDetails.value.find(
    (e) => e.course?.courseID === selectedCourse.value?.courseID
  );
  if (enrollment) {
    startLearning(enrollment);
  }
  closeDetailsModal();
};

const clearFilters = () => {
  searchQuery.value = "";
  selectedCategory.value = "";
  sortBy.value = "recent";
};

const goToExplore = () => {
  router.push({ name: "Explore" }); // Adjust route name as needed
};

// Lifecycle
onMounted(async () => {
  if (authStore.userID) {
    await Promise.all([
      enrollStore.fetchEnrollmentsByUser(authStore.userID),
      courseStore.fetchCourses(),
    ]);
    await feedbackStore.fetchAllFeedbacks();
    const progressPromises = enrollStore.userEnrollments.map((enrollment) =>
      progressStore.fetchProgressByEnrollment(enrollment.enrollmentID)
    );
    await Promise.all(progressPromises); // ⬅ ensure all progress fetched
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
  background: #a7f3d0; /* green-200 */
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #6ee7b7; /* green-300 */
}

/* Hero icon bounce animation */
@keyframes bounce-slow {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 3s infinite ease-in-out;
}
</style>
