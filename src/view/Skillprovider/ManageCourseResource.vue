<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100"
  >
    <!-- Top Navigation -->
    <TopNavbar />

    <!-- Main Content -->
    <div class="p-6">
      <div class="max-w-7xl mx-auto">
        <!-- Header Section -->
        <div class="mb-8">
          <div
            class="flex flex-col lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <div class="flex items-center overflow-visible">
                <button
                  @click="$router.go(-1)"
                  class="mr-4 p-2 rounded-xl bg-white/80 backdrop-blur-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <ArrowLeftIcon class="w-6 h-6 text-gray-600" />
                </button>
                <div>
                  <h1
                    class="text-3xl font-bold leading-tight pb-1 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2"
                  >
                    {{ courseTitle }}
                  </h1>
                </div>
              </div>
            </div>
            <div class="mt-4 lg:mt-0 flex space-x-4">
              <button
                @click="showAddLessonModal = true"
                class="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              >
                <FolderPlusIcon class="w-5 h-5" />
                <span>Add Lesson</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Course Stats -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div
            class="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg shadow-gray-200/50 border border-gray-200/50"
          >
            <div class="flex items-center">
              <div
                class="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25"
              >
                <BookOpenIcon class="h-6 w-6 text-white" />
              </div>
              <div class="ml-4">
                <h3 class="text-sm font-medium text-gray-600">Total Lessons</h3>
                <p class="text-2xl font-bold text-blue-600">
                  {{ lessons.length || 0 }}
                </p>
              </div>
            </div>
          </div>

          <div
            class="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg shadow-gray-200/50 border border-gray-200/50"
          >
            <div class="flex items-center">
              <div
                class="p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/25"
              >
                <FileIcon class="h-6 w-6 text-white" />
              </div>
              <div class="ml-4">
                <h3 class="text-sm font-medium text-gray-600">
                  Total Resources
                </h3>
                <p class="text-2xl font-bold text-emerald-600">
                  {{ totalResources }}
                </p>
              </div>
            </div>
          </div>

          <div
            class="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg shadow-gray-200/50 border border-gray-200/50"
          >
            <div class="flex items-center">
              <div
                class="p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/25"
              >
                <PlayIcon class="h-6 w-6 text-white" />
              </div>
              <div class="ml-4">
                <h3 class="text-sm font-medium text-gray-600">Videos</h3>
                <p class="text-2xl font-bold text-purple-600">
                  {{ videoCount }}
                </p>
              </div>
            </div>
          </div>

          <div
            class="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg shadow-gray-200/50 border border-gray-200/50"
          >
            <div class="flex items-center">
              <div
                class="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/25"
              >
                <FileTextIcon class="h-6 w-6 text-white" />
              </div>
              <div class="ml-4">
                <h3 class="text-sm font-medium text-gray-600">Documents</h3>
                <p class="text-2xl font-bold text-orange-600">
                  {{ documentCount }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Lessons and Resources -->
        <div class="space-y-6">
          <div
            v-for="lesson in lessons"
            :key="lesson.id"
            class="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200/50 overflow-hidden"
          >
            <!-- Lesson Header -->
            <div
              class="p-6 border-b border-gray-200/50 bg-gradient-to-r from-gray-50/50 to-white/50"
            >
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                  <div
                    class="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25"
                  >
                    <BookOpenIcon class="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 class="text-xl font-bold text-gray-900">
                      {{ lesson.title }}
                    </h3>
                    <p class="text-gray-600">{{ lesson.description }}</p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <span
                    class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
                  >
                    {{ lesson.resources?.length || 0 }} resources
                  </span>
                  <button
                    @click.stop="editLesson(lesson)"
                    class="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
                  >
                    <EditIcon class="w-5 h-5" />
                  </button>
                  <button
                    @click="deleteLesson(lesson.lessonID)"
                    class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
                  >
                    <TrashIcon class="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <!-- Resources Grid -->
            <div class="p-6">
              <div v-if="resources.length === 0" class="text-center py-12">
                <FileIcon class="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p class="text-gray-500 text-lg mb-4">No resources added yet</p>
                <button
                  @click="addResourceToLesson(lesson.lessonID)"
                  class="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105"
                >
                  Add First Resource
                </button>
              </div>

              <div
                v-else
                class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                <div
                  v-for="resource in lesson.resources"
                  :key="resource.resourceID"
                  class="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border border-gray-200/50 hover:shadow-lg hover:shadow-gray-200/60 transition-all duration-300 hover:scale-105 group"
                >
                  <!-- Resource Icon -->
                  <div class="flex items-start justify-between mb-3">
                    <div class="flex items-center space-x-3">
                      <div
                        :class="[
                          'p-2 rounded-xl shadow-sm',
                          resource.type === 'video'
                            ? 'bg-gradient-to-br from-red-500 to-pink-600'
                            : resource.type === 'pdf'
                            ? 'bg-gradient-to-br from-red-600 to-orange-600'
                            : resource.type === 'document'
                            ? 'bg-gradient-to-br from-blue-500 to-indigo-600'
                            : 'bg-gradient-to-br from-green-500 to-emerald-600',
                        ]"
                      >
                        <PlayIcon
                          v-if="resource.type === 'video'"
                          class="w-5 h-5 text-white"
                        />
                        <FileTextIcon
                          v-else-if="resource.type === 'pdf'"
                          class="w-5 h-5 text-white"
                        />
                        <FileIcon
                          v-else-if="resource.type === 'document'"
                          class="w-5 h-5 text-white"
                        />
                        <LinkIcon v-else class="w-5 h-5 text-white" />
                      </div>
                      <div class="flex-1">
                        <h4
                          class="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors duration-300"
                        >
                          {{ resource.title }}
                        </h4>
                        <p class="text-sm text-gray-500 capitalize">
                          {{ resource.type }}
                        </p>
                      </div>
                    </div>
                    <div
                      class="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <button
                        @click="editResource(resource)"
                        class="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300"
                      >
                        <EditIcon class="w-4 h-4" />
                      </button>
                      <button
                        @click="deleteResource(resource.resourceID)"
                        class="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300"
                      >
                        <TrashIcon class="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <!-- Resource Details -->
                  <p class="text-sm text-gray-600 mb-3 line-clamp-2">
                    {{ resource.description }}
                  </p>

                  <!-- Resource Actions -->
                  <div class="flex items-center justify-between">
                    <div class="flex space-x-2">
                      <button
                        @click="previewResource(resource)"
                        class="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg transition-all duration-300"
                      >
                        Preview
                      </button>
                      <button
                        @click="downloadResource(resource)"
                        class="text-xs bg-emerald-100 hover:bg-emerald-200 text-emerald-700 px-3 py-1 rounded-lg transition-all duration-300"
                      >
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Add Resource Button for Lesson -->
              <div v-if="resources.length > 0" class="mt-6 text-center">
                <button
                  @click="addResourceToLesson(lesson.lessonID)"
                  class="bg-gradient-to-r from-gray-100 to-gray-200 hover:from-emerald-100 hover:to-green-100 text-gray-700 hover:text-emerald-700 px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 border-2 border-dashed border-gray-300 hover:border-emerald-300"
                >
                  <PlusIcon class="w-5 h-5 inline mr-2" />
                  Add Another Resource
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="lessons.length === 0" class="text-center py-16">
          <BookOpenIcon class="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h3 class="text-2xl font-bold text-gray-900 mb-4">
            No lessons created yet
          </h3>
          <p class="text-gray-600 mb-8 max-w-md mx-auto">
            Start by creating your first lesson to organize your course content
            and resources.
          </p>
          <button
            @click="showAddLessonModal = true"
            class="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105"
          >
            Create First Lesson
          </button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Lesson Modal -->
    <LessonCard
      :visible="showAddLessonModal || showEditLessonModal"
      :editMode="showEditLessonModal"
      :modelValue="lessonForm"
      @submit="submitLessonCard"
      @close="closeLessonModal"
    />

    <!-- Add/Edit Resource Modal -->
    <ResourceCard
      :visible="showAddResourceModal || showEditResourceModal"
      :editMode="showEditResourceModal"
      :resourceForm="resourceForm"
      :lessons="lessons"
      :resourceTypes="resourceTypes"
      @submit="saveResource"
      @close="closeResourceModal"
      @file-upload="handleFileUpload"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import TopNavbar from "../../component/Sidebar.vue";
