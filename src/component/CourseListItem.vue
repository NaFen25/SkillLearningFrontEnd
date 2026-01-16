<template>
  <tr class="hover:bg-gray-50 transition-colors duration-200">
    <!-- Image & Title -->
    <td class="px-6 py-4">
      <div class="flex items-center">
        <img :src="`http://localhost:5000/upload/course-image/${course.courseImage}`" class="w-12 h-12 rounded-xl object-cover mr-4" />
        <div>
          <div class="text-sm font-medium text-gray-900">{{ course.courseTitle }}</div>
          <!-- Show enrolls & rating if published -->
          <div
            v-if="course.courseStatus === 'published'"
            class="flex items-center space-x-4 text-xs text-gray-500 mt-1"
          >
            <div class="flex items-center space-x-1">
              <UserIcon class="w-3.5 h-3.5" />
              <span>{{ totalStudent || 0 }} students</span>
            </div>
            <div class="flex items-center space-x-1">
              <StarIcon class="w-3.5 h-3.5 text-yellow-400" />
              <span>{{ feedbackStore.getAverageRatingByCourse(course.courseID) || "NEW" }}</span>
            </div>
          </div>
        </div>
      </div>
    </td>

    <!-- Category -->
    <td class="px-6 py-4">
      <span class="text-sm font-medium bg-green-100 text-green-700 px-3 py-1 rounded-full">
        {{ course.category.toUpperCase() }}
      </span>
    </td>

    <!-- Status -->
    <td class="px-6 py-4">
      <span
        :class="[
          'px-3 py-1 rounded-full text-sm font-medium',
          course.courseStatus === 'published'
            ? 'bg-green-100 text-green-700'
            : course.courseStatus === 'draft'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-red-100 text-red-700'
        ]"
      >
        {{ course.courseStatus.charAt(0).toUpperCase() + course.courseStatus.slice(1) }}
      </span>
    </td>

    <!-- Actions -->
    <td class="px-6 py-4">
      <div class="flex space-x-2">
        <button
          @click.stop="$emit('edit', course)"
          class="bg-black hover:bg-gray-800 text-white p-2 rounded-lg transition-colors duration-200"
        >
          <EditIcon class="w-5 h-5" />
        </button>
        <button
          @click.stop="$emit('delete', course.courseID)"
          class="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors duration-200"
        >
          <TrashIcon class="w-5 h-5" />
        </button>
      </div>
    </td>
  </tr>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { EditIcon, TrashIcon, UserIcon, StarIcon } from 'lucide-vue-next'
import { useEnrollStore } from '../store/useEnrollStore'
import { useFeedbackStore } from '../store/useFeedbackStore'
import { fetchCourseEnrollmentsAPI } from "../api/enroll";

const enrollStore = useEnrollStore()
const feedbackStore = useFeedbackStore()

const props = defineProps({
  course: {
    type: Object,
    required: true,
  },
});



defineEmits(['edit', 'delete'])
const totalStudent = ref(0);
onMounted(async () => {
  await feedbackStore.fetchAllFeedbacks();
  const res = await fetchCourseEnrollmentsAPI(props.course.courseID);
  totalStudent.value = res.data.length;
});
</script>
