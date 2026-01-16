<template>
  <div class="min-h-screen bg-gray-50">
    <TopNavbar />

    <!-- Header -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="text-center">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Provider Hub</h1>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Manage student communications and consultations
          </p>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar - Students List -->
        <div class="lg:col-span-1">
          <div
            class="bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <!-- Header -->
            <div class="p-6 border-b border-gray-200">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">
                Active Conversations
              </h3>
              <p class="text-sm text-gray-500">
                Students you're currently chatting with
              </p>
            </div>

            <!-- Students List -->
            <div class="max-h-96 overflow-y-auto">
              <div
                v-for="student in studentsWithThreads"
                :key="student.userID"
                @click="selectStudent(student)"
                :class="[
                  'p-4 border-b border-gray-200 cursor-pointer transition-colors duration-200 hover:bg-gray-50',
                  selectedStudent?.userID === student.userID
                    ? 'bg-blue-50 border-l-4 border-l-blue-500'
                    : '',
                ]"
              >
                <div class="flex items-center space-x-3">
                  <div class="relative">
                    <img
                      :src="
                        student.avatar
                          ? `http://localhost:5000/upload/avatar/${student.avatar}`
                          : ''
                      "
                      :alt="student.username"
                      class="w-10 h-10 rounded-full border-2 border-gray-200"
                    />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-semibold text-gray-900 truncate">
                      {{ student.username }}
                    </p>
                    <p class="text-xs text-gray-500 truncate">
                      {{ student.email }}
                    </p>
                    <p class="text-xs text-gray-400 mt-1">
                      Last: {{ formatDate(student.lastMessageTime) }}
                    </p>
                  </div>
                  <div
                    v-if="student.unreadCount > 0"
                    class="bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    {{ student.unreadCount }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Empty State -->
            <div
              v-if="studentsWithThreads.length === 0"
              class="p-8 text-center"
            >
              <MessageCircleIcon class="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p class="text-gray-500 text-sm">No active conversations yet</p>
              <p class="text-gray-400 text-xs mt-1">
                Students will appear here when they start chatting with you
              </p>
            </div>
          </div>
        </div>

        <!-- Main Chat Area -->
        <div class="lg:col-span-3">
          <div
            v-if="!selectedStudent"
            class="bg-white rounded-xl border border-gray-200 h-96 flex items-center justify-center"
          >
            <div class="text-center">
              <MessageCircleIcon class="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                Select a Student
              </h3>
              <p class="text-gray-600">
                Choose a student to start chatting or manage their consultation
              </p>
            </div>
          </div>

          <div
            v-else
            class="bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <!-- Chat Header -->
            <div class="p-6 border-b border-gray-200 bg-gray-50">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                  <div class="relative">
                    <img
                      :src="
                        selectedStudent.avatar ||
                        `http://localhost:5000/upload/avatar/${selectedStudent.avatar}`
                      "
                      :alt="selectedStudent.username"
                      class="w-12 h-12 rounded-full border-2 border-gray-200"
                    />
                  </div>
                  <div>
                    <h3 class="text-lg font-bold text-gray-900">
                      {{ selectedStudent.username }}
                    </h3>
                    <p class="text-sm text-gray-600">
                      {{ selectedStudent.email }}
                    </p>
                    <div class="flex items-center space-x-2 mt-1">
                      <span class="text-sm text-gray-600">Student</span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center space-x-3">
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
                <button
                  class="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <PaperclipIcon class="w-5 h-5" />
                </button>
                <div class="flex-1 relative">
                  <input
                    v-model="newMessage"
                    @keypress.enter="sendMessage"
                    type="text"
                    placeholder="Type your response..."
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-200"
                  />
                </div>
                <button
                  @click="sendQuickResponse"
                  class="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <ZapIcon class="w-5 h-5" />
                </button>
                <button
                  @click="sendMessage"
                  :disabled="!newMessage.trim()"
                  class="bg-black hover:bg-gray-800 disabled:bg-gray-300 text-white p-3 rounded-lg transition-colors duration-200"
                >
                  <SendIcon class="w-5 h-5" />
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

    <!-- Incoming Call Notification -->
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
            class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"
          >
            <PhoneIcon class="w-6 h-6 text-blue-600" />
          </div>
          <h2 class="text-xl font-bold text-gray-900">Incoming Call</h2>
        </div>

        <!-- Caller Info -->
        <p class="text-gray-700 leading-relaxed">
          📞 Incoming call from
          <strong class="text-gray-900">Student {{ incomingCallerID }}</strong>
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
import { ref, computed, onMounted, nextTick, watchEffect, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import TopNavbar from "../../component/Sidebar.vue";
import { useAuthStore } from "../../store/useAuthStore";
import { useChatStore } from "../../store/useChatStore";
import {
  SearchIcon,
  MessageCircleIcon,
  VideoIcon,
  PhoneIcon,
  StarIcon,
  SendIcon,
  PaperclipIcon,
  XIcon,
  MicIcon,
  MicOffIcon,
  VideoOffIcon,
  PhoneOffIcon,
  UserIcon,
  UsersIcon,
  DollarSignIcon,
  ZapIcon,
  PlusIcon,
} from "lucide-vue-next";
import { useCallHandler } from "../../service/useCallHandler";
import { getUserByUserIDAPI } from "../../api/auth";

const router = useRouter();
const chatStore = useChatStore();
const authStore = useAuthStore();

// Reactive data
const selectedStudent = ref(null);
const selectedFilter = ref("all");
const newMessage = ref("");
const showAvailabilitySettings = ref(false);
const showStudentProfile = ref(false);
const showQuickResponse = ref(false);
const showBulkMessage = ref(false);
const messagesContainer = ref(null);
const messages = ref({});
const currentThreadID = ref(null);
const studentNotes = ref("");

let localStream = null;
let peerConnection = null;
const remoteVideo = ref(null);
const localVideo = ref(null);
const bufferedCandidates = ref([]);
let remoteStream = null;
let incomingCallOffer = null;

// Provider settings
const isAvailable = ref(true);
const hourlyRate = ref(75);
const minimumSession = ref(30);
const autoResponseEnabled = ref(true);
const autoResponseMessage = ref(
  "Thank you for your message! I'm currently offline but will respond as soon as possible."
);

// Call states
const callDuration = ref("00:00");
const rtcConfig = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    // Add TURN servers here for production use
  ],
};

