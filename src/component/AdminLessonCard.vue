<template>
  <div
    v-if="visible"
    class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    @click.self="close"
  >
    <div class="relative max-w-3xl w-full">
      <!-- Neon glow background -->
      <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
      
      <!-- Main modal -->
      <div class="relative bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-3xl">
        <div class="p-8">
          <div class="flex items-center justify-between mb-8">
            <h2 class="text-3xl font-black bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              {{ editMode ? 'EDIT LESSON' : 'ADD NEW LESSON' }}
            </h2>
            <button
              @click="close"
              class="text-gray-400 hover:text-white hover:bg-gray-800 p-3 rounded-xl transition-all duration-300"
            >
              <XIcon class="w-8 h-8" />
            </button>
          </div>

          <form @submit.prevent="submit" class="space-y-8">
            <!-- Lesson Title -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-3">LESSON TITLE</label>
              <div class="relative">
                <!-- Input glow background -->
                <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-xl blur"></div>
                <input
                  v-model="localForm.title"
                  type="text"
                  required
                  class="relative w-full px-6 py-4 bg-gray-800/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-white placeholder-gray-400 font-medium transition-all duration-300"
                  placeholder="Enter lesson title"
                />
              </div>
            </div>

            <!-- Lesson Description -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-3">LESSON DESCRIPTION</label>
              <div class="relative">
                <!-- Textarea glow background -->
                <div class="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl blur"></div>
                <textarea
                  v-model="localForm.description"
                  rows="5"
                  class="relative w-full px-6 py-4 bg-gray-800/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-white placeholder-gray-400 font-medium transition-all duration-300 resize-none"
                  placeholder="Enter detailed lesson description"
                ></textarea>
              </div>
            </div>

            <!-- Lesson Priority (Admin feature) -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-4">LESSON PRIORITY</label>
              <div class="grid grid-cols-3 gap-4">
                <button
                  v-for="priority in lessonPriorities"
                  :key="priority.value"
                  type="button"
                  @click="localForm.priority = priority.value"
                  :class="[
                    'group relative p-4 rounded-xl border-2 transition-all duration-300 font-black text-center hover:scale-105',
                    localForm.priority === priority.value
                      ? priority.activeClass
                      : 'border-gray-600 bg-gray-800/50 text-gray-400 hover:text-gray-300 hover:border-gray-500'
                  ]"
                >
                  <!-- Glow effect for selected -->
                  <div
                    v-if="localForm.priority === priority.value"
                    class="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl blur"
                  ></div>
                  <div class="relative flex flex-col items-center space-y-2">
                    <component :is="priority.icon" class="w-6 h-6" />
                    <span>{{ priority.label }}</span>
                  </div>
                </button>
              </div>
            </div>

            <!-- Lesson Order/Sequence -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-3">LESSON ORDER</label>
              <div class="relative">
                <div class="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl blur"></div>
                <input
                  v-model.number="localForm.order"
                  type="number"
                  min="1"
                  class="relative w-full px-6 py-4 bg-gray-800/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-white placeholder-gray-400 font-medium transition-all duration-300"
                  placeholder="Enter lesson order (1, 2, 3...)"
                />
              </div>
              <p class="text-sm text-gray-500 mt-2 font-medium">
                Set the order in which this lesson appears in the course
              </p>
            </div>

            <!-- Estimated Duration -->
            <div>
              <label class="block text-lg font-black text-emerald-400 mb-3">ESTIMATED DURATION (MINUTES)</label>
              <div class="relative">
                <div class="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl blur"></div>
                <input
                  v-model.number="localForm.duration"
                  type="number"
                  min="1"
                  class="relative w-full px-6 py-4 bg-gray-800/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-white placeholder-gray-400 font-medium transition-all duration-300"
                  placeholder="Enter estimated duration in minutes"
                />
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
                {{ editMode ? 'UPDATE LESSON' : 'CREATE LESSON' }}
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
import { 
  XIcon, 
  CheckCircleIcon, 
  ClockIcon, 
  XCircleIcon,
  AlertTriangleIcon,
  ArrowUpIcon,
  MinusIcon
} from 'lucide-vue-next'

const props = defineProps({
  visible: Boolean,
  editMode: Boolean,
  modelValue: Object
})

const emit = defineEmits(['update:modelValue', 'submit', 'close'])

const localForm = ref({ 
  title: '', 
  description: '',
  priority: 'normal',
  order: 1,
  duration: 30
})

// Lesson priority options
const lessonPriorities = [
  {
    value: 'low',
    label: 'LOW',
    icon: MinusIcon,
    activeClass: 'border-gray-500 bg-gray-500/20 text-gray-400 shadow-lg shadow-gray-500/25'
  },
  {
    value: 'normal',
    label: 'NORMAL',
    icon: MinusIcon,
    activeClass: 'border-blue-500 bg-blue-500/20 text-blue-400 shadow-lg shadow-blue-500/25'
  },
  {
    value: 'high',
    label: 'HIGH',
    icon: AlertTriangleIcon,
    activeClass: 'border-red-500 bg-red-500/20 text-red-400 shadow-lg shadow-red-500/25'
  }
]

watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      localForm.value = { 
        title: '',
        description: '',
        priority: 'normal',
        order: 1,
        duration: 30,
        ...val 
      }
    }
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