import LessonCard from "../../component/LessonCard.vue";
import ResourceCard from "../../component/ResourceCard.vue";
import { useAuthStore } from "../../store/useAuthStore";
import { useCourseStore } from "../../store/useCourseStore";
import { useLessonStore } from "../../store/useLessonStore";
import { useResourceStore } from "../../store/useResourceStore";
import { fetchCourseByIdAPI } from "../../api/course";
import { createResourceAPI } from "../../api/resource";


import {
  ArrowLeftIcon,
  PlusIcon,
  BookOpenIcon,
  FileIcon,
  PlayIcon,
  FileTextIcon,
  LinkIcon,
  EditIcon,
  TrashIcon,
  ClockIcon,
  XIcon,
  UploadIcon,
  FolderPlusIcon,
} from "lucide-vue-next";

const route = useRoute();
const courseID = ref(route.params.courseID);

const lessonStore = useLessonStore();
lessonStore.fetchLessonsByCourse(courseID);

const resourceStore = useResourceStore();
const userStore = useAuthStore();
// resourceStore.fetchResourcesByLesson(lessonID)
// const resources = useResourceStore.resources

// Reactive data

const showAddLessonModal = ref(false);
const showEditLessonModal = ref(false);
const showAddResourceModal = ref(false);
const showEditResourceModal = ref(false);
const selectedLessonId = ref(null);
const course = ref(null);
const courseTitle = computed(
  () => course.value?.courseTitle || "Untitled Course"
);

