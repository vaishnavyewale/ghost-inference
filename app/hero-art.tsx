"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { mount } from "./renderer";

export function HeroArt() {
  const host = useRef<HTMLDivElement>(null);
  const toggle = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(true);
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const manual = matchMedia("(max-width: 720px), (pointer: coarse)").matches;
    let stage: ReturnType<typeof mount> | undefined;
    let generation = 0;
    const canvas = document.createElement("canvas");
    function stop() {
      generation++;
      stage?.dispose();
      stage = undefined;
      canvas.remove();
      canvas.style.opacity = "";
    }
    function fallback() {
      stop();
      setAvailable(false);
    }
    async function start() {
      const token = ++generation;
      try {
        const gl = canvas.getContext("webgl2", {
          alpha: true,
          antialias: true,
          failIfMajorPerformanceCaveat: true,
        });
        if (!gl) return fallback();
        const { mount } = await import("./renderer");
        if (generation !== token || media.matches) return;
        host.current?.append(canvas);
        stage = mount(canvas, gl);
        setPaused(false);
        setAvailable(true);
      } catch {
        if (generation === token) fallback();
      }
    }
    let frozen = false;
    toggle.current = () => {
      if (!stage) {
        void start();
        return;
      }
      frozen = !frozen;
      stage.setPaused(frozen);
      setPaused(frozen);
    };
    function change() {
      frozen = false;
      if (media.matches) fallback();
      else if (manual) {
        setPaused(true);
        setAvailable(true);
      } else void start();
    }
    canvas.addEventListener("webglcontextlost", fallback);
    const timer = setTimeout(change, 220);
    media.addEventListener("change", change);
    return () => {
      clearTimeout(timer);
      media.removeEventListener("change", change);
      canvas.removeEventListener("webglcontextlost", fallback);
      stop();
    };
  }, []);
  return (
    <div className="art">
      <div className="field" ref={host} aria-hidden="true" />
      {available && (
        <button
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => toggle.current()}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </div>
  );
}
