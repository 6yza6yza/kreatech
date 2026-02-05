"use client";

import { useEffect, useState, useRef } from "react";
import { lerp } from "@/lib/utils";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  // Check for touch device after mount
  useEffect(() => {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (!isTouch) {
      setIsActive(true);
      document.body.classList.add("custom-cursor-active");
    }
    return () => {
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!isActive) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleElementEnter = () => setIsHovering(true);
    const handleElementLeave = () => setIsHovering(false);

    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, select, [data-cursor-hover]'
      );
      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", handleElementEnter);
        el.addEventListener("mouseleave", handleElementLeave);
      });
      return interactiveElements;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    let elements = addHoverListeners();

    const observer = new MutationObserver(() => {
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleElementEnter);
        el.removeEventListener("mouseleave", handleElementLeave);
      });
      elements = addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    let animationId: number;
    const animate = () => {
      if (dotRef.current && ringRef.current) {
        dotPos.current.x = lerp(dotPos.current.x, mousePos.current.x, 0.15);
        dotPos.current.y = lerp(dotPos.current.y, mousePos.current.y, 0.15);
        ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.08);
        ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.08);

        dotRef.current.style.transform = `translate(${dotPos.current.x}px, ${dotPos.current.y}px) translate(-50%, -50%)`;
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleElementEnter);
        el.removeEventListener("mouseleave", handleElementLeave);
      });
      observer.disconnect();
      cancelAnimationFrame(animationId);
    };
  }, [isVisible, isActive]);

  // Always render the same DOM structure to avoid hydration issues.
  // Hide via CSS when not active.
  const show = isActive && isVisible;

  return (
    <div
      aria-hidden
      style={{ display: isActive ? "contents" : "none" }}
    >
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-9999 pointer-events-none mix-blend-difference"
        style={{
          opacity: show ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        <div
          className="rounded-full bg-white transition-all duration-200"
          style={{
            width: isHovering ? "8px" : "6px",
            height: isHovering ? "8px" : "6px",
          }}
        />
      </div>

      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-9998 pointer-events-none"
        style={{
          opacity: show ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        <div
          className="rounded-full border-2 transition-all duration-300"
          style={{
            width: isHovering ? "48px" : "32px",
            height: isHovering ? "48px" : "32px",
            borderColor: isHovering
              ? "rgba(99, 102, 241, 0.8)"
              : "rgba(255, 255, 255, 0.4)",
          }}
        />
      </div>
    </div>
  );
}
