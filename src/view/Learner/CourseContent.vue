<template>
  <div class="min-h-screen bg-white">
    <!-- Top Navigation -->
    <TopNavbar />

    <!-- Main Content -->
    <div class="p-8">
      <div class="max-w-7xl mx-auto">
        <!-- Header Section -->
        <div class="mb-12">
          <div
            class="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg"
          >
            <div
              class="flex flex-col lg:flex-row lg:items-center lg:justify-between"
            >
              <div class="flex items-center">
                <button
                  @click="goBack"
                  class="mr-6 p-3 rounded-xl bg-gray-100 border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all duration-300"
                >
                  <ArrowLeftIcon class="w-6 h-6 text-green-600" />
                </button>
                <div>
                  <h1 class="text-4xl font-bold text-gray-900 mb-2">
                    {{ courseTitle }}
                  </h1>
                  <p class="text-xl text-gray-600">Course Learning Dashboard</p>
                  <div class="flex items-center space-x-6 mt-4">
                    <div class="flex items-center space-x-2">
                      <div
                        class="w-3 h-3 bg-green-500 rounded-full animate-pulse"
                      ></div>
                      <span class="text-green-600 font-medium"
                        >Learning Active</span
                      >
                    </div>
                    <div class="flex items-center space-x-2">
                      <ClockIcon class="w-4 h-4 text-gray-500" />
                      <span class="text-gray-600"
                        >{{ completedLessons }}/{{ totalLessons }} Lessons</span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <!-- Progress Section -->
              <div class="mt-6 lg:mt-0">
                <div class="bg-gray-50 rounded-2xl p-6 min-w-[300px]">
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-sm font-semibold text-gray-600"
                      >Course Progress</span
                    >
                    <span class="text-2xl font-bold text-green-600"
                      >{{ progressPercentage }}%</span
                    >
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-3 mb-4">
                    <div
                      class="bg-green-500 h-3 rounded-full transition-all duration-500"
                      :style="{ width: `${progressPercentage}%` }"
                    ></div>
                  </div>
                  <div class="flex justify-between text-sm text-gray-500">
                    <span>{{ completedLessons }} completed</span>
                    <span>{{ totalLessons - completedLessons }} remaining</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div
            class="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 bg-blue-100 rounded-xl">
                <BookOpenIcon class="h-8 w-8 text-blue-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ totalLessons }}
                </div>
                <div class="text-gray-500 font-medium">Total Lessons</div>
              </div>
            </div>
          </div>

          <div
            class="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 bg-green-100 rounded-xl">
                <FileIcon class="h-8 w-8 text-green-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ totalResources }}
                </div>
                <div class="text-gray-500 font-medium">Resources</div>
              </div>
            </div>
          </div>

          <div
            class="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 bg-purple-100 rounded-xl">
                <PlayIcon class="h-8 w-8 text-purple-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ videoCount }}
                </div>
                <div class="text-gray-500 font-medium">Videos</div>
              </div>
            </div>
          </div>

          <div
            class="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 bg-orange-100 rounded-xl">
                <FileTextIcon class="h-8 w-8 text-orange-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ documentCount }}
                </div>
                <div class="text-gray-500 font-medium">Documents</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Lessons Content -->
        <div class="space-y-8">
          <div
            v-for="(lesson, index) in lessons"
            :key="lesson.lessonID"
            class="relative"
          >
            <div
              class="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <!-- Lesson Header -->
              <div
                class="p-8 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white"
              >
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-6">
                    <div class="relative">
                      <div
                        :class="[
                          'p-4 rounded-2xl border-2 transition-all duration-300',
                          lesson.completed
                            ? 'bg-green-100 border-green-300'
                            : 'bg-gray-100 border-gray-300',
                        ]"
                      >
                        <div class="flex items-center justify-center w-8 h-8">
                          <CheckIcon
                            v-if="lesson.completed"
                            class="w-6 h-6 text-green-600"
                          />
                          <span v-else class="text-lg font-bold text-gray-600">
                            {{ index + 1 }}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 class="text-2xl font-bold text-gray-900 mb-2">
                        {{ lesson.title }}
                      </h3>
                      <p class="text-gray-600 mb-3">{{ lesson.description }}</p>
                      <div class="flex items-center space-x-4">
                        <span
                          :class="[
                            'text-sm px-3 py-1 rounded-full font-semibold',
                            lesson.completed
                              ? 'text-green-700 bg-green-100 border border-green-200'
                              : 'text-blue-700 bg-blue-100 border border-blue-200',
                          ]"
                        >
                          {{ lesson.completed ? "Completed" : "In Progress" }}
                        </span>
                        <span
                          class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full border border-gray-200"
                        >
                          {{ lesson.resources?.length || 0 }} Resources
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center space-x-3">
                    <button
                      v-if="!lesson.completed"
                      @click="markLessonComplete(lesson.lessonID)"
                      class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2"
                    >
                      <CheckIcon class="w-5 h-5" />
                      <span>Mark Complete</span>
                    </button>
                    <button
                      @click="toggleLessonExpanded(lesson.lessonID)"
                      class="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-all duration-300"
                    >
                      <ChevronDownIcon
                        :class="[
                          'w-6 h-6 text-gray-600 transition-transform duration-300',
                          expandedLessons.includes(lesson.lessonID)
                            ? 'rotate-180'
                            : '',
                        ]"
                      />
                    </button>
                  </div>
                </div>
              </div>

              <!-- Resources Section (Expandable) -->
              <div
                v-show="expandedLessons.includes(lesson.lessonID)"
                class="p-8"
              >
                <div
                  v-if="!lesson.resources || lesson.resources.length === 0"
                  class="text-center py-16"
                >
                  <FileIcon class="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p class="text-gray-500 text-lg">
                    No resources available for this lesson
                  </p>
                </div>

                <div
                  v-else
                  class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  <div
                    v-for="resource in lesson.resources"
                    :key="resource.resourceID"
                    class="group bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-md hover:border-gray-300 transition-all duration-300"
                  >
                    <!-- Resource Header -->
                    <div class="flex items-start justify-between mb-4">
                      <div class="flex items-center space-x-4">
                        <div
                          :class="[
                            'p-3 rounded-xl',
                            getResourceTypeColor(resource.type),
                          ]"
                        >
                          <PlayIcon
                            v-if="resource.type === 'video'"
                            class="w-6 h-6 text-white"
                          />
                          <FileTextIcon
                            v-else-if="resource.type === 'pdf'"
                            class="w-6 h-6 text-white"
                          />
                          <FileIcon
                            v-else-if="resource.type === 'document'"
                            class="w-6 h-6 text-white"
                          />
                          <LinkIcon v-else class="w-6 h-6 text-white" />
                        </div>
                        <div class="flex-1">
                          <h4
                            class="font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300 mb-1"
                          >
                            {{ resource.title }}
                          </h4>
                          <p
                            class="text-sm text-gray-500 capitalize font-medium"
                          >
                            {{ resource.type }}
                          </p>
                        </div>
                      </div>
                    </div>

                    <!-- Resource Description -->
                    <p class="text-sm text-gray-600 mb-6 line-clamp-3">
                      {{ resource.description }}
                    </p>

                    <!-- Resource Actions -->
                    <div class="flex items-center justify-between">
                      <div class="flex space-x-2">
                        <!-- View / Watch Button -->
                        <button
                          @click="viewResource(resource)"
                          class="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white px-3 py-2 rounded-lg transition-all duration-300 font-medium flex items-center space-x-2"
                        >
                          <PlayIcon
                            v-if="resource.type === 'video'"
                            class="w-4 h-4"
                          />
                          <EyeIcon v-else class="w-4 h-4" />
                          <span>{{
                            resource.type === "video" ? "WATCH" : "VIEW"
                          }}</span>
                        </button>

                        <!-- Download Button -->
                        <button
                          @click="downloadResource(resource)"
                          class="text-xs bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 hover:text-emerald-300 px-3 py-2 rounded-lg transition-all duration-300 font-medium border border-emerald-500/30 flex items-center space-x-2"
                        >
                          <DownloadIcon class="w-4 h-4" />
                          <span>DOWNLOAD</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="lessons.length === 0" class="text-center py-20">
          <BookOpenIcon class="w-24 h-24 text-gray-300 mx-auto mb-8" />
          <h3 class="text-3xl font-bold text-gray-900 mb-4">
            No Lessons Available
          </h3>
          <p class="text-gray-600 mb-8 max-w-md mx-auto text-lg">
            This course doesn't have any lessons yet. Please check back later.
          </p>
          <button
            @click="goBack"
            class="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300"
          >
            Back to My Courses
          </button>
        </div>
      </div>
    </div>

    <!-- Resource Viewer Modal -->
    <div
      v-if="showResourceModal"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="closeResourceModal"
    >
      <div class="relative max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div class="bg-white rounded-3xl shadow-2xl">
          <div
            class="flex items-center justify-between p-6 border-b border-gray-200"
          >
            <h3 class="text-2xl font-bold text-gray-900">
              {{ selectedResource?.title }}
            </h3>
            <button
              @click="closeResourceModal"
              class="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-200"
            >
              <XIcon class="w-6 h-6" />
            </button>
          </div>
          <div class="p-6">
            <div
              v-if="selectedResource?.type === 'video'"
              class="aspect-video bg-black rounded-xl overflow-hidden"
            >
              <video
                :src="getResourceUrl(selectedResource)"
                controls
                class="w-full h-full"
                @loadedmetadata="onVideoLoaded"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <div v-else-if="selectedResource?.type === 'pdf'" class="h-[600px]">
              <iframe
                :src="getResourceUrl(selectedResource)"
                class="w-full h-full rounded-xl border border-gray-200"
                frameborder="0"
              ></iframe>
            </div>
            <div v-else class="text-center py-20">
              <FileIcon class="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p class="text-gray-600 mb-4">
                {{ selectedResource?.description }}
              </p>
              <button
                @click="downloadResource(selectedResource)"
                class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Download Resource
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import TopNavbar from "../../component/Sidebar.vue";
import { useAuthStore } from "../../store/useAuthStore";
import { useCourseStore } from "../../store/useCourseStore";
import { useLessonStore } from "../../store/useLessonStore";
import { useResourceStore } from "../../store/useResourceStore";
import { useEnrollStore } from "../../store/useEnrollStore";
import { useProgressStore } from "../../store/useProgressStore";
import { fetchCourseByIdAPI } from "../../api/course";
import {
  ArrowLeftIcon,
  BookOpenIcon,
  FileIcon,
  PlayIcon,
  FileTextIcon,
  LinkIcon,
  CheckIcon,
  XIcon,
  ClockIcon,
  ChevronDownIcon,
  EyeIcon,
  DownloadIcon,
} from "lucide-vue-next";

