"use client";

import { useEffect, useRef } from "react";

// O símbolo da marca, usado como luz projetada fora de foco no fundo.
const SYMBOL_PATH =
  "M52.2754 109.523C59.8043 117.109 70.0275 121.414 80.718 121.5L80.8814 162C59.4153 161.957 38.8432 153.404 23.6797 138.218C8.51616 123.032 -4.36274e-05 102.454 0 81V0H81.0448C95.2635 0.0157129 109.228 3.76986 121.536 10.8855C133.844 18.0012 144.062 28.2278 151.165 40.5388C158.267 52.8497 162.004 66.8115 162 81.0224C161.996 95.2333 158.251 109.193 151.142 121.5H81.3716C92.1188 121.457 102.409 117.148 109.977 109.522C117.546 101.896 121.774 91.578 121.731 80.8367C121.687 70.0954 117.376 59.8113 109.746 52.2467C102.116 44.6821 91.792 40.4567 81.0448 40.5H40.5224V81C40.5221 91.6849 44.7465 101.937 52.2754 109.523Z";

// Mesmo deslocamento (-translate-x) do retrato em HeroSection.tsx.
const PORTRAIT_SHIFT = 0.515;
const FRAME_INTERVAL_MS = 30;

const VERTEX_SHADER = "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}";

