"use client";
import { useState, useEffect } from "react";

export default function ProgressiveImage({ src, alt }: { src: string; alt: string }) {
  const [progress, setProgress] = useState(0);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const loadImage = async () => {
      setProgress(0);
      try {
        const response = await fetch(src);
        if (!response.body) {
          // If browser doesn’t support streams, just show instantly
          const blob = await response.blob();
          setImageUrl(URL.createObjectURL(blob));
          setProgress(100);
          return;
        }

        const reader = response.body.getReader();
        const contentLength = +response.headers.get("Content-Length")!;
        let received = 0;
        const chunks: any[] = [];

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            received += value.length;
            setProgress(Math.round((received / contentLength) * 100));
          }
        }

        const blob = new Blob(chunks);
        setImageUrl(URL.createObjectURL(blob));
        setProgress(100);
      } catch (err) {
        console.error("Image load failed:", err);
      }
    };

    loadImage();
  }, [src]);

  return (
    <div className="relative w-[600px] h-[400px] flex items-center justify-center bg-gray-100">
      {!imageUrl ? (
        <div className="text-gray-600 text-sm">
          Loading image... {progress}%
        </div>
      ) : (
        <img src={imageUrl} alt={alt} className="w-full h-full object-cover" />
      )}
    </div>
  );
}
