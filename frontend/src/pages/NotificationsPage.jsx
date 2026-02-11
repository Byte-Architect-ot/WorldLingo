import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Clock, 
  UserPlus,
  MessageCircle,
  CheckCircle2,
  Bell
} from "lucide-react";
import { acceptFriendRequest, getFriendRequests } from "../lib/api.js";
import NoNotificationsFound from "../components/NoNotificationsFound.jsx";

const NotificationsPage = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: friendRequests, isLoading } = useQuery({
    queryKey: ["friendRequests"],
    queryFn: getFriendRequests,
  });

  const { mutate: acceptRequestMutation } = useMutation({
    mutationFn: acceptFriendRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["friendRequests"] });
      queryClient.invalidateQueries({ queryKey: ["friends"] });
    },
  });

  const incomingRequests = friendRequests?.incomingReqs || [];
  const acceptedRequests = friendRequests?.acceptedReqs || [];
  const totalNotifications = incomingRequests.length + acceptedRequests.length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-600" />
            </button>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                Notifications
                {totalNotifications > 0 && (
                  <span className="px-2.5 py-0.5 text-xs font-semibold bg-blue-100 text-blue-600 rounded-full">
                    {totalNotifications}
                  </span>
                )}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 animate-pulse border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-slate-200" />
                  <div className="flex-1">
                    <div className="h-4 bg-slate-200 rounded w-32 mb-2" />
                    <div className="h-3 bg-slate-100 rounded w-48" />
                  </div>
                  <div className="h-10 w-24 bg-slate-100 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Incoming Requests */}
            {incomingRequests.length > 0 && (
              <section className="animate-fadeIn">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-800">Friend Requests</h2>
                    <p className="text-xs text-slate-500">{incomingRequests.length} pending</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {incomingRequests.map((request) => (
                    <div
                      key={request._id}
                      className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-14 h-14 rounded-xl overflow-hidden ring-2 ring-slate-100">
                            <img
                              src={request.sender.profilePic}
                              alt={request.sender.fullName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-lg flex items-center justify-center border-2 border-white">
                            <UserPlus className="w-2.5 h-2.5 text-white" />
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-slate-800">
                            {request.sender.fullName}
                          </h3>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-50 text-blue-600 rounded-lg border border-blue-100">
                              Native: {request.sender.nativeLanguage}
                            </span>
                            <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-lg">
                              Learning: {request.sender.learningLanguage}
                            </span>
                          </div>
                        </div>

                        <button
                          className="h-10 px-5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-medium transition-all shadow-lg shadow-blue-500/25"
                          onClick={() => acceptRequestMutation(request._id)}
                        >
                          Accept
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Accepted Requests */}
            {acceptedRequests.length > 0 && (
              <section className="animate-fadeIn" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-800">New Connections</h2>
                    <p className="text-xs text-slate-500">Recent updates</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {acceptedRequests.map((notification) => (
                    <div
                      key={notification._id}
                      className="bg-gradient-to-r from-emerald-50 to-white rounded-2xl p-5 border border-emerald-100"
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-12 h-12 rounded-xl overflow-hidden">
                            <img
                              src={notification.recipient.profilePic}
                              alt={notification.recipient.fullName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-lg flex items-center justify-center border-2 border-white">
                            <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <p className="text-slate-700">
                            <span className="font-semibold text-slate-800">{notification.recipient.fullName}</span>
                            {" "}accepted your friend request
                          </p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" />
                            Just now
                          </p>
                        </div>

                        <Link 
                          to={`/chat/${notification.recipient._id}`}
                          className="h-10 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium hover:border-blue-300 hover:text-blue-600 transition-all flex items-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Message
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {incomingRequests.length === 0 && acceptedRequests.length === 0 && (
              <NoNotificationsFound />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;