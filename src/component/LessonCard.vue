<template>
  <div
    v-if="visible"
    class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    @click.self="close"
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full">
      <div class="p-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-gray-900">
            {{ editMode ? 'Edit Lesson' : 'Add New Lesson' }}
          </h2>
          <button
            @click="close"
            class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <XIcon class="w-6 h-6" />
          </button>
        </div>

        <form @submit.prevent="submit" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Lesson Title</label>
            <input
              v-model="localForm.title"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
              placeholder="Enter lesson title"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              v-model="localForm.description"
              rows="3"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
              placeholder="Enter lesson description"
            ></textarea>
          </div>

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
              {{ editMode ? 'Update Lesson' : 'Create Lesson' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { XIcon } from 'lucide-vue-next'

const props = defineProps({
  visible: Boolean,
  editMode: Boolean,
  modelValue: Object
})

const emit = defineEmits(['update:modelValue', 'submit', 'close'])

const localForm = ref({ title: '', description: '' })

watch(
  () => props.modelValue,
  (val) => {
    if (val) localForm.value = { ...val }
  },
  { immediate: true, deep: true }
)

const close = () => {
  emit('close')
}

const submit = () => {
  emit('submit', localForm.value)
  emit('update:modelValue', localForm.value)
  close()
}
</script>