const route = useRoute();
const router = useRouter();
const courseStore = useCourseStore();
const lessonStore = useLessonStore();
const resourceStore = useResourceStore();
const enrollStore = useEnrollStore();
const progressStore = useProgressStore();
const authStore = useAuthStore();

const courseID = ref(route.params.courseID);
const enrollmentID = ref(route.params.enrollmentID);
const course = ref(null);
const expandedLessons = ref([]);
const completedLessonIds = ref([]);
const showResourceModal = ref(false);
const selectedResource = ref(null);

const lessons = computed(() => {
  return lessonStore.lessons.map((lesson) => ({
    ...lesson,
    completed: completedLessonIds.value.includes(lesson.lessonID),
  }));
});

const resources = computed(() => resourceStore.resources);
const totalLessons = computed(() => lessons.value.length);
const completedLessons = computed(() => completedLessonIds.value.length);
const totalResources = computed(() => resources.value.length);

const progressPercentage = computed(() => {
  if (totalLessons.value === 0) return 0;
  return Math.round((completedLessons.value / totalLessons.value) * 100);
});

const videoCount = computed(() => {
  return resources.value.filter((r) => r.type === "video").length;
});

const documentCount = computed(() => {
  return resources.value.filter((r) => ["pdf", "document"].includes(r.type))
    .length;
});

