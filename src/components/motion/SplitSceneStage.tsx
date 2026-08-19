"use client";

import React, { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, forwardRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface SceneData {
  id: string;
  bgColor: string;
  bgTexture?: string;
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
}

export interface SplitSceneStageRef {
  navigateToScene: (index: number) => void;
}

interface SplitSceneStageProps {
  scenes: SceneData[];
  onActiveSceneChange?: (index: number) => void;
}

const SplitSceneStage = forwardRef<SplitSceneStageRef, SplitSceneStageProps>(
  function SplitSceneStage({ scenes, onActiveSceneChange }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const stickyRef = useRef<HTMLDivElement>(null);
    const stageContentRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const isNavigatingRef = useRef(false);

    // References for scene elements
    const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
    const leftRefs = useRef<(HTMLDivElement | null)[]>([]);
    const rightRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
      onActiveSceneChange?.(activeIndex);
    }, [activeIndex, onActiveSceneChange]);

    // Expose direct chapter navigation API
    useImperativeHandle(
      ref,
      () => ({
        navigateToScene: (index: number) => {
          if (typeof window === "undefined" || !containerRef.current || scenes.length === 0) {
            return;
          }

          const targetIndex = Math.max(0, Math.min(scenes.length - 1, index));
          if (isNavigatingRef.current) return;
          isNavigatingRef.current = true;

          const numScenes = scenes.length;
          const containerTop = containerRef.current.offsetTop;
          const totalDistance = (numScenes - 1) * window.innerHeight;
          const targetY = containerTop + (targetIndex / Math.max(1, numScenes - 1)) * totalDistance;

          // Quick fade out of current stage content
          if (stageContentRef.current) {
            gsap.to(stageContentRef.current, {
              opacity: 0,
              duration: 0.12,
              ease: "power1.in",
              onComplete: () => {
                // Instant jump to target scroll position
                window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
                
                // Synchronize ScrollTrigger and active index state
                ScrollTrigger.refresh();
                setActiveIndex(targetIndex);

                // Smooth reveal of target scene
                if (stageContentRef.current) {
                  gsap.to(stageContentRef.current, {
                    opacity: 1,
                    duration: 0.15,
                    ease: "power1.out",
                    onComplete: () => {
                      isNavigatingRef.current = false;
                    },
                  });
                } else {
                  isNavigatingRef.current = false;
                }
              },
            });
          } else {
            window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
            ScrollTrigger.refresh();
            setActiveIndex(targetIndex);
            isNavigatingRef.current = false;
          }
        },
      }),
      [scenes]
    );

    useIsomorphicLayoutEffect(() => {
      if (typeof window === "undefined" || !containerRef.current || scenes.length === 0) {
        return;
      }

      // Respect reduced motion preference
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const isMobile = window.innerWidth < 768;

      // Pre-initialization: ensure stage content starts hidden before GSAP establishes positions
      if (stageContentRef.current && !isNavigatingRef.current) {
        gsap.set(stageContentRef.current, { opacity: 0 });
      }

      const ctx = gsap.context(() => {
        const numScenes = scenes.length;
        if (numScenes <= 1) return;

        // Master ScrollTrigger pinned timeline
        const mainTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: `+=${(numScenes - 1) * 100}%`,
            pin: stickyRef.current,
            scrub: 0.8,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (isNavigatingRef.current) return;
              const rawProgress = self.progress * (numScenes - 1);
              const currentIdx = Math.min(
                numScenes - 1,
                Math.floor(rawProgress + 0.5)
              );
              setActiveIndex((prev) => (prev !== currentIdx ? currentIdx : prev));
            },
          },
        });

        // Initial positioning for non-first scenes
        for (let i = 1; i < numScenes; i++) {
          const leftEl = leftRefs.current[i];
          const rightEl = rightRefs.current[i];
          const bgEl = bgRefs.current[i];

          if (bgEl) {
            gsap.set(bgEl, { opacity: 0 });
          }

          if (leftEl) {
            gsap.set(leftEl, {
              xPercent: prefersReducedMotion ? 0 : isMobile ? -8 : -20,
              yPercent: prefersReducedMotion ? 0 : 45,
              scale: prefersReducedMotion ? 1 : 0.92,
              rotation: prefersReducedMotion ? 0 : isMobile ? 0 : 2,
              opacity: 0,
              force3D: true,
            });
          }

          if (rightEl) {
            gsap.set(rightEl, {
              xPercent: prefersReducedMotion ? 0 : isMobile ? 8 : 20,
              yPercent: prefersReducedMotion ? 0 : 45,
              scale: prefersReducedMotion ? 1 : 0.92,
              rotation: prefersReducedMotion ? 0 : isMobile ? 0 : -2,
              opacity: 0,
              force3D: true,
            });
          }
        }

        // Initial state for scene 0
        if (bgRefs.current[0]) gsap.set(bgRefs.current[0], { opacity: 1 });
        if (leftRefs.current[0]) {
          gsap.set(leftRefs.current[0], {
            xPercent: 0,
            yPercent: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            force3D: true,
          });
        }
        if (rightRefs.current[0]) {
          gsap.set(rightRefs.current[0], {
            xPercent: 0,
            yPercent: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            force3D: true,
          });
        }

        // Build step-by-step scene transitions
        for (let i = 0; i < numScenes - 1; i++) {
          const stepTl = gsap.timeline();

          const outLeft = leftRefs.current[i];
          const outRight = rightRefs.current[i];
          const outBg = bgRefs.current[i];

          const inLeft = leftRefs.current[i + 1];
          const inRight = rightRefs.current[i + 1];
          const inBg = bgRefs.current[i + 1];

          // Layer A: Background crossfade
          if (outBg && inBg) {
            stepTl.to(outBg, { opacity: 0, ease: "power1.inOut", duration: 1 }, 0);
            stepTl.to(inBg, { opacity: 1, ease: "power1.inOut", duration: 1 }, 0);
          }

          // Layer B: Outgoing Content Halves
          if (outLeft) {
            stepTl.to(
              outLeft,
              {
                xPercent: prefersReducedMotion ? 0 : isMobile ? -10 : -25,
                yPercent: prefersReducedMotion ? 0 : -45,
                scale: prefersReducedMotion ? 1 : 0.85,
                rotation: prefersReducedMotion ? 0 : isMobile ? 0 : -2.5,
                opacity: 0,
                ease: "power2.inOut",
                duration: 1,
              },
              0
            );
          }

          if (outRight) {
            stepTl.to(
              outRight,
              {
                xPercent: prefersReducedMotion ? 0 : isMobile ? 10 : 25,
                yPercent: prefersReducedMotion ? 0 : -45,
                scale: prefersReducedMotion ? 1 : 0.85,
                rotation: prefersReducedMotion ? 0 : isMobile ? 0 : 2.5,
                opacity: 0,
                ease: "power2.inOut",
                duration: 1,
              },
              0
            );
          }

          // Layer B: Incoming Content Halves
          if (inLeft) {
            stepTl.to(
              inLeft,
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                rotation: 0,
                opacity: 1,
                ease: "power2.out",
                duration: 1,
              },
              0.15
            );
          }

          if (inRight) {
            stepTl.to(
              inRight,
              {
                xPercent: 0,
                yPercent: 0,
                scale: 1,
                rotation: 0,
                opacity: 1,
                ease: "power2.out",
                duration: 1,
              },
              0.15
            );
          }

          mainTl.add(stepTl, i);
        }

        // Sync ScrollTrigger position to handle browser refresh while scrolled down
        ScrollTrigger.refresh();

        // Smoothly reveal initialized stage content once GSAP layout & ScrollTrigger are synced
        if (stageContentRef.current && !isNavigatingRef.current) {
          gsap.to(stageContentRef.current, {
            opacity: 1,
            duration: 0.1,
            ease: "power1.out",
          });
        }
      }, containerRef);

      return () => ctx.revert();
    }, [scenes]);

    return (
      <div
        ref={containerRef}
        className="relative w-full"
        style={{ height: `${Math.max(1, scenes.length) * 100}vh` }}
      >
        {/* Pinned Viewport Container */}
        <div
          ref={stickyRef}
          className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-charcoal"
        >
          {/* Layer A: Viewport Background System (Full screen, fixed, 0 gaps) */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            {scenes.map((scene, index) => (
              <div
                key={`bg-${scene.id}`}
                ref={(el) => {
                  bgRefs.current[index] = el;
                }}
                className="absolute inset-0 w-full h-full transition-colors duration-700"
                style={{
                  backgroundColor: scene.bgColor,
                  opacity: index === 0 ? 1 : 0,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
              </div>
            ))}
          </div>

          {/* Layer B: Transparent Split Content System */}
          <div
            ref={stageContentRef}
            className="absolute inset-0 z-10 w-full h-full"
            style={{ opacity: 0 }}
          >
            {scenes.map((scene, index) => (
              <div
                key={`scene-${scene.id}`}
                className={`absolute inset-0 w-full h-full grid grid-cols-1 md:grid-cols-2 ${
                  index === activeIndex ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                {/* Left Content Half */}
                <div
                  ref={(el) => {
                    leftRefs.current[index] = el;
                  }}
                  className="w-full h-full flex flex-col justify-center px-6 md:px-16 py-12 relative z-10"
                  style={{
                    opacity: index === 0 ? 1 : 0,
                  }}
                >
                  {scene.leftContent}
                </div>

                {/* Right Content Half */}
                <div
                  ref={(el) => {
                    rightRefs.current[index] = el;
                  }}
                  className="w-full h-full flex flex-col justify-center px-6 md:px-16 py-12 relative z-10"
                  style={{
                    opacity: index === 0 ? 1 : 0,
                  }}
                >
                  {scene.rightContent}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
);

export default SplitSceneStage;
