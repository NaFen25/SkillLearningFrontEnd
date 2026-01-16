<template>
  <tr class="hover:bg-gray-50 transition-all duration-200 group">
    <td class="px-8 py-6">
      <div class="flex items-center">
        <img
        :src="`http://127.0.0.1:5000/upload/course-image/${course.courseImage}`" 
          :alt="course.courseTitle"
          class="w-16 h-16 rounded-xl object-cover mr-4 border-2 border-gray-200"
        />
        <div>
          <div
            class="text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-200"
          >
            {{ course.courseTitle }}
          </div>
          <div class="text-sm text-gray-600">
            {{ course.category.toUpperCase() }}
          </div>
        </div>
      </div>
    </td>
    <td class="px-8 py-6">
      <div class="flex items-center">
        <img
          :src="
            course.user?.avatar
              ? `http://localhost:5000/upload/avatar/${course.user?.avatar}`
              : ''
          "
          :alt="course.user?.name || 'Instructor'"
          class="w-12 h-12 rounded-full mr-4 border-2 border-gray-200"
        />
        <div>
          <div class="text-sm font-bold text-gray-900">
            {{ course.user?.name || "Unknown" }}
          </div>
          <div class="text-xs text-gray-500">
            {{ course.user?.email || "" }}
          </div>
        </div>
      </div>
    </td>
    <td class="px-8 py-6">
      <span
        class="text-sm font-medium text-gray-700 bg-gray-100 px-4 py-2 rounded-full border border-gray-200"
      >
        {{ course.category.toUpperCase() }}
      </span>
    </td>
    <td class="px-8 py-6">
      <span
        :class="[
          'px-4 py-2 rounded-full text-sm font-medium border',
          getStatusColor(course.courseStatus),
        ]"
      >
        {{ course.courseStatus.toUpperCase() }}
      </span>
    </td>
    <td class="px-8 py-6 text-lg font-bold text-gray-900">
      {{ enrollStore.getStudentCountByCourse(course.courseID) || 0 }}
    </td>
    <td class="px-8 py-6">
      <div class="flex items-center space-x-2">
        <StarIcon class="w-5 h-5 text-yellow-400 fill-current" />
        <span class="text-lg font-bold text-gray-900">{{
          feedbackStore.getAverageRatingByCourse(course.courseID) || "NEW"
        }}</span>
      </div>
    </td>
    <td class="px-8 py-6">
      <div class="flex space-x-3">
        <button
          @click="$emit('view-details', course)"
          class="text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-lg transition-all duration-200"
          title="Review Course"
        >
          <EyeIcon class="w-6 h-6" />
        </button>
      </div>
    </td>
  </tr>
</template>

<script setup>
import { onMounted } from "vue";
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

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

onMounted(async () => {
  await feedbackStore.fetchAllFeedbacks(); // Load all feedbacks
  await enrollStore.fetchEnrollmentsByCourse(props.course.courseID); // ← You need to call this for all courseIDs
});
</script>

<style scoped>
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}
</style>
