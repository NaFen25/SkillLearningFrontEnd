<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Top Navigation -->
    <TopNavbar />
    <!-- Main Content -->
    <div class="p-6">
      <div class="max-w-7xl mx-auto">
        <!-- Header Section -->
        <div class="mb-8 py-8">
          <div class="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg">
            <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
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
                  <p class="text-xl text-gray-600">
                    Resource Review & Approval Terminal
                  </p>
                  <div class="flex items-center space-x-6 mt-4">
                    <div class="flex items-center space-x-2">
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-if="course?.courseStatus === 'pending'"
                class="mt-4 lg:mt-0 flex space-x-4"
              >
                <button
                  @click="rejectCourse"
                  class="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2"
                >
                  <XIcon class="w-5 h-5" />
                  <span>REJECT COURSE</span>
                </button>
                <button
                  @click="approveCourse"
                  class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2"
                >
                  <CheckIcon class="w-5 h-5" />
                  <span>APPROVE COURSE</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 rounded-xl bg-blue-100">
                <BookOpenIcon class="h-8 w-8 text-blue-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ lessons.length || 0 }}
                </div>
                <div class="text-gray-500 font-medium">TOTAL LESSONS</div>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 rounded-xl bg-green-100">
                <FileIcon class="h-8 w-8 text-green-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ totalResources }}
                </div>
                <div class="text-gray-500 font-medium">
                  TOTAL RESOURCES
                </div>
              </div>
            </div>  
          </div>
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 rounded-xl bg-purple-100">
                <PlayIcon class="h-8 w-8 text-purple-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ videoCount }}
                </div>
                <div class="text-gray-500 font-medium">VIDEOS</div>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
            <div class="flex items-center justify-between mb-4">
              <div class="p-3 rounded-xl bg-orange-100">
                <FileTextIcon class="h-8 w-8 text-orange-600" />
              </div>
              <div class="text-right">
                <div class="text-3xl font-bold text-gray-900">
                  {{ documentCount }}
                </div>
                <div class="text-gray-500 font-medium">DOCUMENTS</div>
              </div>
            </div>
          </div>
        </div>
        <!-- Lessons and Resources -->
        <div class="space-y-8">
          <div v-for="lesson in lessons" :key="lesson.id" class="relative">
            <!-- Lesson Card -->
            <div
              class="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <!-- Lesson Header -->
              <div
                class="p-8 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white"
              >
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-6">
                    <div
                      class="p-3 rounded-2xl bg-gray-100 border border-gray-200"
                    >
                      <BookOpenIcon class="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <h3 class="text-2xl font-bold text-gray-900 mb-2">
                        {{ lesson.title }}
                      </h3>
                      <p class="text-gray-600">{{ lesson.description }}</p>
                      <div class="flex items-center space-x-4 mt-3">
                        <span
                          class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full border border-gray-200"
                        >
                          {{ lesson.resources?.length || 0 }} RESOURCES
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center space-x-3">
                    <button
                      @click="deleteLesson(lesson.lessonID)"
                      class="text-red-500 hover:text-red-600 hover:bg-red-50 p-3 rounded-xl transition-all duration-300"
                      title="Delete Lesson"
                    >
                      <TrashIcon class="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
              <!-- Resources Grid -->
              <div class="p-8">
                <div
                  v-if="!lesson.resources || lesson.resources.length === 0"
                  class="text-center py-16"
                >
                  <FileIcon class="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p class="text-gray-500 text-lg mb-6">
                    No resources added yet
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
                          <p class="text-sm text-gray-500 capitalize font-medium">
                            {{ resource.type }}
                          </p>
                        </div>
                      </div>
                    </div>
                    <!-- Resource Description -->
                    <p class="text-sm text-gray-600 mb-4 line-clamp-2">
                      {{ resource.description }}
                    </p>
                    <!-- Admin Actions for Resource -->
                    <div class="flex items-center justify-between">
                      <div class="flex space-x-2">
                        <button
                          @click="previewResource(resource)"
                          class="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition-all duration-300 font-medium"
                        >
                          PREVIEW
                        </button>
                        <button
                          @click="downloadResource(resource)"
                          class="text-sm bg-black hover:bg-green-600 text-white px-3 py-2 rounded-lg transition-all duration-300 font-medium"
                        >
                          DOWNLOAD
                        </button>
                      </div>
                      <div class="flex space-x-2">
                        <button
                          @click="deleteResource(resource.resourceID)"
                          class="text-red-500 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all duration-300"
                          title="Delete Resource"
                        >
                          <TrashIcon class="w-5 h-5" />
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
            NO LESSONS TO REVIEW
          </h3>
          <p class="text-gray-600 mb-8 max-w-md mx-auto text-lg">
            All lessons have been reviewed or no lessons have been submitted
            yet.
          </p>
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
import { fetchCourseByIdAPI } from "../../api/course";
import {
  ArrowLeftIcon,
  BookOpenIcon,
  FileIcon,
  PlayIcon,
  FileTextIcon,
  LinkIcon,
  TrashIcon,
  CheckIcon,
  XIcon,
} from "lucide-vue-next";

