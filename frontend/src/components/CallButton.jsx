import React from "react";
import { Video } from "lucide-react";

const CallButton = ({ handleVideoCall }) => {
  return (
    <button
      onClick={handleVideoCall}
      className="btn btn-primary btn-sm gap-2"
    >
      <Video className="w-4 h-4" />
      <span className="hidden sm:inline">Start Call</span>
    </button>
  );
};

export default CallButton;