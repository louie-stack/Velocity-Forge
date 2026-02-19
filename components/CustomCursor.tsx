
import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const ringVisualRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Use refs to track position to avoid React re-renders on mouse move
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const state = useRef({ hovering: false, primary: false, text: false });

  useEffect(() => {
    // Disable native cursor globally for desktop
    document.body.style.cursor = 'none';

    let animationFrameId: number;

    const animate = () => {
      // Precision LERP values for engineered feel
      const ringLerp = 0.15; // Increased for better responsiveness
      const dotLerp = 0.75; // Increased for snappier tracking

      ringPos.current.x += (mouse.current.x - ringPos.current.x) * ringLerp;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * ringLerp;

      dotPos.current.x += (mouse.current.x - dotPos.current.x) * dotLerp;
      dotPos.current.y += (mouse.current.y - dotPos.current.y) * dotLerp;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      const target = e.target as HTMLElement;
      if (!target || !ringVisualRef.current) return;

      const isInteractive = !!target.closest('button, a, .magnetic-target');
      const isPrimary = !!target.closest('button.bg-white, a.bg-white, .primary-cta');
      const isText = !!target.closest('p, span, h1, h2, h3, h4, h5, h6') && !isInteractive;

      // Update interactive states only on change to minimize DOM churn
      if (state.current.hovering !== isInteractive || state.current.primary !== isPrimary || state.current.text !== isText) {
        state.current.hovering = isInteractive;
        state.current.primary = isPrimary;
        state.current.text = isText;

        if (isInteractive) {
          ringVisualRef.current.style.transform = 'scale(1.5)';
          ringVisualRef.current.style.boxShadow = isPrimary ? '0 0 15px rgba(220, 38, 38, 0.4)' : 'none';
          if (isPrimary) {
            ringVisualRef.current.style.borderColor = '#dc2626';
            ringVisualRef.current.style.borderWidth = '2px';
          } else {
            ringVisualRef.current.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            ringVisualRef.current.style.borderWidth = '1px';
          }
        } else if (isText) {
          ringVisualRef.current.style.transform = 'scale(0.6)';
          ringVisualRef.current.style.borderColor = 'rgba(255, 255, 255, 0.4)';
          ringVisualRef.current.style.borderWidth = '1px';
          ringVisualRef.current.style.boxShadow = 'none';
        } else {
          ringVisualRef.current.style.transform = 'scale(1)';
          ringVisualRef.current.style.borderColor = 'rgba(255, 255, 255, 0.2)';
          ringVisualRef.current.style.borderWidth = '1px';
          ringVisualRef.current.style.boxShadow = 'none';
        }
      }
    };

    const onMouseDown = () => {
      if (ringVisualRef.current) {
        ringVisualRef.current.style.transform = state.current.hovering ? 'scale(1.2)' : 'scale(0.7)';
      }
    };

    const onMouseUp = () => {
      if (ringVisualRef.current) {
        ringVisualRef.current.style.transform = state.current.hovering ? 'scale(1.5)' : (state.current.text ? 'scale(0.6)' : 'scale(1)');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animationFrameId);
      document.body.style.cursor = 'auto';
    };
  }, [location.pathname]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] hidden lg:block overflow-hidden">
      {/* Outer Ring - Reticle Container */}
      <div 
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 flex items-center justify-center"
        style={{ willChange: 'transform' }}
      >
        {/* Precision Ring - Visual Reticle with Transitions */}
        <div 
          ref={ringVisualRef}
          className="w-full h-full rounded-full border border-white/20 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ willChange: 'transform, border-color, border-width, box-shadow' }}
        />
      </div>

      {/* Targeting Dot - Tactical Center */}
      <div 
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-red-600 rounded-full"
        style={{ willChange: 'transform' }}
      />
    </div>
  );
};

export default CustomCursor;
