<template>
  <div
    class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 overflow-hidden group"
  >
    <!-- Course Image with Status Badge -->
    <div class="relative h-48 bg-gray-200 overflow-hidden">
      <img
        :src="`http://127.0.0.1:5000/upload/course-image/${course.courseImage}`" 
        :alt="course.courseTitle"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <!-- Status Badge -->
      <span
        :class="[
          'absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium',
          getStatusColor(course.courseStatus),
        ]"
      >
        {{ course.courseStatus.toUpperCase() }}
      </span>
    </div>
    <!-- Content -->
    <div class="p-6">
      <!-- Course Title & Category -->
      <div class="mb-4">
        <h3 class="text-xl font-bold text-gray-900 mb-1">
          {{ course.courseTitle }}
        </h3>
        <span class="text-sm font-medium text-gray-600">
          {{ course.category.toUpperCase() }}
        </span>
      </div>
      <!-- Description -->
      <p class="text-gray-600 mb-4 line-clamp-2 text-sm">
        {{ course.description }}
      </p>
      <!-- Price & Stats -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-1">
            <StarIcon class="w-4 h-4 text-yellow-400 fill-current" />
            <!-- Rating -->
            <span class="text-sm font-bold text-gray-900">
              {{
                feedbackStore.getAverageRatingByCourse(course.courseID) || "NEW"
              }}
            </span>
          </div>
          <!-- Student count -->
          <span class="text-sm text-gray-500">
            {{ enrollStore.getStudentCountByCourse(course.courseID) || 0 }}
            students
          </span>
        </div>
      </div>
      <!-- Instructor Info -->
      <div class="flex items-center mb-6">
        <img
          :src="
            course.user?.avatar
              ? `http://localhost:5000/upload/avatar/${course.user?.avatar}`
              : ''
          "
          :alt="course.user?.name || 'Instructor'"
          class="w-10 h-10 rounded-full mr-3 border-2 border-gray-200"
        />
        <div>
          <p class="text-sm font-semibold text-gray-900">
            {{ course.user.username || "Unknown Instructor" }}
          </p>
          <p class="text-xs text-gray-500">
            {{ course.user.email || "No email" }}
          </p>
        </div>
      </div>
      <!-- Review Button Only -->
      <div class="flex justify-center">
        <button
          @click="$emit('view-details', course)"
          class="flex-1 bg-black hover:bg-gray-800 text-white py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <EyeIcon class="w-5 h-5" />
          <span>REVIEW</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { StarIcon, EyeIcon } from "lucide-vue-next";
import { useEnrollStore } from "../store/useEnrollStore";
import { useFeedbackStore } from "../store/useFeedbackStore";

const enrollStore = useEnrollStore();
const feedbackStore = useFeedbackStore();

const props = defineProps({
  course: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["view-details"]);

const getStatusColor = (status) => {
  switch (status) {
    case "published":
      return "bg-green-100 text-green-700 border border-green-200";
    case "pending":
      return "bg-yellow-100 text-yellow-700 border border-yellow-200";
    case "rejected":
      return "bg-red-100 text-red-700 border border-red-200";
    case "suspended":
      return "bg-orange-100 text-orange-700 border border-orange-200";
    case "draft":
      return "bg-blue-100 text-blue-700 border border-blue-200";
    default:
      return "bg-gray-100 text-gray-700 border border-gray-200";
  }
};

onMounted(async () => {
  await feedbackStore.fetchAllFeedbacks();
  await enrollStore.fetchEnrollmentsByCourse(props.course.courseID);
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
/* Remove all custom transitions and hover effects */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms; /* Adjusted to 200ms for consistency */
}
</style>
