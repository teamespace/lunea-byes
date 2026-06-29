"use client"
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useEffect, useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

const LenisSmoothScroll = () => {
  const lenisRef = useRef(null);
  const syncAttachedRef = useRef(false);

  useEffect(() => {
    function update(time) {
      const lenis = lenisRef.current?.lenis;
      if (lenis && !syncAttachedRef.current) {
        lenis.on('scroll', ScrollTrigger.update);
        syncAttachedRef.current = true;
      }
      lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const refreshOnLoad = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') {
      refreshOnLoad();
    } else {
      window.addEventListener('load', refreshOnLoad);
    }

    return () => {
      gsap.ticker.remove(update);
      const lenis = lenisRef.current?.lenis;
      if (lenis && syncAttachedRef.current) {
        lenis.off('scroll', ScrollTrigger.update);
      }
      window.removeEventListener('load', refreshOnLoad);
    };
  }, []);

  return <ReactLenis root options={{ autoRaf: false, duration: 1.2, touchMultiplier: 2, smoothTouch: true }} ref={lenisRef} />;
};

export default LenisSmoothScroll;
