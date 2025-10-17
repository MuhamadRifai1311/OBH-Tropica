import React, { useState, useEffect, useRef } from "react";

const Carousel = ({ image = [] }) => {
    const [index, setIndex] = useState(0);
    const length = image.length;
    const intervalRef = useRef(null);

    const startAuto = () => {
        clearInterval(intervalRef.current);
        if (length > 1) {
            intervalRef.current = setInterval(() => {
                setIndex((i) => (i + 1) % length);
            }, 3000);
        }
    };

    useEffect(() => {
        startAuto();
        return () => clearInterval(intervalRef.current);
    }, [length]);

    const goPrev = () => {
        setIndex((i) => (i - 1 + length) % length);
        startAuto();
    };

    const goNext = () => {
        setIndex((i) => (i + 1) % length);
        startAuto();
    };

    if (!length) return null;

    return (
        <div className="relative w-full h-[388px] overflow-hidden">
            <div
                className="flex h-full transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${index * 100}%)` }}
            >
                {image.map((src, key) => (
                    <div key={key} className="flex-shrink-0 w-full h-full">
                        <img
                            src={src}
                            alt={`slide-${key + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                ))}
            </div>

            <button
                onClick={goPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 btn btn-circle bg-transparent border-0"
                aria-label="Previous slide"
            >
                ❮
            </button>
            <button
                onClick={goNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 btn btn-circle bg-transparent border-0"
                aria-label="Next slide"
            >
                ❯
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {image.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            setIndex(i);
                            startAuto();
                        }}
                        className="w-3 h-3 rounded-full"
                        aria-label={`Go to slide ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Carousel;