const courseTitle = computed(
  () => course.value?.courseTitle || "Course Content"
);

const getResourceTypeColor = (type) => {
  switch (type) {
    case "video":
      return "bg-red-500";
    case "pdf":
      return "bg-orange-500";
    case "document":
      return "bg-blue-500";
    default:
      return "bg-green-500";
  }
};

const toggleLessonExpanded = (lessonID) => {
  const index = expandedLessons.value.indexOf(lessonID);
  if (index > -1) {
    expandedLessons.value.splice(index, 1);
  } else {
    expandedLessons.value.push(lessonID);
  }
};

const markLessonComplete = async (lessonID) => {
  // console.log(enrollmentID, courseID,lessonID)
  try {
    await progressStore.markLessonCompleted(
      enrollmentID.value,
      courseID.value,
      lessonID,
    );
    if (!completedLessonIds.value.includes(lessonID)) {
      completedLessonIds.value.push(lessonID);
    }
    alert("Lesson marked as complete!");
  } catch (error) {
    console.error("Failed to mark lesson as complete:", error);
    alert("Failed to update progress.");
  }
};

const openResource = (resource) => {
  selectedResource.value = resource;
  showResourceModal.value = true;
};

const closeResourceModal = () => {
  showResourceModal.value = false;
  selectedResource.value = null;
};

