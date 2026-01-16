<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">Course Feedback</h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Share your experience and help improve our courses
          </p>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Step 1: Course Selection -->
      <div
        v-if="!selectedCourse"
        class="bg-white rounded-xl border border-gray-200 p-6"
      >
        <div class="mb-6">
          <h2 class="text-2xl font-semibold text-gray-900 mb-4">
            Select a Completed Course
          </h2>
          <p class="text-gray-600 mb-6">
            Choose from your completed courses to provide feedback
          </p>
        </div>

        <!-- Completed Courses List -->
        <div class="space-y-4">
          <div
            v-for="course in filteredCompletedCourses"
            :key="course.id"
            @click="selectCourse(course)"
            class="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all duration-200"
          >
            <div class="flex items-start space-x-4">
              <div
                class="w-16 h-16 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center flex-shrink-0"
              >
                <BookOpen class="w-8 h-8 text-white" />
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="text-lg font-semibold text-gray-900 mb-1">
                  {{ course.title }}
                </h3>
                <p class="text-gray-600 mb-2">
                  Skill Provider: {{ course.instructor.name }}
                </p>
                <div class="flex items-center space-x-4 text-sm text-gray-500">
                  <span class="flex items-center">
                    <Calendar class="w-4 h-4 mr-1" />
                    Completed
                  </span>
                  <span class="flex items-center">
                    <CheckCircle class="w-4 h-4 mr-1 text-green-600" />
                    100% Complete
                  </span>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <span
                  v-if="course.hasReviewed"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                >
                  <CheckCircle class="w-3 h-3 mr-1" />
                  Reviewed
                </span>
                <ChevronRight class="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div
          v-if="filteredCompletedCourses.length === 0"
          class="text-center py-20"
        >
          <GraduationCap class="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h3 class="text-2xl font-semibold text-gray-900 mb-4">
            No completed courses found
          </h3>
          <p class="text-gray-600 mb-8 max-w-md mx-auto">
            Complete a course to provide feedback and help other learners.
          </p>
        </div>
      </div>

      <!-- Step 2: Feedback Form -->
      <div
        v-else
        class="bg-white rounded-xl border border-gray-200 overflow-hidden"
      >
        <!-- Selected Course Header -->
        <div class="bg-gradient-to-r from-gray-800 to-black text-white p-6">
          <button
            @click="goBack"
            class="flex items-center text-gray-300 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft class="w-4 h-4 mr-2" />
            Back to course selection
          </button>
          <div class="flex items-start space-x-4">
            <div
              class="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center"
            >
              <BookOpen class="w-8 h-8" />
            </div>
            <div class="flex-1">
              <h2 class="text-2xl font-bold mb-2">
                {{ selectedCourse.title }}
              </h2>
              <p class="text-blue-100 mb-2">
                Skill Provider: {{ selectedCourse.instructor.name }}
              </p>
              <div class="flex items-center space-x-4 text-sm">
                <span class="flex items-center">
                  <Calendar class="w-4 h-4 mr-1" />
                  Completed: {{ formatDate(selectedCourse.completedAt) }}
                </span>
                <span class="flex items-center">
                  <Clock class="w-4 h-4 mr-1" />
                  {{ selectedCourse.duration }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="p-8">
          <form @submit.prevent="submitFeedback" class="space-y-8">
            <!-- Rating Section -->
            <div class="space-y-6">
              <h3 class="text-xl font-semibold text-gray-900">
                Rate Your Experience
              </h3>

              <!-- Course Rating -->
              <div class="bg-gray-50 rounded-xl p-6">
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center space-x-3">
                    <BookOpen class="w-6 h-6 text-blue-600" />
                    <div>
                      <h4 class="font-medium text-gray-900">Course Rating</h4>
                      <p class="text-sm text-gray-600">
                        Overall course content and structure
                      </p>
                    </div>
                  </div>
                  <div class="flex space-x-1">
                    <button
                      v-for="star in 5"
                      :key="star"
                      type="button"
                      @click="setCourseRating(star)"
                      class="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star
                        :class="[
                          'w-8 h-8 transition-colors',
                          star <= courseRating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300 hover:text-yellow-200',
                        ]"
                      />
                    </button>
                  </div>
                </div>
                <p class="text-center text-sm text-gray-600">
                  {{ getRatingText(courseRating) }}
                </p>
              </div>

              <!-- Instructor Rating -->
              <div class="bg-gray-50 rounded-xl p-6">
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center space-x-3">
                    <User class="w-6 h-6 text-blue-600" />
                    <div>
                      <h4 class="font-medium text-gray-900">
                        Instructor Rating
                      </h4>
                      <p class="text-sm text-gray-600">
                        Teaching quality and support
                      </p>
                    </div>
                  </div>
                  <div class="flex space-x-1">
                    <button
                      v-for="star in 5"
                      :key="star"
                      type="button"
                      @click="setInstructorRating(star)"
                      class="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star
                        :class="[
                          'w-8 h-8 transition-colors',
                          star <= instructorRating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300 hover:text-yellow-200',
                        ]"
                      />
                    </button>
                  </div>
                </div>
                <p class="text-center text-sm text-gray-600">
                  {{ getRatingText(instructorRating) }}
                </p>
              </div>
            </div>

            <!-- Feedback Text -->
            <div>
              <label
                for="feedback"
                class="block text-lg font-medium text-gray-900 mb-4"
              >
                Share Your Feedback
              </label>
              <textarea
                id="feedback"
                v-model="feedbackText"
                rows="6"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-base"
                placeholder="Share your detailed experience with this course. What did you like? What could be improved? How was the learning experience?"
                required
              ></textarea>
              <p class="text-sm text-gray-500 mt-2">
                Minimum 50 characters ({{ feedbackText.length }}/50)
              </p>
            </div>

            <!-- Submit Button -->
            <div class="flex space-x-4 pt-6 border-t border-gray-200">
              <button
                type="submit"
                :disabled="!isFormValid"
                class="flex-1 bg-black hover:bg-gray-800 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send class="w-5 h-5 inline mr-2" />
                {{
                  selectedCourse.hasReviewed ? "Update Review" : "Submit Review"
                }}
              </button>
              <button
                type="button"
                @click="resetFeedbackForm"
                class="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                Reset
              </button>
            </div>
          </form>

          <!-- Success Message -->
          <div
            v-if="submitted"
            class="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl"
          >
            <div class="flex items-center">
              <CheckCircle class="w-5 h-5 text-green-600 mr-2" />
              <p class="text-green-800 font-medium">
                Thank you! Your feedback has been submitted successfully.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import TopNavbar from "../../component/Sidebar.vue";
