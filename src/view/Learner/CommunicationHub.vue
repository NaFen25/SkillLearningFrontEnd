<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />
    <!-- Header Section -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-4xl font-bold text-gray-900 mb-2">
              Communication Hub
            </h1>
            <p class="text-xl text-gray-600">
              Connect with skill providers through chat and video meetings
            </p>
          </div>
          <div class="flex items-center space-x-4"></div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar - Providers List -->
        <div class="lg:col-span-1">
          <div
            class="bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden"
          >
            <!-- Header -->
            <div class="p-6 border-b border-gray-200">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">
                Active Conversations
              </h3>
              <p class="text-sm text-gray-500">
                Skill Provider List
              </p>
            </div>
            <!-- Providers List -->
            <div class="max-h-96 overflow-y-auto">
              <div
                v-for="provider in filteredProviders"
                :key="provider.userID"
                @click="selectProvider(provider)"
                :class="[
                  'p-4 border-b border-gray-200 cursor-pointer transition-all duration-200 hover:bg-gray-50',
                  selectedProvider?.userID === provider.userID
                    ? 'bg-blue-50 border-l-4 border-l-blue-500'
                    : '',
                ]"
              >
                <div class="flex items-center space-x-3">
                  <div class="relative">
                    <img
                      :src="
                        provider.avatar
                          ? `http://localhost:5000/upload/avatar/${provider.avatar}`
                          : ''
                      "
                      :alt="provider.username"
                      class="w-10 h-10 rounded-full border-2 border-gray-200"
                    />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-semibold text-gray-900 truncate">
                      {{ provider.username }}
                    </p>
                    <p class="text-xs text-gray-500 truncate">
                      {{ provider.expertise }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <!-- Quick Actions -->
            <!-- <div class="p-4 border-t border-gray-200">
              <button
                @click="showProviderSearch = true"
                class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <PlusIcon class="w-4 h-4" />
                <span>Find New Providers</span>
              </button>
            </div> -->
          </div>
        </div>
        <!-- Main Chat Area -->
        <div class="lg:col-span-3">
          <div
            v-if="!selectedProvider"
            class="bg-white rounded-xl border border-gray-200 shadow-lg h-96 flex items-center justify-center"
          >
            <div class="text-center">
              <MessageCircleIcon class="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Select a Provider
              </h3>
              <p class="text-gray-600">
                Choose a skill provider to start chatting or schedule a meeting
              </p>
            </div>
          </div>
          <div
            v-else
            class="bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden"
          >
            <!-- Chat Header -->
            <div class="p-6 border-b border-gray-200 bg-gray-50">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                  <div class="relative">
                    <img
                      :src="
                        selectedProvider.avatar
                          ? `http://localhost:5000/upload/avatar/${selectedProvider.avatar}`
                          : ''
                      "
                      :alt="selectedProvider.username"
                      class="w-12 h-12 rounded-full border-2 border-gray-200"
                    />
                  </div>
                  <div>
                    <h3 class="text-lg font-bold text-gray-900">
                      {{ selectedProvider.username }}
                    </h3>
                    <p class="text-sm text-gray-600">
                      {{ selectedProvider.expertise }}
                    </p>
                    <div class="flex items-center space-x-2 mt-1">
                      <span class="text-sm text-gray-600">Skill Provider</span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center space-x-3">
                  <!-- View Profile Button -->
                  <button
                    @click="viewProviderProfile(selectedProvider)"
                    class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2"
                  >
                    <EyeIcon class="w-5 h-5" />
                    <span class="hidden sm:inline">View Profile</span>
                  </button>

                  <button
                    @click="startCall"
                    class="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2"
                  >
                    <VideoIcon class="w-5 h-5" />
                    <span class="hidden sm:inline">Video Call</span>
                  </button>
                </div>
              </div>
            </div>
            <!-- Messages Area -->
            <div
              class="h-96 overflow-y-auto p-6 space-y-4"
              ref="messagesContainer"
            >
              <div
                v-for="message in currentMessages"
                :key="message.id"
                :class="[
                  'flex',
                  message.senderID === authStore.user.id
                    ? 'justify-end'
                    : 'justify-start',
                ]"
              >
                <div
                  :class="[
                    'max-w-xs lg:max-w-md px-4 py-3 rounded-2xl',
                    message.senderID === authStore.user.id
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-900',
                  ]"
                >
                  <p class="text-sm">{{ message.message }}</p>
                  <p
                    :class="[
                      'text-xs mt-1',
                      message.senderID === authStore.user.id
                        ? 'text-gray-300'
                        : 'text-gray-500',
                    ]"
                  >
                    {{ formatTime(message.timestamp) }}
                  </p>
                </div>
              </div>
            </div>
            <!-- Message Input -->
            <div class="p-6 border-t border-gray-200">
              <div class="flex items-center space-x-4">
                <div class="flex-1 relative">
                  <input
                    v-model="newMessage"
                    @keypress.enter="sendMessage"
                    type="text"
                    placeholder="Type your message..."
                    class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all duration-200"
                  />
                </div>
                <button
                  @click="sendMessage"
                  :disabled="!newMessage.trim()"
                  class="bg-black hover:bg-gray-800 disabled:bg-gray-300 text-white p-3 rounded-lg transition-all duration-300"
                >
                  <SendIcon class="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Provider Search Modal -->
    <div
      v-if="showProviderSearch"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="showProviderSearch = false"
    >
      <div
        class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
      >
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-2xl font-bold text-gray-900">
              Find Skill Providers
            </h3>
            <button
              @click="showProviderSearch = false"
              class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              <XIcon class="w-6 h-6" />
            </button>
          </div>
          <div class="relative">
            <SearchIcon
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
            />
            <input
              v-model="providerSearchQuery"
              type="text"
              placeholder="Search by skill, expertise, or name..."
              class="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
            />
          </div>
        </div>
        <div class="p-6 overflow-y-auto max-h-96">
          <div class="grid grid-cols-1 gap-4">
            <div
              v-for="provider in availableProviders"
              :key="provider.id"
              class="p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 cursor-pointer"
              @click="connectToProvider(provider)"
            >
              <div class="flex items-center space-x-4">
                <img
                  :src="
                    provider.avatar
                      ? `http://localhost:5000/upload/avatar/${provider.avatar}`
                      : ''
                  "
                  :alt="provider.username"
                  class="w-12 h-12 rounded-full border-2 border-gray-200"
                />
                <div class="flex-1">
                  <h4 class="font-bold text-gray-900">
                    {{ provider.username }}
                  </h4>
                  <p class="text-sm text-gray-600">{{ provider.expertise }}</p>
                  <div class="flex items-center space-x-4 mt-2">
                    <div class="flex items-center space-x-1">
                      <StarIcon class="w-4 h-4 text-yellow-400 fill-current" />
                      <span class="text-sm text-gray-600">{{
                        provider.rating
                      }}</span>
                    </div>
                    <span
                      class="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                    >
                      {{ provider.responseTime }}
                    </span>
                  </div>
                </div>
                <button
                  class="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
                >
                  Connect
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Video Call Modal -->
    <div
      v-if="showVideoCall"
      class="fixed inset-0 bg-black z-50 flex items-center justify-center"
    >
      <div class="w-full h-full relative">
        <!-- Video Area -->
        <div
          class="w-full h-full bg-gray-900 flex items-center justify-center space-x-4 px-6"
        >
          <video
            ref="localVideo"
            autoplay
            muted
            playsinline
            class="w-1/2 h-auto rounded-xl border-4 border-green-500"
          ></video>
          <video
            ref="remoteVideo"
            autoplay
            playsinline
            class="w-1/2 h-auto rounded-xl border-4 border-blue-500"
          ></video>
        </div>
        <!-- Call Controls -->
        <div
          class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4"
        >
          <button
            @click="toggleMute"
            :class="[
              'p-4 rounded-full transition-all duration-300',
              isMuted
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-gray-700 hover:bg-gray-600',
            ]"
          >
            <MicIcon v-if="!isMuted" class="w-6 h-6 text-white" />
            <MicOffIcon v-else class="w-6 h-6 text-white" />
          </button>
          <button
            @click="toggleVideo"
            :class="[
              'p-4 rounded-full transition-all duration-300',
              isVideoOff
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-gray-700 hover:bg-gray-600',
            ]"
          >
            <VideoIcon v-if="!isVideoOff" class="w-6 h-6 text-white" />
            <VideoOffIcon v-else class="w-6 h-6 text-white" />
          </button>
          <button
            @click="handleEndCall"
            class="p-4 bg-red-500 hover:bg-red-600 rounded-full transition-all duration-300"
          >
            <PhoneOffIcon class="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </div>
    <!-- Provider Profile Modal -->
    <div
      v-if="showProviderProfile"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="showProviderProfile = false"
    >
      <div
        class="bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-[75vh] overflow-y-auto"
      >
        <!-- Header -->
        <div
          class="p-6 border-b border-gray-200 flex justify-between items-center"
        >
          <h3 class="text-2xl font-semibold text-gray-900">Provider Profile</h3>
          <button
            @click="showProviderProfile = false"
            class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition"
          >
            <XIcon class="w-6 h-6" />
          </button>
        </div>

        <!-- Body -->
        <div class="p-6 space-y-6">
          <!-- Avatar & Basic Info -->
          <div
            class="flex flex-col sm:flex-row items-center sm:items-start gap-6"
          >
            <img
              :src="
                selectedProvider?.avatar
                  ? `http://localhost:5000/upload/avatar/${selectedProvider.avatar}`
                  : ''
              "
              :alt="selectedProvider?.username"
              class="w-24 h-24 rounded-full border-4 border-gray-200 object-cover"
            />
            <div class="text-center sm:text-left">
              <h4 class="text-2xl font-bold text-gray-800">
                {{ selectedProvider?.username }}
              </h4>
              <p class="text-sm text-gray-500 mt-1">
                {{ selectedProvider?.expertise || "Skill Provider" }}
              </p>
              <p class="mt-2 text-yellow-300 font-semibold">
                ★
                <span class="text-black"
                  >Rating: {{ selectedProvider?.rating || "N/A" }}</span
                >
              </p>
            </div>
          </div>

          <!-- Info Sections -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <div class="bg-gray-50 p-4 rounded-xl">
              <h5 class="font-medium text-gray-600 mb-1">Email</h5>
              <p>{{ selectedProvider?.email || "N/A" }}</p>
            </div>

            <div class="bg-gray-50 p-4 rounded-xl">
              <h5 class="font-medium text-gray-600 mb-1">Education</h5>
              <p>{{ selectedProvider?.education || "Not specified." }}</p>
            </div>

            <div class="bg-gray-50 p-4 rounded-xl col-span-full">
              <h5 class="font-medium text-gray-600 mb-1">Bio</h5>
              <p class="text-gray-800 whitespace-pre-line">
                {{ selectedProvider?.bio || "No bio provided." }}
              </p>
            </div>

            <div class="bg-gray-50 p-4 rounded-xl col-span-full">
              <h5 class="font-medium text-gray-600 mb-1">Experience</h5>
              <p class="text-gray-800 whitespace-pre-line">
                {{ selectedProvider?.experience || "Not specified." }}
              </p>
            </div>

            <div class="bg-gray-50 p-4 rounded-xl col-span-full">
              <h5 class="font-medium text-gray-600 mb-1">Skills</h5>
              <p class="text-gray-800 whitespace-pre-line">
                {{ selectedProvider?.skills || "Not specified." }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Incoming Call Confirmation Modal -->
    <div
      v-if="isIncomingCall"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <div
        class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6"
      >
        <!-- Icon + Heading -->
        <div class="flex items-center space-x-4">
          <div
            class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <PhoneIcon class="w-6 h-6 text-gray-600" />
          </div>
          <h2 class="text-xl font-bold text-gray-900">Incoming Call</h2>
        </div>
        <!-- Caller Info -->
        <p class="text-gray-700 leading-relaxed">
          📞 Incoming call from
          <strong class="text-gray-900">Provider {{ incomingCallerID }}</strong>
        </p>
        <!-- Action Buttons -->
        <div class="flex justify-end space-x-3 pt-4">
          <button
            @click="declineIncomingCall"
            class="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Decline
          </button>
          <button
            @click="acceptIncomingCall"
            class="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition font-semibold"
          >
            Accept Call
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import TopNavbar from "../../component/Sidebar.vue";
import { useAuthStore } from "../../store/useAuthStore";
import { io } from "socket.io-client";
import { useChatStore } from "../../store/useChatStore";
import { useCallHandler } from "../../service/useCallHandler";
import { useCourseStore } from "../../store/useCourseStore";
import { useFeedbackStore } from "../../store/useFeedbackStore";

import {
  EyeIcon,
  SearchIcon,
  MessageCircleIcon,
  VideoIcon,
  PhoneIcon,
  CalendarIcon,
  StarIcon,
  PlusIcon,
  SendIcon,
  PaperclipIcon,
  XIcon,
  MicIcon,
  MicOffIcon,
  VideoOffIcon,
  PhoneOffIcon,
} from "lucide-vue-next";
import { fetchProviderProfileByUserIdAPI } from "../../api/provider";

const router = useRouter();
const chatStore = useChatStore();
const authStore = useAuthStore();
const socket = io("http://localhost:5000");
// Register userID with backend for signaling
if (authStore && authStore.user && authStore.user.id) {
  socket.emit("register", authStore.user.id);
}

// Reactive data
const searchQuery = ref("");
const providerSearchQuery = ref("");
const selectedProvider = ref(null);
const newMessage = ref("");
const showScheduleMeeting = ref(false);
const showProviderSearch = ref(false);
// const showVideoCall = ref(false);
const messagesContainer = ref(null);
const messages = ref({});
const providers = computed(() => authStore.providers);
const currentThreadID = ref(null);
const incomingCallOffer = ref(null);
const showProviderProfile = ref(false);

// Call states
// const isMuted = ref(false);
// const isVideoOff = ref(false);
// const isIncomingCall = ref(false);
// const incomingCallerID = ref(null);
// const incomingOffer = ref(null);
const callDuration = ref("00:00");
let localStream = null;
let remoteStream = null;
let peerConnection = null;
const bufferedCandidates = ref([]);
const localVideo = ref(null);
const remoteVideo = ref(null);
const {
  showVideoCall,
  startVideoCall,
  acceptCall,
  declineCall,
  toggleMute,
  toggleVideo,
  isMuted,
  isVideoOff,
  isIncomingCall,
  incomingCallerID,
  setupSocketEvents,
  clearCall,
  endCall,
} = useCallHandler({
  authStore,
  localVideo,
  remoteVideo,
  onCallEnd: () => {
    callDuration.value = "00:00";
  },
});
const rtcConfig = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" }, // Use free STUN for now
  ],
};

