import { ReactNode } from "react";

interface IPhoneFrameProps {
  children: ReactNode;
}

export function IPhoneFrame({ children }: IPhoneFrameProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
      <div className="relative">
        {/* iPhone 13 frame */}
        <div className="relative w-[390px] h-[844px] bg-black rounded-[60px] p-[8px] shadow-2xl">
          {/* Screen bezel */}
          <div className="w-full h-full bg-black rounded-[52px] p-[4px]">
            {/* Screen */}
            <div className="w-full h-full bg-white rounded-[48px] overflow-hidden relative">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[126px] h-[30px] bg-black rounded-b-[20px] z-50">
                {/* Camera */}
                <div className="absolute top-[8px] left-[22px] w-[6px] h-[6px] bg-gray-800 rounded-full"></div>
                {/* Speaker */}
                <div className="absolute top-[10px] left-[42px] w-[42px] h-[2px] bg-gray-800 rounded-full"></div>
              </div>
              
              {/* App Content */}
              <div className="w-full h-full overflow-hidden">
                {children}
              </div>
              
              {/* Home indicator */}
              <div className="absolute bottom-[8px] left-1/2 transform -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full opacity-60"></div>
            </div>
          </div>
          
          {/* Side buttons */}
          {/* Volume buttons */}
          <div className="absolute left-[-3px] top-[140px] w-[3px] h-[32px] bg-gray-800 rounded-l-sm"></div>
          <div className="absolute left-[-3px] top-[180px] w-[3px] h-[32px] bg-gray-800 rounded-l-sm"></div>
          
          {/* Power button */}
          <div className="absolute right-[-3px] top-[160px] w-[3px] h-[60px] bg-gray-800 rounded-r-sm"></div>
        </div>
        
        {/* Device shadow */}
        <div className="absolute inset-0 bg-black rounded-[60px] opacity-20 blur-xl scale-105 -z-10"></div>
      </div>
    </div>
  );
}