const getResourceUrl = (resource) => {
  if (resource.type === "link") {
    return resource.url;
  }
  return `http://127.0.0.1:5000${resource.url}`;
};

const viewResource = (resource) => {
  const supportedPreviewTypes = ["pdf", "video", "link", "document"];
  if (!supportedPreviewTypes.includes(resource.type)) {
    alert("Preview not supported for this file type.");
    return;
  }
  const url =
    resource.type === "link"
      ? resource.url
      : `http://127.0.0.1:5000${resource.url}`;
  window.open(url, "_blank");
};

const downloadResource = async (resource) => {
  try {
    const response = await fetch(resource.url, {
      credentials: "include",
    });
    if (!response.ok) throw new Error("Network response was not ok.");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const extension = resource.url.split(".").pop();
    link.download = `${resource.title || "download"}.${extension}`;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    URL.revokeObjectURL(url);
    document.body.removeChild(link);
  } catch (err) {
    console.error("Download failed:", err);
    alert("Sorry, the download failed. Please try again.");
  }
};

const onVideoLoaded = () => {
  console.log("Video loaded successfully");
};

const goBack = () => {
  router.go(-1);
};

onMounted(async () => {
  const courseId = route.params.courseID;
  if (courseId) {
    try {
      const courseRes = await fetchCourseByIdAPI(courseId);
      course.value = courseRes.data;
      await lessonStore.fetchLessonsByCourse(courseId);
      await resourceStore.fetchAllResourcesByCourse(lessonStore.lessons);
      if (lessonStore.lessons.length > 0) {
        expandedLessons.value.push(lessonStore.lessons[0].lessonID);
      }
      if (enrollmentID.value) {
        await progressStore.fetchProgressByEnroll(route.params.enrollmentID)
        await progressStore.fetchProgressPercentage(route.params.enerollementID,courseId);
        console.log(progressStore.progress)
        completedLessonIds.value = progressStore.currentProgress.filter(
          p => p.status !== "not_started").map(
          p => p.lessonID 
        )
      } 
    } catch (error) {
      console.error("Failed to load course content:", error);
      alert("Failed to load course content.");
    }
  }
});
</script>


<style scoped>
/* Line clamp utility */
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
  transition-duration: 300ms;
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
  background: #10b981;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #059669;
}

/* Video container */
.aspect-video {
  aspect-ratio: 16 / 9;
}
</style>
