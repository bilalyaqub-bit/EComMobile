import React from 'react';

export default function ImageStage({ src, grayscale, mirror, dim }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black">
      {src ? (
        <img
          src={src}
          alt="Reference for drawing practice"
          draggable={false}
          className="max-h-full max-w-full select-none object-contain"
          style={{
            filter: grayscale ? 'grayscale(1)' : 'none',
            transform: mirror ? 'scaleX(-1)' : 'none',
            opacity: dim ? 0.55 : 1,
            transition: 'opacity 0.2s ease'
          }}
        />
      ) : (
        <p className="text-ink-400">No image</p>
      )}
    </div>
  );
}