const {
  startVideoCall,
  isMuted,
  isVideoOff,
  showVideoCall,
  socket,
  toggleMute,
  toggleVideo,
  clearCall,
  setupSocketEvents,
  acceptCall,
  declineCall,
  isIncomingCall,
  incomingCallerID,
  endCall,
} = useCallHandler({
  authStore,
  remoteVideo,
  localVideo,
  onCallEnd: () => {
    callDuration.value = "00:00";
  },
});

// Register userID with backend for signaling
const registerUserID = () => {
  if (authStore && authStore.user && authStore.user.id) {
    socket.emit("register", authStore.user.id);
  }
};

// Computed properties
const student = computed(() => authStore.students || []);
const studentsWithThreads = ref([]); // Final output list

// Watch threads and user to recompute when they change
watchEffect(async () => {
  if (!chatStore.threads.length || !authStore.user?.id) return;

  const results = await Promise.all(
    chatStore.threads.map(async (thread) => {
      const studentID =
        thread.user1ID === authStore.user.id ? thread.user2ID : thread.user1ID;

      try {
        const res = await getUserByUserIDAPI(studentID); // Assuming it returns { data }
        const user = res.data;

        return {
          userID: user.userID,
          avatar: user.avatar || "/placeholder.svg",
          username: user.username,
          email: user.email,
          lastMessageTime: thread.updatedAt || new Date(),
          unreadCount: 0,
        };
      } catch (err) {
        console.error(`Failed to fetch user ${studentID}:`, err);
        return null;
      }
    })
  );

  studentsWithThreads.value = results.filter(Boolean); // Remove any nulls
});

const currentMessages = computed(() => {
  if (!selectedStudent.value) return [];
  return messages.value[selectedStudent.value.userID] || [];
});

// Methods
const selectStudent = async (student) => {
  const res = await getUserByUserIDAPI(student.userID);
  const user = res.data;
  selectedStudent.value = {
    userID: student.userID,
    username: user.username,
    email: user.email,
    avatar: `http://127.0.0.1:5000/upload/avatar/${user.avatar}`,
  };
  try {
    const response = await chatStore.createOrGetThread(
      authStore.user.id,
      student.userID
    );

    console.log(response);
    currentThreadID.value = response.threadID;
    socket.emit("join-thread", currentThreadID.value);
    await chatStore.fetchMessages(currentThreadID.value);
    messages.value[student.userID] = [...chatStore.messages];
    nextTick(scrollToBottom);
  } catch (error) {
    console.error("Error selecting student:", error);
  }
};

