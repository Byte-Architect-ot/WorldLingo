import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import useAuthUser from "../hooks/useAuthUser.js";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken } from "../lib/api.js";
import {
  StreamVideo,
  StreamVideoClient,
  StreamCall,
  CallControls,
  SpeakerLayout,
  StreamTheme,
  CallingState,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import "@stream-io/video-react-sdk/dist/css/styles.css";
import toast from "react-hot-toast";
import PageLoader from "../components/PageLoader";
import { 
  PhoneOff, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  MonitorUp,
  Users,
  Clock,
  RefreshCw
} from "lucide-react";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const CallPage = () => {
  const { id: callId } = useParams();
  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [isConnecting, setIsConnecting] = useState(true);

  const { authUser, isLoading } = useAuthUser();

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
  });

  useEffect(() => {
    const initCall = async () => {
      if (!tokenData?.token || !authUser || !callId) return;

      try {
        const user = {
          id: authUser._id,
          name: authUser.fullName,
          image: authUser.profilePic,
        };

        const videoClient = new StreamVideoClient({
          apiKey: STREAM_API_KEY,
          user,
          token: tokenData.token,
        });

        const callInstance = videoClient.call("default", callId);
        await callInstance.join({ create: true });

        setClient(videoClient);
        setCall(callInstance);
      } catch (error) {
        console.error("Error joining call:", error);
        toast.error("Could not join the call. Please try again.");
      } finally {
        setIsConnecting(false);
      }
    };

    initCall();
  }, [tokenData, authUser, callId]);

  if (isLoading || isConnecting) return <PageLoader />;

  return (
    <div className="h-screen bg-slate-900 flex flex-col">
      {/* Header */}
      <div className="h-16 bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50 flex items-center px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Live</span>
          </div>
          <div className="h-5 w-px bg-slate-600" />
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Clock className="w-4 h-4" />
            <span>00:00</span>
          </div>
        </div>
        
        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <Users className="w-4 h-4" />
            <span className="text-sm">2 participants</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-700/50 text-slate-300 text-xs font-mono">
            {callId?.slice(0, 12)}...
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative">
        {client && call ? (
          <StreamVideo client={client}>
            <StreamCall call={call}>
              <CallContent />
            </StreamCall>
          </StreamVideo>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800">
            <div className="text-center">
              <div className="relative inline-block mb-8">
                <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center shadow-2xl border border-slate-600/50">
                  <VideoOff className="w-14 h-14 text-slate-500" />
                </div>
                <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                  <PhoneOff className="w-6 h-6 text-red-400" />
                </div>
              </div>
              
              <h3 className="text-2xl font-semibold text-white mb-3">Connection Failed</h3>
              <p className="text-slate-400 max-w-md mx-auto mb-8 leading-relaxed">
                We couldn't establish a video connection. Please check your camera permissions and network connection.
              </p>
              
              <div className="flex items-center justify-center gap-4">
                <button 
                  onClick={() => window.location.reload()}
                  className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-medium flex items-center gap-2 transition-all shadow-lg shadow-blue-500/25"
                >
                  <RefreshCw className="w-5 h-5" />
                  Try Again
                </button>
                <button 
                  onClick={() => window.history.back()}
                  className="px-6 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-medium transition-all"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const CallContent = () => {
  const { useCallCallingState } = useCallStateHooks();
  const callingState = useCallCallingState();
  const navigate = useNavigate();

  if (callingState === CallingState.LEFT) return navigate("/");

  return (
    <StreamTheme>
      <div className="h-full flex flex-col bg-slate-900">
        <div className="flex-1">
          <SpeakerLayout />
        </div>
        <div className="p-6 bg-gradient-to-t from-slate-900 via-slate-900/95 to-transparent">
          <div className="max-w-lg mx-auto">
            <CallControls />
          </div>
        </div>
      </div>
    </StreamTheme>
  );
};

export default CallPage;