import React, { useState } from 'react';
import { Play, Pause, X, MessageCircle, Volume2, VolumeX, Settings, Maximize2 } from 'lucide-react';

const ScaleChatInterface: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [message, setMessage] = useState('Generate python code to sort a list from smallest to largest');
  const [currentTime] = useState(20);
  const [duration] = useState(180); // 3 minutes
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const instructorVideoRef = React.useRef<HTMLVideoElement>(null);

  const handlePlayPause = () => {
    if (videoRef.current && instructorVideoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        instructorVideoRef.current.pause();
      } else {
        videoRef.current.play();
        instructorVideoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleMute = () => {
    if (videoRef.current && instructorVideoRef.current) {
      videoRef.current.muted = !isMuted;
      instructorVideoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    console.log('Submitting message:', message);
    // Handle message submission logic here
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden relative">
        {/* Header */}
        <div className="bg-gray-200 px-4 py-3 flex items-center justify-between border-b">
          <div className="flex items-center space-x-4">
            <X className="w-4 h-4 text-gray-500 cursor-pointer hover:text-gray-700" />
            <span className="font-medium text-gray-700">Assisted Instruction Following</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-purple-600">Interface: Inline Mode</span>
            </div>
            <span className="text-gray-400">---</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">SU</span>
            <span className="text-sm text-gray-600">Scale User</span>
            <div className="w-4 h-4 text-gray-400">▼</div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="h-96 bg-gray-50 flex flex-col items-center justify-center p-8">
          {/* Start Chat Section */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Start a Chat</h2>
            <p className="text-gray-600 text-sm">Write a prompt to start a chat session with the model.</p>
          </div>

          {/* Message Input */}
          <div className="w-full max-w-2xl">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              className="w-full h-24 p-4 border-2 border-blue-300 rounded-lg resize-none focus:outline-none focus:border-blue-500 text-sm"
              placeholder="Enter your message here..."
            />
            
            {/* Submit Instructions */}
            <div className="flex items-center justify-between mt-3">
              <p className="text-sm text-gray-500">
                Press <kbd className="px-2 py-1 bg-gray-200 rounded text-xs font-mono">Shift</kbd> + <kbd className="px-2 py-1 bg-gray-200 rounded text-xs font-mono">Enter</kbd> to submit your message.
              </p>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-500 text-white rounded-md text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                Submit Message
              </button>
            </div>
          </div>
        </div>

        {/* Video Player at Bottom */}
        <div className="relative bg-black">
          {/* Video Area */}
          <div className="h-48 bg-black relative overflow-hidden">
            {/* Main Video Element - Replace with your video */}
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              controls={false}
              muted={isMuted}
              autoPlay={false}
              loop
            >
              <source src="/path/to/your/video.mp4" type="video/mp4" />
              <source src="/path/to/your/video.webm" type="video/webm" />
              Your browser does not support the video tag.
            </video>

            {/* Instructor Video Overlay - Bottom Left */}
            <div className="absolute bottom-4 left-4 w-32 h-32 rounded-full overflow-hidden border-2 border-gray-600 z-10">
              {/* Option 1: Use a separate video for instructor */}
              <video
                ref={instructorVideoRef}
                className="w-full h-full object-cover"
                controls={false}
                muted={isMuted}
                autoPlay={false}
                loop
              >
                <source src="/path/to/instructor-video.mp4" type="video/mp4" />
                <source src="/path/to/instructor-video.webm" type="video/webm" />
              </video>
              
              {/* Option 2: Or use an image placeholder */}
              {/* <img 
                src="/path/to/instructor-image.jpg" 
                alt="Instructor"
                className="w-full h-full object-cover"
              /> */}
            </div>
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-80 p-4">
            <div className="flex items-center space-x-4">
              {/* Play/Pause Button */}
              <button
                onClick={handlePlayPause}
                className="text-white hover:text-gray-300 transition-colors"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>

              {/* Time Display */}
              <span className="text-white text-sm font-mono">
                {formatTime(currentTime)}
              </span>

              {/* Progress Bar */}
              <div className="flex-1 h-1 bg-gray-600 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full transition-all duration-300"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                />
              </div>

              {/* Volume Control */}
              <button
                onClick={handleMute}
                className="text-white hover:text-gray-300 transition-colors"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>

              {/* Settings */}
              <button className="text-white hover:text-gray-300 transition-colors">
                <Settings className="w-5 h-5" />
              </button>

              {/* Full Screen */}
              <button className="text-white hover:text-gray-300 transition-colors">
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScaleChatInterface;