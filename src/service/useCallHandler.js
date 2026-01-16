// === useCallHandler.js ===
// Put this in /composables or /utils

import { ref } from 'vue';
import { io } from 'socket.io-client';

export function useCallHandler({ authStore, remoteVideo, localVideo, onCallEnd }) {
  const socket = io("http://localhost:5000");
  // Register userID with backend for signaling
  if (authStore && authStore.user && authStore.user.id) {
    socket.emit('register', authStore.user.id);
  }
  const showVideoCall = ref(false);
  const isMuted = ref(false);
  const isVideoOff = ref(false);
  const isIncomingCall = ref(false);
  const incomingCallerID = ref(null);
  const callOffer = ref(null);
  let localStream = null;
  let peerConnection = null;
  let callTimer = null;
  const callEnded = ref(false);
  let remoteStream = null;
  const showIncomingCallModal = ref(false);
  const pendingCandidates = [];
  let remoteDescriptionSet = false;



  const callDuration = ref("00:00");

  const rtcConfig = {
    iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
  };

  const startTimer = (callDuration) => {
    let seconds = 0;
    callTimer = setInterval(() => {
      seconds++;
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      callDuration.value = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
  };

  const clearCall = () => {
    callEnded.value = true;

    // Existing cleanup
    clearInterval(callTimer);
    callTimer = null;
    showVideoCall.value = false;
    isMuted.value = false;
    isVideoOff.value = false;
    isIncomingCall.value = false;
    incomingCallerID.value = null;
    callOffer.value = null;
    callDuration.value = "00:00";

    if (peerConnection) {
      peerConnection.close();
      peerConnection = null;
    }

    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop());
      localStream = null;
    }

    if (remoteStream) {
      remoteStream.getTracks().forEach((track) => track.stop());
      remoteStream = null;
    }
  };


  const initMediaAndPC = async (peerID, isCaller = false) => {
    showVideoCall.value = true;
    localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    localVideo.value.srcObject = localStream;

    peerConnection = new RTCPeerConnection(rtcConfig);
    localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));

    peerConnection.ontrack = (e) => {
      remoteStream = e.streams[0];
      if (remoteVideo.value) remoteVideo.value.srcObject = e.streams[0];
    };

    peerConnection.onicecandidate = ({ candidate }) => {
      if (candidate) {
        socket.emit("ice-candidate", {
          candidate,
          to: peerID,
          from: authStore.user.id,
        });
      }
    };

    if (isCaller) {
      const offer = await peerConnection.createOffer();
      await peerConnection.setLocalDescription(offer);
      socket.emit("video-offer", {
        offer,
        to: peerID,
        from: authStore.user.id,
      });
    }
  };

  const setupSocketEvents = () => {
    socket.off("video-offer");
    socket.on("video-offer", async ({ offer, from }) => {
      // Don't auto-accept — show incoming call modal
      isIncomingCall.value = true;
      incomingCallerID.value = from;
      callOffer.value = offer;
    });

    socket.off("video-answer");
    socket.on("video-answer", async ({ answer }) => {
      if (peerConnection) {
        await peerConnection.setRemoteDescription(new RTCSessionDescription(answer));
      }
    });

    socket.off("ice-candidate");
    socket.on("ice-candidate", async ({ candidate }) => {
      if (peerConnection) {
        await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
      }
    });

    socket.off("call-declined");
    socket.on("call-declined", ({ from }) => {
      alert(`User ${from} declined your call.`);
      clearCall();
    });

    socket.off("end-call");
    socket.on("end-call", ({ from }) => {
      console.log(`Call ended by ${from}`);
      clearCall();
    });
  };

  const startVideoCall = async (peerID, callDuration) => {
    await initMediaAndPC(peerID, true);
    startTimer(callDuration);
  };

  const acceptCall = async (callDuration) => {
    if (!incomingCallerID.value || !callOffer.value) return;
    await initMediaAndPC(incomingCallerID.value, false);
    await peerConnection.setRemoteDescription(new RTCSessionDescription(callOffer.value));

    const answer = await peerConnection.createAnswer();
    await peerConnection.setLocalDescription(answer);
    socket.emit("video-answer", {
      answer,
      to: incomingCallerID.value,
      from: authStore.user.id,
    });
    isIncomingCall.value = false;
    callOffer.value = null;
    startTimer(callDuration);
  };


  const declineCall = () => {
    if (incomingCallerID.value) {
      socket.emit("call-declined", {
        to: incomingCallerID.value,
        from: authStore.user.id,
      });
    }
    clearCall(); // close learner side too
    showIncomingCallModal.value = false;
  };


  const endCall = (peerID) => {
    socket.emit("end-call", {
      to: peerID,
      from: authStore.user.id,
    });
    clearCall();
  };

  const toggleMute = () => {
    isMuted.value = !isMuted.value;
    if (localStream) {
      localStream.getAudioTracks().forEach(track => (track.enabled = !isMuted.value));
    }
  };

  const toggleVideo = () => {
    isVideoOff.value = !isVideoOff.value;
    if (localStream) {
      localStream.getVideoTracks().forEach(track => (track.enabled = !isVideoOff.value));
    }
  };

  return {
    showVideoCall,
    isMuted,
    isVideoOff,
    socket,
    startVideoCall,
    toggleMute,
    toggleVideo,
    clearCall,
    setupSocketEvents,
    isIncomingCall,
    incomingCallerID,
    acceptCall,
    declineCall,
    callDuration,
    showIncomingCallModal,
    endCall,
  };
}
