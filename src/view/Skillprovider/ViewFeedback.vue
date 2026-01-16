<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <!-- Header -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">
            Skill Provider Feedback
          </h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            See what learners are saying about your courses
          </p>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-white rounded-xl border border-gray-200 p-6">
        <!-- Skill Provider Summary -->
        <!-- Only show provider info if provider is not null -->
        <div
          v-if="provider"
          class="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8 mb-8 pb-8 border-b border-gray-200"
        >
          <!-- Optional avatar -->
          <!-- <img :src="provider.avatar || '/placeholder.svg'" ... /> -->

          <div class="text-center md:text-left flex-1">
            <h2 class="text-3xl font-bold text-gray-900 mb-2">
              {{ provider.username }}
            </h2>
            <p class="text-gray-600 text-lg mb-4">Skill Provider</p>
            <div
              class="flex items-center justify-center md:justify-start space-x-2"
            >
              <Star
                v-for="star in 5"
                :key="star"
                :class="[
                  'w-6 h-6',
                  star <= Math.round(averageInstructorRating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300',
                ]"
              />
              <span class="text-xl font-semibold text-gray-900">{{
                averageInstructorRating.toFixed(1)
              }}</span>
              <span class="text-gray-600">({{ totalReviews }} reviews)</span>
            </div>
          </div>
        </div>

        <!-- Feedback List -->
        <div class="space-y-6">
          <h3 class="text-2xl font-semibold text-gray-900 mb-4">All Reviews</h3>

          <div v-if="feedbackList.length > 0" class="space-y-4">
            <div
              v-for="feedback in feedbackList"
              :key="feedback.id"
              class="bg-gray-50 rounded-xl p-6 border border-gray-200"
            >
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <BookOpen class="w-5 h-5 text-gray-600" />
                  <span class="font-medium text-gray-900">{{
                    feedback.courseTitle
                  }}</span>
                </div>

                <!-- Instructor Rating -->
                <div class="flex items-center space-x-2">
                  <span class="text-sm font-medium text-gray-700"
                    >Instructor Rating:</span
                  >
                  <div class="flex items-center space-x-1">
                    <Star
                      v-for="star in 5"
                      :key="'instructor-' + star"
                      :class="[
                        'w-4 h-4',
                        star <= feedback.instructorRating
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300',
                      ]"
                    />
                    <span class="text-sm text-gray-700">
                      {{ feedback.instructorRating.toFixed(1) }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Course Rating -->
              <div class="flex items-center justify-end space-x-2 mb-4">
                <span class="text-sm font-medium text-gray-700"
                  >Course Rating:</span
                >
                <div class="flex items-center space-x-1">
                  <Star
                    v-for="star in 5"
                    :key="'course-' + star"
                    :class="[
                      'w-4 h-4',
                      star <= feedback.courseRating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300',
                    ]"
                  />
                  <span class="text-sm text-gray-700">
                    {{ feedback.courseRating.toFixed(1) }}
                  </span>
                </div>
              </div>

              <!-- Feedback Text -->
              <p class="text-gray-700 leading-relaxed mb-4">
                "{{ feedback.feedbackText }}"
              </p>

              <!-- Metadata -->
              <div
                class="flex items-center justify-between text-sm text-gray-500"
              >
                <span>Reviewed by {{ feedback.learnerName }}</span>
                <span>{{ formatDate(feedback.createdAt) }}</span>
              </div>
            </div>
          </div>

          <div v-else class="text-center py-12">
            <MessageSquare class="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h3 class="text-2xl font-semibold text-gray-900 mb-4">
              No feedback yet for your courses.
            </h3>
            <p class="text-gray-600 max-w-md mx-auto">
              Once learners complete your courses and leave a review, it will
              appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useAuthStore } from "../../store/useAuthStore";
import { useFeedbackStore } from "../../store/useFeedbackStore";
import TopNavbar from "../../component/Sidebar.vue";
import { Star, BookOpen, MessageSquare } from "lucide-vue-next";
import feedback from "../../../../SkillLearningBackEnd/app/model/feedback";

const authStore = useAuthStore();
const feedbackStore = useFeedbackStore();

const provider = computed(() => authStore.user);
const feedbackList = ref([]);

// Calculate average instructor rating
const averageInstructorRating = computed(() => {
  if (!feedbackList.value.length) return 0;
  const total = feedbackList.value.reduce(
    (sum, f) => sum + f.instructorRating, // ✅ corrected
    0
  );
  return total / feedbackList.value.length;
});

const totalReviews = computed(() => feedbackList.value.length);

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Load feedback for all provider's courses
onMounted(async () => {
  const user = authStore.user;
  if (user && user.id) {
    await feedbackStore.fetchFeedbacksByProviderId(user.id);
    feedbackList.value = feedbackStore.feedbacks;
    console.log(feedbackList);
  }
});
</script>

<style scoped>
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}
</style>