
import React from "react";

const ImageModal = ({ isOpen, images, current, onClose, onNext, onPrev }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
      <div className="relative w-11/12 max-w-4xl">
        <button
          onClick={onClose}
          className="absolute top-0 right-0 z-50 p-2 text-white bg-gray-800 rounded-full -mt-12 -mr-12"
        >
          &times;
        </button>
        <div className="relative">
          <img
            src={images[current]}
            alt={`slide ${current + 1}`}
            className="w-full h-auto rounded-lg"
          />
          <button
            onClick={onPrev}
            className="absolute left-0 top-1/2 z-50 p-2 text-white bg-gray-800 rounded-full transform -translate-y-1/2 -ml-12"
          >
            &#10094;
          </button>
          <button
            onClick={onNext}
            className="absolute right-0 top-1/2 z-50 p-2 text-white bg-gray-800 rounded-full transform -translate-y-1/2 -mr-12"
          >
            &#10095;
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