// Meeting form
const meetingForm = ref({
  title: "",
  datetime: "",
  duration: "60",
  type: "video",
  notes: "",
});

// Computed properties
const filteredProviders = computed(() => {
  if (!searchQuery.value) return providers.value;
  return providers.value.filter(
    (provider) =>
      provider.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      provider.expertise.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const currentMessages = computed(() => {
  if (!selectedProvider.value) return [];
  return messages.value[selectedProvider.value.userID] || [];
});

// Methods
const averageRating = ref(0);
const courseStore = useCourseStore();
const feedBackStore = useFeedbackStore();
const viewProviderProfile = async (provider) => {
  selectedProvider.value = provider;
  showProviderProfile.value = true;
  const profileData = await fetchProviderProfileByUserIdAPI(provider.userID);
  selectedProvider.value = { ...selectedProvider.value, ...profileData.data };
  // Calculate average rating
  await courseStore.fetchCoursesByUserID(provider.userID); // Use provider ID here
  await feedBackStore.fetchAllFeedbacks();

  const myCourseIDs = courseStore.courses.map((c) => c.courseID);
  const myFeedbacks = feedBackStore.feedbacks.filter(
    (f) => myCourseIDs.includes(f.courseID) && f.courseRating
  );
  const totalRating = myFeedbacks.reduce(
    (sum, f) => sum + Number(f.courseRating),
    0
  );

  const avg = myFeedbacks.length
    ? (totalRating / myFeedbacks.length).toFixed(1)
    : "N/A";
  selectedProvider.value.rating = avg;
};

const selectProvider = async (provider) => {
  selectedProvider.value = provider;

  try {
    // Get or create the chat thread
    const response = await chatStore.createOrGetThread(
      authStore.user.id,
      provider.userID
    );

    console.log(response);
    currentThreadID.value = response.threadID;

    // Join the thread via socket
    socket.emit("join-thread", currentThreadID.value);

    // Fetch messages from backend and store
    await chatStore.fetchMessages(currentThreadID.value);
    messages.value[provider.userID] = [...chatStore.messages];

    nextTick(scrollToBottom);
  } catch (error) {
    console.error("Error selecting provider:", error);
  }
};

const sendMessage = async () => {
  if (!newMessage.value.trim() || !selectedProvider.value) return;

  const providerID = selectedProvider.value.userID;
  const senderID = authStore.user.id; // ensure this is the correct field

  if (!currentThreadID.value) {
    console.error("No thread ID — cannot send message");
    return;
  }

  const payload = {
    threadID: currentThreadID.value,
    senderID,
    receiverID: providerID,
    message: newMessage.value.trim(),
  };

  console.log("Sending message payload:", payload);

  try {
    await chatStore.sendMessage(payload);
    socket.emit("chat-message", payload);
  } catch (err) {
    console.error("Error sending message:", err);
    return;
  }

  if (!messages.value[providerID]) {
    messages.value[providerID] = [];
  }

  newMessage.value = "";
  nextTick(scrollToBottom);

  // Optional: fake response
  setTimeout(() => {
    if (!selectedProvider.value) return;
    // messages.value[providerID].push({
    //   id: Date.now() + 1,
    //   senderID: providerID,
    //   sender: "provider",
    //   message: "Thanks for your message! I'll get back to you shortly.",
    //   timestamp: new Date(),
    // });
    nextTick(scrollToBottom);
  }, 2000);
};

const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
};

const formatTime = (timestamp) => {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(timestamp);
};

const startCall = () => {
  startVideoCall(selectedProvider.value.userID, callDuration);
};

const handleEndCall = () => {
  if (selectedProvider.value) {
    endCall(selectedProvider.value.userID);
  }
};

const startAudioCall = () => {
  alert("Audio call feature will be implemented with WebRTC");
};

const scheduleMeeting = () => {
  // Here you would typically send the meeting data to your backend
  console.log("Scheduling meeting:", meetingForm.value);
  alert("Meeting scheduled successfully!");
  showScheduleMeeting.value = false;

  // Reset form
  meetingForm.value = {
    title: "",
    datetime: "",
    duration: "60",
    type: "video",
    notes: "",
  };
};

const connectToProvider = (provider) => {
  // Add provider to the main list
  providers.value.push({
    ...provider,
    unreadCount: 0,
    isOnline: Math.random() > 0.5, // Random online status
  });

  // Initialize empty message array
  messages.value[provider.id] = [];

  showProviderSearch.value = false;
  selectProvider(provider);
};

watch(currentThreadID, async () => {
  console.log(currentThreadID);
  socket.emit("join-thread", currentThreadID.value);
});

const startTimer = (callDuration) => {
  let seconds = 0;
  callTimer = setInterval(() => {
    seconds++;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    callDuration.value = `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }, 1000);
};

const acceptIncomingCall = () => {
  acceptCall(callDuration);
};
//   try {
//     showVideoCall.value = true;
//     isIncomingCall.value = false;

//     // 1. Get media stream
//     localStream = await navigator.mediaDevices.getUserMedia({
//       video: true,
//       audio: true,
//     });
//     localVideo.value.srcObject = localStream;

//     // 2. Initialize PeerConnection
//     peerConnection = new RTCPeerConnection(rtcConfig);

//     // 3. Add local tracks to PeerConnection
//     localStream.getTracks().forEach((track) => {
//       peerConnection.addTrack(track, localStream);
//     });

//     // 4. Create and bind remote stream
//     peerConnection.ontrack = async (event) => {
//       console.log("🔹 Remote track received");

//       if (!remoteStream) {
//         remoteStream = new MediaStream();
//       }

//       event.streams[0].getTracks().forEach((track) => {
//         remoteStream.addTrack(track);
//       });

//       await nextTick(); // Wait for video element to be mounted
//       if (remoteVideo.value) {
//         console.log("🔹 Assigning remote stream to video element");
//         remoteVideo.value.srcObject = remoteStream;
//       }
//     };

//     // 5. Handle ICE candidates
//     peerConnection.onicecandidate = (event) => {
//       if (event.candidate) {
//         socket.emit("ice-candidate", {
//           candidate: event.candidate,
//           to: incomingCallerID.value,
//         });
//       }
//     };

//     // 6. Set remote description from offer
//     await peerConnection.setRemoteDescription(
//       new RTCSessionDescription(incomingCallOffer.value)
//     );

//     // 7. Create and send answer
//     const answer = await peerConnection.createAnswer();
//     await peerConnection.setLocalDescription(answer);

//     socket.emit("video-answer", {
//       answer,
//       to: incomingCallerID.value,
//       from: authStore.user.id,
//     });

//     // 8. Add buffered ICE candidates (if any)
//     bufferedCandidates.value.forEach(async (candidate) => {
//       if (candidate && candidate.candidate) {
//         await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
//       }
//     });
//     bufferedCandidates.value = [];

//     // 9. Start call timer
//     startTimer(callDuration);

//     // 10. Reset incoming call state
//     incomingCallOffer.value = null;
//     incomingCallerID.value = null;
//   } catch (err) {
//     console.error("Error accepting incoming call:", err);
//   }
// };

const declineIncomingCall = () => {
  declineCall()
}
// Lifecycle
onMounted(async () => {
  await authStore.fetchProvidersByRoleID(2);

  if (providers.value.length > 0) {
    selectProvider(providers.value[0]);
  }

  socket.off("chat-message");
  socket.on("chat-message", (incomingMsg) => {
    console.log("Received real-time message:", incomingMsg);

    const senderID = incomingMsg.senderID;
    const receiverID = incomingMsg.receiverID;
    const myID = authStore.user.id;

    const partnerID = senderID === myID ? receiverID : senderID;

    const newEntry = {
      id: Date.now(),
      senderID,
      sender: senderID === myID ? "me" : "provider",
      message: incomingMsg.message,
      timestamp: new Date(),
    };

    if (!messages.value[partnerID]) {
      messages.value[partnerID] = [];
    }
    messages.value[partnerID].push(newEntry);
    messages.value = { ...messages.value };

    if (selectedProvider.value?.userID === partnerID) {
      nextTick(scrollToBottom);
    }
  });

  socket.on("video-offer", async ({ from, offer }) => {
    incomingCallerID.value = from;
    callOffer.value = offer;

    // Wait a short moment to see if call gets declined right away
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Only show modal if the call hasn't been cleared
    if (incomingCallerID.value && !callEnded.value) {
      isIncomingCall.value = true;
    }
  });

  socket.on("ice-candidate", async ({ candidate }) => {
    if (!peerConnection) {
      bufferedCandidates.value.push(candidate);
    } else if (
      !peerConnection.remoteDescription ||
      !peerConnection.remoteDescription.type
    ) {
      bufferedCandidates.value.push(candidate);
    } else if (candidate && candidate.candidate) {
      await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
    }
  });

  socket.on("video-answer", async ({ answer }) => {
    if (peerConnection) {
      await peerConnection.setRemoteDescription(
        new RTCSessionDescription(answer)
      );
      // Flush buffered ICE candidates
      bufferedCandidates.value.forEach(async (candidate) => {
        if (candidate && candidate.candidate) {
          await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
        }
      });
      bufferedCandidates.value = [];
    }
  });

  setupSocketEvents();
  socket.off("call-declined");
  socket.on("call-declined", ({ from }) => {
    console.log("Call was declined by", from);
    alert(`The User has Declined your call.`);
    clearCall(); // 关闭主叫方画面
  });

  socket.on("end-call", () => {
    console.log("Call ended by remote peer");
    endCall();
  });
});

onUnmounted(() => {
  socket.off("chat-message");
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
  transition-duration: 200ms;
}

/* Focus states */
input:focus,
select:focus,
textarea:focus,
button:focus {
  outline: none;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #f1f5f9; /* gray-100 */
  border-radius: 10px;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1; /* gray-300 */
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8; /* gray-400 */
}

.message-enter-active,
.message-leave-active {
  transition: all 0.3s ease;
}
.message-enter-from,
.message-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>