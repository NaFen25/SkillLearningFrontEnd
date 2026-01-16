<template>
  <div
    class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 overflow-hidden group"
  >
    <!-- Image -->
    <div class="relative h-48 bg-gray-200 overflow-hidden">
      <img
        :src="
          course.courseImage
            ? `http://localhost:5000/upload/course-image/${course.courseImage}`
            : ''
        "
        :alt="course.courseTitle"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <span
        class="absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium"
        :class="statusClass"
      >
        {{ capitalizedStatus }}
      </span>
    </div>
    <!-- Content -->
    <div class="p-6">
      <div class="mb-2">
        <h3 class="text-xl font-bold text-gray-900 mb-1">
          {{ course.courseTitle }}
        </h3>
        <span class="text-sm font-medium text-green-400">{{
          course.category.toUpperCase()
        }}</span>
      </div>
      <p class="text-gray-600 mb-4 line-clamp-2">{{ course.description }}</p>
      <div
        v-if="course.courseStatus === 'published'"
        class="flex items-center justify-between text-sm text-gray-600 mb-4"
      >
        <div class="flex items-center space-x-1">
          <UserIcon class="w-4 h-4" />
          <span>{{ totalStudent || 0 }} students</span>
        </div>
        <div class="flex items-center space-x-1">
          <StarIcon class="w-4 h-4 text-yellow-400" />
          <span>{{
            feedbackStore.getAverageRatingByCourse(course.courseID) || "NEW"
          }}</span>
        </div>
      </div>
      <div class="flex space-x-2">
        <button
          @click.stop="$emit('edit', course)"
          class="flex-1 bg-black hover:bg-gray-800 text-white py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <EditIcon class="w-4 h-4" />
          <span>Edit</span>
        </button>
        <button
          @click.stop="$emit('delete', course.courseID)"
          class="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
        >
          <TrashIcon class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { EditIcon, TrashIcon, StarIcon, UserIcon } from "lucide-vue-next";
import { useEnrollStore } from "../store/useEnrollStore";
import { useFeedbackStore } from "../store/useFeedbackStore";
import { useCourseStore } from "../store/useCourseStore";
import { fetchCourseEnrollmentsAPI } from "../api/enroll";

const enrollStore = useEnrollStore();
const feedbackStore = useFeedbackStore();

const props = defineProps({
  course: {
    type: Object,
    required: true,
  },
});

const capitalizedStatus = computed(
  () =>
    props.course.courseStatus.charAt(0).toUpperCase() +
    props.course.courseStatus.slice(1)
);

const statusClass = computed(() => {
  switch (props.course.courseStatus) {
    case "published":
      return "bg-green-100 text-green-700";
    case "draft":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-red-100 text-red-700";
  }
});

const totalStudent = ref(0);
onMounted(async () => {
  await feedbackStore.fetchAllFeedbacks();
  const res = await fetchCourseEnrollmentsAPI(props.course.courseID);
  totalStudent.value = res.data.length;
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