// Form data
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

// Resource types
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

// Methods
const addResourceToLesson = (lessonID) => {
  selectedLessonId.value = lessonID;
  resourceForm.value.lessonID = lessonID;
  showAddResourceModal.value = true;
};

const editLesson = (lesson) => {
  lessonForm.value = { ...lesson };
  showEditLessonModal.value = true;
};

const deleteLesson = async (lessonID) => {
  const confirmed = confirm(
    "Are you sure you want to delete this lesson and all its resources?"
  );
  if (!confirmed) return;

  try {
    await lessonStore.deleteLesson(lessonID);
    await lessonStore.fetchLessonsByCourse(courseID.value);
    await resourceStore.fetchAllResourcesByCourse(lessonStore.lessons);
  } catch (error) {
    console.error("Failed to delete lesson:", error);
    toast.error("Failed to delete lesson.");
  }
};

const editResource = (resource) => {
  resourceForm.value = {
    resourceID: resource.resourceID,
    lessonID: resource.lessonID.toString(), // Ensure it matches the form select type
    title: resource.title,
    description: resource.description,
    type: resource.type,
    url: resource.url,
    file: null, // Allow optional file reupload
  };
  showEditResourceModal.value = true;
};

const deleteResource = async (resourceID) => {
  const confirmed = confirm("Are you sure you want to delete this resource?");
  if (!confirmed) return;
  try {
    // Call the store to delete from backend
    await resourceStore.deleteResource(resourceID);

    // Remove the resource from lesson.resources array
    lessons.value.forEach((lesson) => {
      if (lesson.resources) {
        lesson.resources = lesson.resources.filter(
          (resource) => resource.resourceID !== resourceID
        );
      }
    });

    // Optionally show success message
    // toast.success('Resource deleted successfully!');
  } catch (error) {
    console.error("Failed to delete resource:", error);
    alert("Failed to delete resource.");
  }
};

const saveResource = async (resourceData) => {
  const resourceID = resourceData.resourceID;
  let payload;
  let isFormData = false;

  if (resourceData.file) {
    isFormData = true;
    payload = new FormData();
    payload.append("lessonID", parseInt(resourceData.lessonID));
    payload.append("title", resourceData.title);
    payload.append("description", resourceData.description);
    payload.append("type", resourceData.type);
    payload.append("userID", userStore.userID);
    payload.append("file", resourceData.file);
  } else {
    payload = {
      lessonID: parseInt(resourceData.lessonID),
      title: resourceData.title,
      description: resourceData.description,
      type: resourceData.type,
      url: resourceData.url,
      userID: userStore.userID,
    };
  }

  try {
    if (showEditResourceModal.value) {
      const res = await resourceStore.updateResource(resourceData.resourceID, payload);
      console.log(res); // Should be the Axios response object
      if (res && res.data) {
        // Find the lesson and update the resource
        const lesson = lessonStore.lessons.find(
          (l) => l.lessonID === parseInt(resourceData.lessonID)
        );
        if (lesson && Array.isArray(lesson.resources)) {
          const resIndex = lesson.resources.findIndex(
            (r) => r.resourceID === resourceData.resourceID
          );
          if (resIndex !== -1) {
            lesson.resources[resIndex] = {
              ...lesson.resources[resIndex],
              ...resourceData,
              url: res.url || lesson.resources[resIndex].url,
            };
          }
        }
      }
    } else {
      const res = await createResourceAPI(payload); // bypass Pinia to get the resource response
      const newResource = res.data;

      const lesson = lessonStore.lessons.find(
        (l) => l.lessonID === parseInt(resourceData.lessonID)
      );
      if (lesson) {
        if (!lesson.resources) lesson.resources = [];
        lesson.resources.push(newResource);
      }

      // Also update resourceStore if needed
      resourceStore.resources.push(newResource);
    }
    const courseID = route.params.courseID;
    await lessonStore.fetchLessonsByCourse(courseID);
    const courseRes = await fetchCourseByIdAPI(courseID);
    await resourceStore.fetchAllResourcesByCourse(lessonStore.lessons);
    course.value = courseRes.data;

    closeResourceModal();
  } catch (error) {
    console.error("Failed to save resource:", error);
    // toast.error('Failed to save resource.')
  }
};