const sendMessage = async () => {
  if (!newMessage.value.trim() || !selectedStudent.value) return;
  const studentID = selectedStudent.value.userID;
  const senderID = authStore.user.id;
  if (!currentThreadID.value) {
    console.error("No thread ID — cannot send message");
    return;
  }
  const payload = {
    threadID: currentThreadID.value,
    senderID,
    receiverID: studentID,
    message: newMessage.value.trim(),
  };
  try {
    await chatStore.sendMessage(payload);
    socket.emit("chat-message", payload);
  } catch (err) {
    console.error("Error sending message:", err);
    return;
  }
  if (!messages.value[studentID]) {
    messages.value[studentID] = [];
  }
  messages.value[studentID].push({
    id: Date.now(),
    senderID,
    message: payload.message,
    timestamp: new Date(),
  });
  newMessage.value = "";
  nextTick(scrollToBottom);
};

const sendQuickResponse = () => {
  showQuickResponse.value = true;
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

const formatDate = (date) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const startCall = () => {
  startVideoCall(selectedStudent.value.userID, callDuration);
};

const handleEndCall = () => {
  if (selectedStudent.value) {
    endCall(selectedStudent.value.userID);
  }
};

// Lifecycle
onMounted(async () => {
  const res = await getUserByUserIDAPI(authStore.user.id);
  console.log(res);
  registerUserID();
  try {
    await chatStore.fetchThreads(authStore.user.id);
    if (chatStore.threads.length > 0) {
      const firstThread = chatStore.threads[0];
      const studentID =
        firstThread.user1ID === authStore.user.id
          ? firstThread.user2ID
          : firstThread.user1ID;
      const res = await getUserByUserIDAPI(studentID);

      if (res && res.data) {
        const user = res.data;

        selectStudent({
          userID: studentID,
          username: user.username,
          email: user.email,
          avatar: `http://127.0.0.1:5000/upload/avatar/${user.avatar}`,
        });
      }
    }
    // Handle incoming chat messages
     socket.off("chat-message");
    socket.on("chat-message", (message) => {
      if (message.threadID === currentThreadID.value) {
        const senderID = message.senderID;
        if (!messages.value[senderID]) {
          messages.value[senderID] = [];
        }
        messages.value[senderID].push({
          id: Date.now(),
          senderID,
          message: message.message,
          timestamp: new Date(message.timestamp || Date.now()),
        });
        nextTick(scrollToBottom);
      }
    });
    // Handle WebRTC offer from caller
    socket.on("offer", async ({ offer, from }) => {
      console.log("Received offer:", offer);
      peerConnection = new RTCPeerConnection(rtcConfig);
      peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("ice-candidate", {
            candidate: event.candidate,
            to: from,
          });
        }
      };
      await peerConnection.setRemoteDescription(
        new RTCSessionDescription(offer)
      );
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      stream
        .getTracks()
        .forEach((track) => peerConnection.addTrack(track, stream));
      localVideo.value.srcObject = stream;
      const answer = await peerConnection.createAnswer();
      await peerConnection.setLocalDescription(answer);
      socket.emit("answer", {
        answer,
        to: from,
      });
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
    socket.on("end-call", () => {
      handleEndCall(); // This should stop local camera and reset UI
    });
    socket.on("answer", async ({ answer }) => {
      if (peerConnection) {
        await peerConnection.setRemoteDescription(
          new RTCSessionDescription(answer)
        );
        // ✅ Missing block — add this!
        peerConnection.ontrack = (event) => {
          console.log("✅ Provider received remote track from learner");
          if (!remoteStream) {
            remoteStream = new MediaStream();
            remoteVideo.value.srcObject = remoteStream;
          }
          event.streams[0].getTracks().forEach((track) => {
            remoteStream.addTrack(track);
          });
        };
        // Add buffered ICE candidates
        bufferedCandidates.value.forEach(async (candidate) => {
          if (candidate && candidate.candidate) {
            await peerConnection.addIceCandidate(
              new RTCIceCandidate(candidate)
            );
          }
        });
        bufferedCandidates.value = [];
      }
    });
    // Handle incoming video call
    setupSocketEvents(); // already included in your destructure
    socket.off("call-declined");
    socket.on("call-declined", ({ from }) => {
      console.log("Call was declined by", from);
      clearCall();
      handleEndCall();
      alert("The Learner has Declined your Call")
      toast.error(`User ${from} declined your call.`);
      // 可选：弹出通知
      toast.error("Your call was declined.");
    });
  } catch (err) {
    console.error("Failed to fetch threads or initialize socket events:", err);
  }
});

onUnmounted(() => {
  socket.off("chat-message");
});



const acceptIncomingCall = async () => {
  await acceptCall(callDuration);
};

const declineIncomingCall = () => {
  // socket.emit("call-declined", { to: incomingCallerID.value });
  // isIncomingCall.value = false;
  // incomingCallOffer.value = null;
  // incomingCallerID.value = null;
  // clearCall();
  declineCall();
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
  background: #f1f5f9;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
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
