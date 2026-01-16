<template>
  <div
    v-if="visible"
    class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    @click.self="close"
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-gray-900">
            {{ editMode ? 'Edit Resource' : 'Add New Resource' }}
          </h2>
          <button
            @click="close"
            class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <XIcon class="w-6 h-6" />
          </button>
        </div>

        <form @submit.prevent="submit" class="space-y-6">
          <!-- Resource Type Selection -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">Resource Type</label>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                v-for="type in resourceTypes"
                :key="type.value"
                type="button"
                @click="localResourceForm.type = type.value"
                :class="[
                  'p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center space-y-2',
                  localResourceForm.type === type.value
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                ]"
              >
                <component :is="type.icon" class="w-6 h-6" />
                <span class="text-sm font-medium">{{ type.label }}</span>
              </button>
            </div>
          </div>

          <!-- Lesson Selection -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Assign to Lesson</label>
            <select
              v-model="localResourceForm.lessonID"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
            >
              <option value="">Select a lesson</option>
              <option v-for="lesson in lessons" :key="lesson.lessonID" :value="lesson.lessonID">
                {{ lesson.title }}
              </option>
            </select>
          </div>

          <!-- Resource Title -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Resource Title</label>
            <input
              v-model="localResourceForm.title"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
              placeholder="Enter resource title"
            />
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              v-model="localResourceForm.description"
              rows="3"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
              placeholder="Enter resource description"
            ></textarea>
          </div>

          <!-- File or URL -->
          <div v-if="localResourceForm.type === 'link'">
            <label class="block text-sm font-medium text-gray-700 mb-2">URL</label>
            <input
              v-model="localResourceForm.url"
              type="url"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
              placeholder="https://example.com"
            />
          </div>

          <div v-else>
            <label class="block text-sm font-medium text-gray-700 mb-2">Upload File</label>
            <div
              class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-emerald-500 transition-colors duration-300"
              @click="$refs.fileInput.click()"
            >
              <UploadIcon class="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p class="text-gray-600 mb-2">Click to upload or drag and drop</p>
              <p class="text-sm text-gray-500">
                {{ localResourceForm.type === 'video' ? 'MP4, AVI, MOV up to 500MB' : 'PDF, DOC, DOCX up to 50MB' }}
              </p>
              <input
                ref="fileInput"
                type="file"
                :accept="getFileAccept(localResourceForm.type)"
                class="hidden"
                @change="handleFileUpload"
              />
            </div>
          </div>

          <!-- Buttons -->
          <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              @click="close"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white rounded-xl font-medium transition-all duration-300 hover:scale-105"
            >
              {{ editMode ? 'Update Resource' : 'Add Resource' }}
            </button>
          </div>
        </form>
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
      localResourceForm.value = { ...props.resourceForm }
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

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    localResourceForm.value.file = file           // ✅ Bind to form
    emit('file-upload', event)                    // Optional if needed by parent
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