const closeLessonModal = () => {
  showAddLessonModal.value = false;
  showEditLessonModal.value = false;
  lessonForm.value = {
    lessonID: null,
    title: "",
    description: "",
  };
};

const closeResourceModal = () => {
  showAddResourceModal.value = false;
  showEditResourceModal.value = false;
  resourceForm.value = {
    resourceID: null,
    lessonID: "",
    title: "",
    description: "",
    type: "video",
    url: "",
    file: null,
  };
};

const handleFileUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    resourceForm.value.file = file;
    // In a real app, you would upload the file to a server
    resourceForm.value.url = `/upload/${file.name}`;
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
      ? resource.url                     // External link → open directly
      : `http://127.0.0.1:5000${resource.url}`; // Local file → serve from backend

  window.open(url, "_blank");
};


const downloadResource = async (resource) => {
  try {
    // 1. Fetch the file
    const response = await fetch(resource.url, {
      credentials: "include", // if auth cookies are needed
    });
    if (!response.ok) throw new Error("Network response was not ok.");

    // 2. Convert to Blob
    const blob = await response.blob();

    // 3. Create object URL
    const url = URL.createObjectURL(blob);

    // 4. Create hidden <a> with download attribute
    const link = document.createElement("a");
    link.href = url;
    // Use the original filename extension if you have it,
    // or fall back to the resource title
    const extension = resource.url.split(".").pop();
    link.download = `${resource.title || "download"}.${extension}`;
    link.style.display = "none";
    document.body.appendChild(link);

    // 5. Click it
    link.click();

    // 6. Cleanup
    URL.revokeObjectURL(url);
    document.body.removeChild(link);
  } catch (err) {
    console.error("Download failed:", err);
    alert("Sorry, the download failed. Please try again.");
  }
};

onMounted(async () => {
  // Get course ID from route params if needed
  const courseID = route.params.courseID;
  if (courseID) {
    await lessonStore.fetchLessonsByCourse(courseID);
    const courseRes = await fetchCourseByIdAPI(courseID);
    await resourceStore.fetchAllResourcesByCourse(lessonStore.lessons);
    course.value = courseRes.data;
  }
});

const submitLessonCard = (lessonData) => {
  console.log("SUBMIT:", lessonData);
  if (lessonData.lessonID) {
    console.log("Editing lesson...");
    editLessonCard(lessonData);
  } else {
    console.log("Creating lesson...");
    createLessonCard(lessonData);
  }
};

const createLessonCard = async (lessonData) => {
  try {
    await lessonStore.createLesson({
      courseID: route.params.courseID,
      userID: userStore.userID, // replace with how you get the userID
      title: lessonData.title,
      description: lessonData.description,
    });

    await lessonStore.fetchLessonsByCourse(route.params.courseID);
    await resourceStore.fetchAllResourcesByCourse(lessonStore.lessons);
    showAddLessonModal.value = false;
    // toast.success("Lesson created successfully!");
  } catch (error) {
    console.error("Failed to create lesson:", error);
    toast.error("Failed to create lesson.");
  }
};

const editLessonCard = async (lessonData) => {
  try {
    await lessonStore.updateLesson(lessonData.lessonID, {
      title: lessonData.title,
      description: lessonData.description,
    });

    await lessonStore.fetchLessonsByCourse(courseID.value);
    showEditLessonModal.value = false;
    toast.success("Lesson updated successfully!");
  } catch (error) {
    console.error("Failed to update lesson:", error);
    toast.error("Failed to update lesson.");
  }
};
</script>

<style scoped>
/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Modern glassmorphism effects */
.backdrop-blur-lg {
  backdrop-filter: blur(16px);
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
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.3);
}

/* Smooth hover transforms */
.hover\:scale-105:hover {
  transform: scale(1.05);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #10b981, #22c55e);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #059669, #16a34a);
}
</style>