// R: resolução, T: tempo, B: caixa do retrato, M: ponteiro, me: retrato, sy: símbolo
const FRAGMENT_SHADER = `precision highp float;
uniform vec2 R;uniform float T;uniform vec4 B;uniform vec2 M;uniform sampler2D me,sy;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec4 tm(vec2 p){vec2 u=(p-B.xy)/B.zw;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);return texture2D(me,u);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R.y;float A=R.x/R.y;float t=T*.05;
 vec2 m=(M-.5)*.06;
 // vento: ruído esticado na horizontal
 vec2 w=vec2(p.x*.75-t,p.y*1.9+.25*sin(p.x*1.7+t*2.));
 float f=fb(w+fb(w*1.3+t)*1.1);
 vec3 c=mix(vec3(.045,.036,.030),vec3(.155,.112,.070),smoothstep(.25,.75,f));
 c+=vec3(.018,.036,.058)*smoothstep(.35,.8,fb(p*1.4+vec2(3.-t,t)))*smoothstep(.25,1.,p.x/A)*1.7;
 // clarão à esquerda
 float l=exp(-2.6*length((p-vec2(.02+m.x,.34+m.y))*vec2(.95,1.65)));
 c+=vec3(.84,.62,.38)*l*(.55+.75*f);
 // o símbolo como luz projetada, fora de foco
 vec2 s=(p-vec2(A*.60,-.30)-m*1.6)/1.28; s+=(vec2(n(p*1.6+t),n(p*1.6-t+9.))-.5)*.07;
 float g=(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.)?texture2D(sy,s).r:0.;
 c+=mix(vec3(.46,.31,.16),vec3(.90,.74,.49),g)*g*(.34+.50*f);
 // brasa embaixo à direita
 c+=vec3(.98,.47,.14)*exp(-3.1*length((p-vec2(A*.74,1.08))*vec2(.75,1.5)))*(.5+.9*f);
 // rastro: o retrato arrastado pelo vento
 vec3 tr=vec3(0);float wa=0.,ws=0.;
 float jt=h(gl_FragCoord.xy*.731+3.);
 for(int i=0;i<36;i++){float q=(float(i)+jt)/36.;float d=q*.95;
  vec2 o=vec2(d,-.11*d+.10*sin(d*4.2+p.y*2.+t*3.)*d);
  vec4 x=tm(p-o);float k=pow(1.-q,1.5);tr+=x.rgb*k;wa+=x.a*k;ws+=k;}
 tr/=ws;wa/=ws;
 float bend=p.y+.11*p.x-.05*sin(p.x*4.2+t*3.);
 float by=bend+.012*n(vec2(p.x*2.1-t,bend*9.));
 float cl=smoothstep(.34,.78,fb(vec2(p.x*.8-t*1.5,by*11.)));
 float st=n(vec2(p.x*1.1-t*2.,by*46.+3.*n(vec2(p.x*.7,by*6.))))*.34+n(vec2(p.x*1.9-t*3.,by*150.))*.36+n(vec2(p.x*2.6-t*3.,by*330.))*.30;
 float sm=smoothstep(.36,.80,st)*cl;
 c=mix(c,c*.22,smoothstep(0.,.5,wa)*.85);
 c+=tr*(.42+3.1*sm)*vec3(1.16,.95,.74)*1.1;
 c=c/(1.+c*.28);
 c+=(h(gl_FragCoord.xy+fract(T)*61.)-.5)*.030;
 gl_FragColor=vec4(c,1);}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function uploadTexture(gl: WebGLRenderingContext, unit: number, source: TexImageSource) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
}

function drawBlurredSymbol() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const context = canvas.getContext("2d")!;
  context.fillRect(0, 0, 512, 512);
  // Reduzir e ampliar desfoca também no Safari, que não tem `context.filter`.
  const small = document.createElement("canvas");
  small.width = small.height = 32;
  const smallContext = small.getContext("2d")!;
  smallContext.translate(4.4, 4.4);
  smallContext.scale(0.144, 0.144);
  smallContext.fillStyle = "#fff";
  smallContext.fill(new Path2D(SYMBOL_PATH));
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.globalAlpha = 1 / 9;
  context.globalCompositeOperation = "lighter";
  for (const x of [-12, 0, 12]) {
    for (const y of [-12, 0, 12]) context.drawImage(small, x, y, 512, 512);
  }
  return canvas;
}

/** Fundo animado da hero. Sem WebGL, fica o gradiente de fundo da hero. */
export function HeroLight({ portrait }: { portrait: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const portraitBox = hero?.querySelector<HTMLElement>("[data-hero-portrait]");
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !hero || !portraitBox || !gl) return;

    const program = createProgram(gl);
    if (!program) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const resolution = uniform("R");
    const time = uniform("T");
    const box = uniform("B");
    const pointer = uniform("M");
    gl.uniform1i(uniform("me"), 0);
    gl.uniform1i(uniform("sy"), 1);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0.5, y: 0.5 };
    const eased = { x: 0.5, y: 0.5 };
    let frame = 0;
    let lastDraw = 0;

    const draw = (now: number) => {
      eased.x += (target.x - eased.x) * 0.04;
      eased.y += (target.y - eased.y) * 0.04;
      gl.uniform1f(time, 12 + now / 1000);
      gl.uniform2f(pointer, eased.x, eased.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = hero;
      const scale = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = width * scale;
      canvas.height = height * scale;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = portraitBox;
      gl.uniform4f(
        box,
        (offsetLeft - offsetWidth * PORTRAIT_SHIFT) / height,
        offsetTop / height,
        offsetWidth / height,
        offsetHeight / height,
      );
      draw(lastDraw);
    };

    const loop = (now: number) => {
      if (now - lastDraw > FRAME_INTERVAL_MS) {
        lastDraw = now;
        draw(now);
      }
      frame = requestAnimationFrame(loop);
    };
    const stop = () => cancelAnimationFrame(frame);

    const onPointerMove = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      target.x = (event.clientX - bounds.left) / bounds.width;
      target.y = (event.clientY - bounds.top) / bounds.height;
    };

    const resizeObserver = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });

    const image = new Image();
    image.onload = () => {
      uploadTexture(gl, 0, image);
      uploadTexture(gl, 1, drawBlurredSymbol());
      resizeObserver.observe(hero);
      canvas.dataset.ready = "true";
      if (reducedMotion) return;
      visibility.observe(hero);
      hero.addEventListener("pointermove", onPointerMove, { passive: true });
    };
    image.src = portrait;

    return () => {
      image.onload = null;
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      hero.removeEventListener("pointermove", onPointerMove);
    };
  }, [portrait]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 -z-5 size-full opacity-0 transition-opacity duration-900 data-ready:opacity-100"
    />
  );
}