import { useAuthStore } from "../../store/useAuthStore";
import { useEnrollStore } from "../../store/useEnrollStore";
import { useFeedbackStore } from "../../store/useFeedbackStore";
import {
  BookOpen,
  Calendar,
  Clock,
  CheckCircle,
  GraduationCap,
  ArrowLeft,
  Star,
  Send,
  User,
  ChevronRight,
} from "lucide-vue-next";

// Stores
const authStore = useAuthStore();
const enrollStore = useEnrollStore();
const feedbackStore = useFeedbackStore();

// State
const selectedCourse = ref(null);
const searchQuery = ref("");
const courseRating = ref(0);
const instructorRating = ref(0);
const feedbackText = ref("");
const submitted = ref(false);

// Filter only completed courses
const completedCourses = computed(() => {
  return enrollStore.userEnrollments.filter(
    (enroll) => enroll.status === "completed"
  );
});

// Map feedbacks by courseID for quick lookup
const feedbackMap = computed(() => {
  const map = {};
  feedbackStore.feedbacks.forEach((fb) => {
    map[fb.courseID] = fb;
  });
  return map;
});

// Filtered completed courses (by search and not reviewed)
const filteredCompletedCourses = computed(() => {
  const query = searchQuery.value.toLowerCase();
  return completedCourses.value
    .map((e) => ({
      id: e.course.courseID,
      title: e.course.courseTitle,
      instructor: { name: e.course.user.username },
      enrollmentID: e.enrollmentID,
      hasReviewed: !!feedbackMap.value[e.course.courseID],
      completedAt: e.lesson_progresses.length !== 0 && e.lesson_progresses[0]?.completedAt
    }))
    .filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.instructor.name.toLowerCase().includes(query)
    );
});

const isFormValid = computed(
  () =>
    courseRating.value > 0 &&
    instructorRating.value > 0 &&
    feedbackText.value.trim().length >= 50
);

// Methods
const selectCourse = (course) => {
  selectedCourse.value = course;
  console.log(course)
  resetFeedbackForm();
};

const goBack = () => {
  selectedCourse.value = null;
  resetFeedbackForm();
};

const setCourseRating = (rating) => {
  courseRating.value = rating;
};

const setInstructorRating = (rating) => {
  instructorRating.value = rating;
};

const getRatingText = (rating) => {
  const texts = {
    1: "Poor",
    2: "Fair",
    3: "Good",
    4: "Very Good",
    5: "Excellent",
  };
  return rating > 0 ? texts[rating] : "Select a rating";
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    timeZone: "UTC", // force UTC
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const submitFeedback = async () => {
  if (!isFormValid.value || !selectedCourse.value) return;

  const existingFeedback = feedbackMap.value[selectedCourse.value.id];

  const feedbackPayload = {
    userID: authStore.userID,
    courseID: selectedCourse.value.id,
    enrollmentID: selectedCourse.value.enrollmentID,
    courseRating: courseRating.value,
    ratingInstructor: instructorRating.value,
    feedbackText: feedbackText.value,
  };

  if (existingFeedback) {
    await feedbackStore.updateFeedback(
      existingFeedback.feedbackID,
      feedbackPayload
    );
  } else {
    await feedbackStore.createFeedback(feedbackPayload);
  }

  submitted.value = true;

  // Reset after success
  setTimeout(() => {
    submitted.value = false;
    selectedCourse.value = null;
    resetFeedbackForm();
  }, 2000);
};

const resetFeedbackForm = () => {
  courseRating.value = 0;
  instructorRating.value = 0;
  feedbackText.value = "";
  submitted.value = false;
};
// Fetch user's enrollments & feedbacks
onMounted(async () => {
  if (authStore.user.id) {
    await enrollStore.fetchEnrollmentsByUser(authStore.user.id);
    await feedbackStore.fetchFeedbacksByUserId(authStore.user.id);
  }
  console.log(feedbackStore.feedbacks)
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

/* Smooth transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

/* Focus states */
input:focus,
textarea:focus,
button:focus {
  outline: none;
}

.transition-transform {
  transition: transform 0.2s ease-in-out;
}

.transition-colors {
  transition: color 0.2s ease-in-out;
}
</style>