"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

type SmartImageProps = {
  src: string;
  alt: string;
  isLoading: boolean;
  setIsLoading: Function;
  className?: string;
};

export default function SmartImage({ src, alt, className, isLoading, setIsLoading }: SmartImageProps) {
  // const [isLoading, setIsLoading] = useState(true);
  const [currentSrc, setCurrentSrc] = useState(src);

  // When the image source changes
  useEffect(() => {
    setIsLoading(true);
    setCurrentSrc(src);
  }, [src]);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
          <p className="text-gray-500 text-sm">Loading image...</p>
        </div>
      )}

      <Image
        key={currentSrc} // Ensures React treats it as a new image
        src={currentSrc}
        alt={alt}
        fill
        // width={1024}
        // height={1024}
        className={`object-cover transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        } ${className ?? ""}`}
        onLoad={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />
    </div>
  );
}
