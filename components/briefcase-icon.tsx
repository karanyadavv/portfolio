"use client";

import clsx from "clsx";

type BriefcaseIconProps = {
  isOpen: boolean;
};

export default function BriefcaseIcon({ isOpen }: BriefcaseIconProps) {
  return (
    <span
      aria-hidden="true"
      className="relative flex size-5 items-center justify-center"
      style={{ perspective: "65px" }}
    >
      <span
        className={clsx(
          "relative block size-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none",
          isOpen ? "translate-y-[1.5px]" : "translate-y-[7px]",
        )}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top lid (exact CgWorkAlt body geometry, hinged at bottom edge) */}
        <span
          className={clsx(
            "absolute bottom-1/2 left-1/2 block h-[11.67px] w-[15px] transition-[transform,opacity] will-change-transform motion-reduce:transition-none",
            isOpen
              ? "opacity-100 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              : "opacity-0 duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
          )}
          style={{
            transformOrigin: "center bottom",
            transform: isOpen
              ? "translateX(-50%) rotateX(-10deg)"
              : "translateX(-50%) rotateX(0deg)",
          }}
        >
          <svg
            viewBox="3 7 18 14"
            fill="none"
            shapeRendering="geometricPrecision"
            className="block h-full w-full overflow-visible"
          >
            <rect
              x="4"
              y="8"
              width="16"
              height="12"
              rx="2"
              className={clsx(
                "fill-gray-900/20 transition-opacity dark:fill-black/55 motion-reduce:transition-none",
                isOpen
                  ? "opacity-100 duration-300 delay-75"
                  : "opacity-0 duration-200",
              )}
            />
            <rect
              x="4"
              y="8"
              width="16"
              height="12"
              rx="2"
              stroke="currentColor"
              strokeWidth={2}
            />
          </svg>
        </span>

        {/* Lower tray (flips from closed upright over the lid to open toward viewer) */}
        <span
          className="absolute left-1/2 top-1/2 block h-[11.67px] w-[15px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none"
          style={{
            transformOrigin: "center top",
            transformStyle: "preserve-3d",
            transform: isOpen
              ? "translateX(-50%) rotateX(58deg)"
              : "translateX(-50%) rotateX(180deg)",
          }}
        >
          <svg
            viewBox="3 7 18 14"
            fill="none"
            shapeRendering="geometricPrecision"
            className="block h-full w-full overflow-visible"
          >
            {/* Dark recessed interior when open */}
            <rect
              x="4"
              y="8"
              width="16"
              height="12"
              rx="2"
              className={clsx(
                "fill-gray-900/25 transition-opacity dark:fill-black/60 motion-reduce:transition-none",
                isOpen
                  ? "opacity-100 duration-300 delay-75"
                  : "opacity-0 duration-200",
              )}
            />
            <rect
              x="4"
              y="8"
              width="16"
              height="12"
              rx="2"
              stroke="currentColor"
              strokeWidth={2}
            />
          </svg>

          {/* Exact CgWorkAlt handle: flips from top (closed) to front lip (open) */}
          <svg
            viewBox="6 1 12 4"
            fill="none"
            shapeRendering="geometricPrecision"
            className="absolute left-1/2 top-[calc(100%-0.83px)] block h-[3.33px] w-[10px] overflow-visible transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none"
            style={{
              transformOrigin: "center top",
              transform: isOpen
                ? "translateX(-50%) rotateX(-58deg)"
                : "translateX(-50%)",
            }}
          >
            <path
              d="M8 1V2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V1"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            />
          </svg>
        </span>
      </span>
    </span>
  );
}
