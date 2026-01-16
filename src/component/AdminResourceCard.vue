<template>
  <div
    v-if="visible"
    class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    @click.self="close"
  >
    <div class="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <!-- Neon glow background -->
      <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
      
      <!-- Main modal -->
      <div class="relative bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-3xl">
        <div class="p-8">
          <div class="flex items-center justify-between mb-8">
            <h2 class="text-3xl font-black bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              {{ editMode ? 'EDIT RESOURCE' : 'ADD NEW RESOURCE' }}
            </h2>
            <button
              @click="close"
              class="text-gray-400 hover:text-white hover:bg-gray-800 p-3 rounded-xl transition-all duration-300"
            >
              <XIcon class="w-8 h-8" />
            </button>
          </div>

          <form @submit.prevent="submit" class="space-y-8">
            <!-- Resource Type Selection -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-4">RESOURCE TYPE</label>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button
                  v-for="type in resourceTypes"
                  :key="type.value"
                  type="button"
                  @click="localResourceForm.type = type.value"
                  :class="[
                    'group relative p-6 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center space-y-3 hover:scale-105',
                    localResourceForm.type === type.value
                      ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/25'
                      : 'border-gray-600 hover:border-gray-500 text-gray-400 hover:text-gray-300 bg-gray-800/50'
                  ]"
                >
                  <!-- Glow effect for selected -->
                  <div
                    v-if="localResourceForm.type === type.value"
                    class="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-2xl blur"
                  ></div>
                  <div class="relative">
                    <component :is="type.icon" class="w-8 h-8" />
                    <span class="block text-sm font-black mt-2">{{ type.label.toUpperCase() }}</span>
                  </div>
                </button>
              </div>
            </div>

            <!-- Lesson Selection -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-3">ASSIGN TO LESSON</label>
              <select
                v-model="localResourceForm.lessonID"
                required
                class="w-full px-6 py-4 bg-gray-800/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-white font-medium transition-all duration-300"
              >
                <option value="" class="bg-gray-800">Select a lesson</option>
                <option 
                  v-for="lesson in lessons" 
                  :key="lesson.lessonID" 
                  :value="lesson.lessonID"
                  class="bg-gray-800"
                >
                  {{ lesson.title }}
                </option>
              </select>
            </div>

            <!-- Resource Title -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-3">RESOURCE TITLE</label>
              <input
                v-model="localResourceForm.title"
                type="text"
                required
                class="w-full px-6 py-4 bg-gray-800/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-white placeholder-gray-400 font-medium transition-all duration-300"
                placeholder="Enter resource title"
              />
            </div>

            <!-- Description -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-3">DESCRIPTION</label>
              <textarea
                v-model="localResourceForm.description"
                rows="4"
                class="w-full px-6 py-4 bg-gray-800/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-white placeholder-gray-400 font-medium transition-all duration-300 resize-none"
                placeholder="Enter resource description"
              ></textarea>
            </div>

            <!-- File or URL -->
            <div v-if="localResourceForm.type === 'link'">
              <label class="block text-lg font-black text-emerald-400 mb-3">RESOURCE URL</label>
              <input
                v-model="localResourceForm.url"
                type="url"
                required
                class="w-full px-6 py-4 bg-gray-800/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-white placeholder-gray-400 font-medium transition-all duration-300"
                placeholder="https://example.com"
              />
            </div>

            <div v-else>
              <label class="block text-lg font-black text-emerald-400 mb-3">UPLOAD FILE</label>
              <div class="relative">
                <!-- Glow background -->
                <div class="absolute inset-0 bg-gradient-to-r from-gray-700/20 to-gray-800/20 rounded-2xl blur"></div>
                <div
                  class="relative border-2 border-dashed border-gray-600 hover:border-emerald-500/50 rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer group bg-gray-800/30"
                  @click="$refs.fileInput.click()"
                >
                  <UploadIcon class="w-16 h-16 text-gray-500 group-hover:text-emerald-400 mx-auto mb-4 transition-colors duration-300" />
                  <p class="text-gray-300 group-hover:text-white mb-2 font-medium text-lg">
                    Click to upload or drag and drop
                  </p>
                  <p class="text-sm text-gray-500 font-medium">
                    {{ getFileTypeDescription(localResourceForm.type) }}
                  </p>
                  
                  <!-- File selected indicator -->
                  <div v-if="localResourceForm.file" class="mt-4 p-3 bg-emerald-500/20 border border-emerald-500/50 rounded-xl">
                    <p class="text-emerald-400 font-black">
                      ✓ FILE SELECTED: {{ localResourceForm.file.name }}
                    </p>
                  </div>

                  <input
                    ref="fileInput"
                    type="file"
                    :accept="getFileAccept(localResourceForm.type)"
                    class="hidden"
                    @change="handleFileUpload"
                  />
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex justify-end space-x-6 pt-8 border-t border-gray-700">
              <button
                type="button"
                @click="close"
                class="px-8 py-4 border border-gray-600 text-gray-300 rounded-xl hover:bg-gray-800 hover:text-white transition-all duration-300 font-black"
              >
                CANCEL
              </button>
              <button
                type="submit"
                class="px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white rounded-xl font-black transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-500/25"
              >
                {{ editMode ? 'UPDATE RESOURCE' : 'ADD RESOURCE' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { XIcon, UploadIcon } from 'lucide-vue-next'

const props = defineProps({
  visible: Boolean,
  editMode: Boolean,
  resourceForm: Object,
  lessons: Array,
  resourceTypes: Array
})

const emit = defineEmits(['submit', 'close', 'file-upload'])

const localResourceForm = ref({})

watch(
  () => props.visible,
  (isVisible) => {
    if (isVisible) {
      localResourceForm.value = { 
        ...props.resourceForm
      }
    }
  },
  { immediate: true }
)

const getFileAccept = (type) => {
  switch (type) {
    case 'video':
      return 'video/*'
    case 'pdf':
      return '.pdf'
    case 'document':
      return '.doc,.docx,.txt'
    default:
      return '*/*'
  }
}

const getFileTypeDescription = (type) => {
  switch (type) {
    case 'video':
      return 'MP4, AVI, MOV up to 500MB'
    case 'pdf':
      return 'PDF files up to 50MB'
    case 'document':
      return 'DOC, DOCX, TXT up to 50MB'
    default:
      return 'All file types supported'
  }
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    localResourceForm.value.file = file
    emit('file-upload', event)
  }
}

const submit = () => {
  emit('submit', localResourceForm.value)
  emit('close')
}

const close = () => {
  emit('close')
}
</script>

<style scoped>
/* Cyberpunk animations */
@keyframes pulse-glow {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Enhanced transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* Cyberpunk focus states */
input:focus, select:focus, textarea:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.5), 0 0 20px rgba(16, 185, 129, 0.3);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #10b981, #06b6d4);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #059669, #0891b2);
}
</style>