const route = useRoute();
const router = useRouter();
const courseStore = useCourseStore();
const courseID = ref(route.params.courseID);
const lessonStore = useLessonStore();
const resourceStore = useResourceStore();
const userStore = useAuthStore();

// Reactive data
const selectedLessonId = ref(null);
const course = ref(null);

// Form data (not used in this view, but kept for consistency if needed later)
const lessonForm = ref({
  lessonID: null,
  title: "",
  description: "",
});
const resourceForm = ref({
  resourceID: null,
  lessonID: "",
  title: "",
  description: "",
  type: "video",
  url: "",
  file: null,
});

// Resource types (not directly used for display, but for logic)
const resourceTypes = [
  { value: "video", label: "Video", icon: PlayIcon },
  { value: "pdf", label: "PDF", icon: FileTextIcon },
  { value: "document", label: "Document", icon: FileIcon },
  { value: "link", label: "Link", icon: LinkIcon },
];

// Computed properties
const lessons = computed(() => lessonStore.lessons);
const resources = computed(() => resourceStore.resources);
const totalResources = computed(() => resources.value.length);
const videoCount = computed(() => {
  return resources.value.filter((r) => r.type === "video").length;
});
const documentCount = computed(() => {
  return resources.value.filter((r) => ["pdf", "document"].includes(r.type))
    .length;
});

// Status color methods (kept for consistency, though not directly used for display in this component)
const getLessonStatusColor = (status) => {
  switch (status) {
    case "approved":
    case "published":
      return "bg-green-100 text-green-700 border border-green-200";
    case "pending":
      return "bg-yellow-100 text-yellow-700 border border-yellow-200";
    case "rejected":
      return "bg-red-100 text-red-700 border border-red-200";
    default:
      return "bg-gray-100 text-gray-700 border border-gray-200";
  }
};

const getResourceStatusColor = (status) => {
  switch (status) {
    case "approved":
    case "published":
      return "bg-green-100 text-green-700 border border-green-200";
    case "pending":
      return "bg-yellow-100 text-yellow-700 border border-yellow-200";
    case "rejected":
      return "bg-red-100 text-red-700 border border-red-200";
    default:
      return "bg-gray-100 text-gray-700 border border-gray-200";
  }
};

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

// Course-level approval methods
const approveCourse = async () => {
  const confirmed = confirm(
    "Are you sure you want to approve this entire course and all its content?"
  );
  if (!confirmed) return;
  try {
    // Update course status to approved/published
    await courseStore.updateCourse(courseID.value, {
      courseStatus: "published",
    });
    // Optionally approve all lessons and resources
    for (const lesson of lessons.value) {
      await lessonStore.updateLesson(lesson.lessonID, { status: "approved" });
      if (lesson.resources) {
        for (const resource of lesson.resources) {
          await resourceStore.updateResource(resource.resourceID, {
            status: "approved",
          });
        }
      }
    }
    alert("Course approved successfully!");
    // Navigate back or refresh
    router.go(-1);
  } catch (error) {
    console.error("Failed to approve course:", error);
    alert("Failed to approve course.");
  }
};

const rejectCourse = async () => {
  const confirmed = confirm(
    "Are you sure you want to reject this entire course?"
  );
  if (!confirmed) return;
  try {
    // Update course status to rejected
    await courseStore.updateCourse(courseID.value, {
      courseStatus: "rejected",
    });
    alert("Course rejected successfully!");
    // Navigate back or refresh
    router.go(-1);
  } catch (error) {
    console.error("Failed to reject course:", error);
    alert("Failed to reject course.");
  }
};

// Existing methods from ManageCourseResource
const deleteLesson = async (lessonID) => {
  const confirmed = confirm(
    "Are you sure you want to delete this lesson and all its resources?"
  );
  if (!confirmed) return;
  try {
    await lessonStore.deleteLesson(lessonID);
    await lessonStore.fetchLessonsByCourse(courseID.value);
  } catch (error) {
    console.error("Failed to delete lesson:", error);
    alert("Failed to delete lesson.");
  }
};

const deleteResource = async (resourceID) => {
  const confirmed = confirm("Are you sure you want to delete this resource?");
  if (!confirmed) return;
  try {
    await resourceStore.deleteResource(resourceID);
    lessons.value.forEach((lesson) => {
      if (lesson.resources) {
        lesson.resources = lesson.resources.filter(
          (resource) => resource.resourceID !== resourceID
        );
      }
    });
  } catch (error) {
    console.error("Failed to delete resource:", error);
    alert("Failed to delete resource.");
  }
};

const previewResource = (resource) => {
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

const courseTitle = computed(
  () => course.value?.courseTitle || "Untitled Course"
);

const goBack = () => {
  router.go(-1);
};

onMounted(async () => {
  const courseID = route.params.courseID;
  if (courseID) {
    await lessonStore.fetchLessonsByCourse(courseID);
    const courseRes = await fetchCourseByIdAPI(courseID);
    await resourceStore.fetchAllResourcesByCourse(lessonStore.lessons);
    course.value = courseRes.data;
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

/* Smooth transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms; /* Adjusted to 200ms for consistency */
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
  width: 8px;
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
