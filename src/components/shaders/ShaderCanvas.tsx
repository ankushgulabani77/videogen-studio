// src/components/shaders/ShaderCanvas.tsx
import React, { useEffect, useMemo, useRef } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

const VERT = `
precision highp float;
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const ShaderCanvas: React.FC<{
  frag: string;
  uniforms?: (
    gl: WebGLRenderingContext,
    program: WebGLProgram,
    opts: { time: number; width: number; height: number }
  ) => void;
  style?: React.CSSProperties;
}> = ({ frag, uniforms, style }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frame     = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const ctxRef = useRef<{
    gl: WebGLRenderingContext;
    program: WebGLProgram;
    buffer: WebGLBuffer;
  } | null>(null);

  const init = useMemo(() => {
    return () => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const gl = (canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
      if (!gl) return null;

      const vs = gl.createShader(gl.VERTEX_SHADER)!;
      gl.shaderSource(vs, VERT);
      gl.compileShader(vs);

      const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
      gl.shaderSource(fs, frag);
      gl.compileShader(fs);

      const program = gl.createProgram()!;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);

      if (
        !gl.getShaderParameter(vs, gl.COMPILE_STATUS) ||
        !gl.getShaderParameter(fs, gl.COMPILE_STATUS) ||
        !gl.getProgramParameter(program, gl.LINK_STATUS)
      ) {
        console.warn(
          '[ShaderCanvas] compile error:',
          gl.getShaderInfoLog(vs),
          gl.getShaderInfoLog(fs),
          gl.getProgramInfoLog(program)
        );
      }

      const buffer = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );

      ctxRef.current = { gl, program, buffer };
      return ctxRef.current;
    };
  }, [frag]);

  useEffect(() => {
    init();
    return () => {
      const ctx = ctxRef.current;
      if (!ctx) return;
      ctx.gl.deleteProgram(ctx.program);
      ctx.gl.deleteBuffer(ctx.buffer);
      ctxRef.current = null;
    };
  }, [init]);

  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const { gl, program, buffer } = ctx;

    gl.viewport(0, 0, width, height);
    gl.useProgram(program);

    const loc = gl.getAttribLocation(program, 'a_position');
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes  = gl.getUniformLocation(program, 'u_resolution');
    if (uTime) gl.uniform1f(uTime, frame / fps);
    if (uRes)  gl.uniform2f(uRes, width, height);

    uniforms?.(gl, program, { time: frame / fps, width, height });
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }, [frame, fps, width, height, uniforms]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...style }}
    />
  );
};
