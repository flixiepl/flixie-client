import { useEffect, useRef, useState } from "react";

interface Props {
  label: string;
  description: string;
  images: {
    before: string;
    after: string;
    cursor: string;
  };
}

export const PortfolioItem = ({ label, description, images }: Props) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    e.preventDefault();
  };

  const updateSliderPosition = (clientX: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPosition(e.touches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    updateSliderPosition(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleContainerClick = (e: React.MouseEvent) => {
    updateSliderPosition(e.clientX);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => handleMouseMove(e);
    const handleGlobalMouseUp = () => handleMouseUp();
    const handleGlobalTouchMove = (e: TouchEvent) => handleTouchMove(e);
    const handleGlobalTouchEnd = () => handleTouchEnd();

    if (isDragging) {
      document.addEventListener("mousemove", handleGlobalMouseMove);
      document.addEventListener("mouseup", handleGlobalMouseUp);
      document.addEventListener("touchmove", handleGlobalTouchMove, {
        passive: false,
      });
      document.addEventListener("touchend", handleGlobalTouchEnd);
      document.body.style.userSelect = "none";
    }

    return () => {
      document.removeEventListener("mousemove", handleGlobalMouseMove);
      document.removeEventListener("mouseup", handleGlobalMouseUp);
      document.removeEventListener("touchmove", handleGlobalTouchMove);
      document.removeEventListener("touchend", handleGlobalTouchEnd);
      document.body.style.userSelect = "";
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col gap-[15px] flex-1 min-w-[calc(30%-25px)] max-w-[calc(30%-25px)] w-[400px]">
      {/* Image comparison container */}
      <div
        ref={containerRef}
        className="relative h-[250px] overflow-hidden rounded-[15px] select-none"
        onClick={handleContainerClick}
        style={{ cursor: isDragging ? "grabbing" : "grab" }}
      >
        {/* After image (clipped) */}
        <div className="absolute inset-0">
          <img
            src={images.after}
            alt="After"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Before image (background) */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
          }}
        >
          <img
            src={images.before}
            alt="Before"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Slider line and handle */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-white shadow-lg z-10 pointer-events-none"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          {/* Slider handle */}
          <div
            className="absolute top-1/2 left-1/2 w-[45px] h-[45px] bg-white rounded-full shadow-lg flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 hover:scale-105 transition-transform pointer-events-auto"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            style={{ cursor: isDragging ? "grabbing" : "grab" }}
          >
            <img src={images.cursor} alt="" />
          </div>
        </div>
      </div>

      {/* Title and description */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold text-center">{label}</h3>
        <p className="text-gray-600 text-center text-sm">{description}</p>
      </div>
    </div>
  );
};
