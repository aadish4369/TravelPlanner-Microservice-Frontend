import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const EnrollmentPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-lg bg-white border-2 border-[#1b83b6]/20 shadow-2xl z-50">
        <DialogHeader>
          <DialogTitle className="text-[#1b83b6] font-bold text-xl text-center">
            🎓 New Batch Alert!
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Normal message without scrolling */}
          <div className="bg-gradient-to-r from-[#1b83b6] to-[#0f5d85] text-white p-6 rounded-xl text-center shadow-lg">
            <div className="space-y-2">
              <h3 className="text-lg font-bold">🎓 New Batch Starting</h3>
              <p className="text-sm font-medium">1st April 2026</p>
              <p className="text-xs opacity-90">Limited Seats Available!</p>
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <p className="text-gray-700 font-medium">
              Don't miss this opportunity!
            </p>
            <p className="text-gray-600 text-sm">
              Join India's finest aviation academy and turn your dreams into reality.
            </p>
          </div>
          
          {/* Download button */}
          <Button 
            size="lg" 
            className="w-full bg-gradient-to-r from-[#1b83b6] to-[#0f5d85] hover:from-[#0f5d85] hover:to-[#1b83b6] text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            onClick={() => {
              window.open('https://drive.google.com/file/d/1okyuOej1h_OrfTonGIwPDDwajXEGSxUG/view?usp=sharing', '_blank');
              setIsOpen(false);
            }}
          >
            📄 DOWNLOAD ADMISSION FORM
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollmentPopup;