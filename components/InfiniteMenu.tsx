"use client";

import { FC, useRef, useState, useEffect, MutableRefObject } from 'react';
import { mat4, quat, vec2, vec3 } from 'gl-matrix';

const discVertShaderSource = `#version 300 es
uniform mat4 uWorldMatrix;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform vec3 uCameraPosition;
uniform vec4 uRotationAxisVelocity;
in vec3 aModelPosition;
in vec3 aModelNormal;
in vec2 aModelUvs;
in mat4 aInstanceMatrix;
out vec2 vUvs;
out float vAlpha;
flat out int vInstanceId;
void main() {
    vec4 worldPosition = uWorldMatrix * aInstanceMatrix * vec4(aModelPosition, 1.);
    vec3 centerPos = (uWorldMatrix * aInstanceMatrix * vec4(0., 0., 0., 1.)).xyz;
    float radius = length(centerPos.xyz);
    if (gl_VertexID > 0) {
        vec3 rotationAxis = uRotationAxisVelocity.xyz;
        float rotationVelocity = min(.15, uRotationAxisVelocity.w * 15.);
        vec3 stretchDir = normalize(cross(centerPos, rotationAxis));
        vec3 relativeVertexPos = normalize(worldPosition.xyz - centerPos);
        float strength = dot(stretchDir, relativeVertexPos);
        float invAbsStrength = min(0., abs(strength) - 1.);
        strength = rotationVelocity * sign(strength) * abs(invAbsStrength * invAbsStrength * invAbsStrength + 1.);
        worldPosition.xyz += stretchDir * strength;
    }
    worldPosition.xyz = radius * normalize(worldPosition.xyz);
    gl_Position = uProjectionMatrix * uViewMatrix * worldPosition;
    vAlpha = smoothstep(0.5, 1., normalize(worldPosition.xyz).z) * .9 + .1;
    vUvs = aModelUvs;
    vInstanceId = gl_InstanceID;
}
`;

const discFragShaderSource = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform int uItemCount;
uniform int uAtlasSize;
out vec4 outColor;
in vec2 vUvs;
in float vAlpha;
flat in int vInstanceId;
void main() {
    int itemIndex = vInstanceId % uItemCount;
    int cellsPerRow = uAtlasSize;
    int cellX = itemIndex % cellsPerRow;
    int cellY = itemIndex / cellsPerRow;
    vec2 cellSize = vec2(1.0) / vec2(float(cellsPerRow));
    vec2 cellOffset = vec2(float(cellX), float(cellY)) * cellSize;
    vec2 st = vec2(vUvs.x, 1.0 - vUvs.y);
    st = st * cellSize + cellOffset;
    outColor = texture(uTex, st);
    outColor.a *= vAlpha;
}
`;

class Face { constructor(public a: number, public b: number, public c: number) {} }
class Vertex {
  public position: vec3; public normal: vec3; public uv: vec2;
  constructor(x: number, y: number, z: number) {
    this.position = vec3.fromValues(x, y, z); this.normal = vec3.create(); this.uv = vec2.create();
  }
}

class Geometry {
  public vertices: Vertex[] = []; public faces: Face[] = [];
  public addVertex(...args: number[]) { for (let i = 0; i < args.length; i += 3) this.vertices.push(new Vertex(args[i], args[i+1], args[i+2])); return this; }
  public addFace(...args: number[]) { for (let i = 0; i < args.length; i += 3) this.faces.push(new Face(args[i], args[i+1], args[i+2])); return this; }
  public get lastVertex() { return this.vertices[this.vertices.length - 1]; }
  public subdivide(divisions = 1) {
    const cache: Record<string, number> = {}; let f = this.faces;
    for (let div = 0; div < divisions; ++div) {
      const nf = new Array<Face>(f.length * 4);
      f.forEach((face, ndx) => {
        const mAB = this.getMidPoint(face.a, face.b, cache), mBC = this.getMidPoint(face.b, face.c, cache), mCA = this.getMidPoint(face.c, face.a, cache);
        const i = ndx * 4;
        nf[i] = new Face(face.a, mAB, mCA); nf[i+1] = new Face(face.b, mBC, mAB); nf[i+2] = new Face(face.c, mCA, mBC); nf[i+3] = new Face(mAB, mBC, mCA);
      }); f = nf;
    } this.faces = f; return this;
  }
  public spherize(radius = 1) { this.vertices.forEach(v => { vec3.normalize(v.normal, v.position); vec3.scale(v.position, v.normal, radius); }); return this; }
  public get vertexData() { return new Float32Array(this.vertices.flatMap(v => Array.from(v.position))); }
  public get normalData() { return new Float32Array(this.vertices.flatMap(v => Array.from(v.normal))); }
  public get uvData() { return new Float32Array(this.vertices.flatMap(v => Array.from(v.uv))); }
  public get indexData() { return new Uint16Array(this.faces.flatMap(f => [f.a, f.b, f.c])); }
  public getMidPoint(a: number, b: number, cache: Record<string, number>) {
    const k = a < b ? `k_${b}_${a}` : `k_${a}_${b}`;
    if (cache[k] !== undefined) return cache[k];
    const pa = this.vertices[a].position, pb = this.vertices[b].position;
    const ndx = this.vertices.length; cache[k] = ndx;
    this.addVertex((pa[0]+pb[0])*0.5, (pa[1]+pb[1])*0.5, (pa[2]+pb[2])*0.5); return ndx;
  }
}

class IcosahedronGeometry extends Geometry {
  constructor() { super(); const t = Math.sqrt(5)*0.5+0.5;
    this.addVertex(-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1)
      .addFace(0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1);
  }
}

class DiscGeometry extends Geometry {
  constructor(steps = 4, radius = 1) { super(); const ss = Math.max(4, steps), alpha = (2*Math.PI)/ss;
    this.addVertex(0,0,0); this.lastVertex.uv[0]=0.5; this.lastVertex.uv[1]=0.5;
    for (let i = 0; i < ss; ++i) { const x = Math.cos(alpha*i), y = Math.sin(alpha*i);
      this.addVertex(radius*x, radius*y, 0); this.lastVertex.uv[0]=x*0.5+0.5; this.lastVertex.uv[1]=y*0.5+0.5;
      if (i > 0) this.addFace(0, i, i+1);
    } this.addFace(0, ss, 1);
  }
}

function createShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const s = gl.createShader(type); if (!s) return null;
  gl.shaderSource(s, source); gl.compileShader(s);
  if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s;
  console.error(gl.getShaderInfoLog(s)); gl.deleteShader(s); return null;
}

function createProgram(gl: WebGL2RenderingContext, src: [string, string], _t?: null, attribs?: Record<string, number>) {
  const p = gl.createProgram(); if (!p) return null;
  [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach((type, i) => { const s = createShader(gl, type, src[i]); if (s) gl.attachShader(p, s); });
  if (attribs) for (const a in attribs) gl.bindAttribLocation(p, attribs[a], a);
  gl.linkProgram(p); if (gl.getProgramParameter(p, gl.LINK_STATUS)) return p;
  console.error(gl.getProgramInfoLog(p)); gl.deleteProgram(p); return null;
}

function makeBuffer(gl: WebGL2RenderingContext, data: ArrayBufferView, usage: number) {
  const b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, usage); gl.bindBuffer(gl.ARRAY_BUFFER, null); return b;
}

function makeVertexArray(gl: WebGL2RenderingContext, pairs: Array<[WebGLBuffer, number, number]>, indices?: Uint16Array) {
  const va = gl.createVertexArray(); if (!va) return null; gl.bindVertexArray(va);
  for (const [buf, loc, n] of pairs) { if (loc===-1) continue; gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0); }
  if (indices) { const ib = gl.createBuffer(); if (ib) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW); } }
  gl.bindVertexArray(null); return va;
}

function resizeCanvas(canvas: HTMLCanvasElement) {
  const dpr = Math.min(2, window.devicePixelRatio||1), dw = Math.round(canvas.clientWidth*dpr), dh = Math.round(canvas.clientHeight*dpr);
  const need = canvas.width !== dw || canvas.height !== dh; if (need) { canvas.width = dw; canvas.height = dh; } return need;
}

function createTexture(gl: WebGL2RenderingContext) {
  const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t;
}

class ArcballControl {
  public isPointerDown = false; public orientation = quat.create(); public pointerRotation = quat.create();
  public rotationVelocity = 0; public rotationAxis = vec3.fromValues(1,0,0);
  public snapDirection = vec3.fromValues(0,0,-1); public snapTargetDirection: vec3|null = null;
  private pointerPos = vec2.create(); private previousPointerPos = vec2.create();
  private _rv = 0; private _cq = quat.create(); private IQ = quat.create();
  constructor(private canvas: HTMLCanvasElement, private cb: (dt: number) => void) {
    canvas.addEventListener('pointerdown', (e) => { vec2.set(this.pointerPos, e.clientX, e.clientY); vec2.copy(this.previousPointerPos, this.pointerPos); this.isPointerDown = true; });
    canvas.addEventListener('pointerup', () => { this.isPointerDown = false; });
    canvas.addEventListener('pointerleave', () => { this.isPointerDown = false; });
    canvas.addEventListener('pointermove', (e) => { if (this.isPointerDown) vec2.set(this.pointerPos, e.clientX, e.clientY); });
    canvas.style.touchAction = 'none';
  }
  public update(dt: number, tfd = 16) {
    const ts = dt/tfd+0.00001; let af = ts; const sr = quat.create();
    if (this.isPointerDown) {
      const I = 0.3*ts, AA = 5/ts, mp = vec2.sub(vec2.create(), this.pointerPos, this.previousPointerPos); vec2.scale(mp, mp, I);
      if (vec2.sqrLen(mp) > 0.1) { vec2.add(mp, this.previousPointerPos, mp);
        const p = this.proj(mp), q = this.proj(this.previousPointerPos);
        vec2.copy(this.previousPointerPos, mp); af *= AA;
        this.qfv(vec3.normalize(vec3.create(),p), vec3.normalize(vec3.create(),q), this.pointerRotation, af);
      } else quat.slerp(this.pointerRotation, this.pointerRotation, this.IQ, I);
    } else {
      quat.slerp(this.pointerRotation, this.pointerRotation, this.IQ, 0.1*ts);
      if (this.snapTargetDirection) { const d = Math.max(0.1, 1-vec3.squaredDistance(this.snapTargetDirection, this.snapDirection)*10);
        this.qfv(this.snapTargetDirection, this.snapDirection, sr, af*0.2*d); }
    }
    const cq = quat.multiply(quat.create(), sr, this.pointerRotation);
    this.orientation = quat.normalize(quat.create(), quat.multiply(quat.create(), cq, this.orientation));
    quat.slerp(this._cq, this._cq, cq, 0.8*ts); quat.normalize(this._cq, this._cq);
    const rad = Math.acos(this._cq[3])*2, s = Math.sin(rad/2); let rv = 0;
    if (s > 1e-6) { rv = rad/(2*Math.PI); this.rotationAxis[0]=this._cq[0]/s; this.rotationAxis[1]=this._cq[1]/s; this.rotationAxis[2]=this._cq[2]/s; }
    this._rv += (rv-this._rv)*0.5*ts; this.rotationVelocity = this._rv/ts; this.cb(dt);
  }
  private qfv(a: vec3, b: vec3, out: quat, af = 1) {
    const ax = vec3.normalize(vec3.create(), vec3.cross(vec3.create(), a, b));
    quat.setAxisAngle(out, ax, Math.acos(Math.max(-1, Math.min(1, vec3.dot(a, b))))*af);
  }
  private proj(p: vec2): vec3 {
    const r=2, w=this.canvas.clientWidth, h=this.canvas.clientHeight, s=Math.max(w,h)-1;
    const x=(2*p[0]-w-1)/s, y=(2*p[1]-h-1)/s, xy=x*x+y*y, r2=r*r;
    return vec3.fromValues(-x, y, xy<=r2/2?Math.sqrt(r2-xy):r2/Math.sqrt(xy));
  }
}

interface MenuItem { image: string; link: string; title: string; description: string; }

class InfiniteGridMenu {
  private gl!: WebGL2RenderingContext; private prog!: WebGLProgram; private vao!: WebGLVertexArrayObject;
  private bufs!: { indices: Uint16Array }; private tex!: WebGLTexture; private ctrl!: ArcballControl;
  private locs!: Record<string, number|WebGLUniformLocation|null>;
  private inst!: { arr: Float32Array; mats: Float32Array[]; buf: WebGLBuffer };
  private iPos: vec3[] = []; private iCount = 0; private atlasSize = 1;
  private wm = mat4.create(); private _t = 0; private _dt = 0; private _df = 0; private _f = 0;
  private mvActive = false; private TFD = 1000/60; private SR = 2;
  public cam = { matrix: mat4.create(), near: 0.1, far: 40, fov: Math.PI/4, aspect: 1,
    position: vec3.fromValues(0,0,3), up: vec3.fromValues(0,1,0),
    m: { view: mat4.create(), proj: mat4.create(), iProj: mat4.create() } };
  public srv = 0; public sf = 1;

  constructor(private canvas: HTMLCanvasElement, private items: MenuItem[],
    private onActive: (i: number) => void, private onMove: (m: boolean) => void,
    onInit?: (i: InfiniteGridMenu) => void, scale = 1) {
    this.sf = scale; this.cam.position[2] = 3*scale; this.init(onInit);
  }

  resize() { resizeCanvas(this.canvas); this.gl.viewport(0,0,this.gl.drawingBufferWidth,this.gl.drawingBufferHeight); this.updateProj(); }

  run(t = 0) { this._dt = Math.min(32, t-this._t); this._t = t; this._df = this._dt/this.TFD; this._f += this._df;
    this.animate(this._dt); this.render(); requestAnimationFrame(t2 => this.run(t2)); }

  private init(onInit?: (i: InfiniteGridMenu) => void) {
    const gl = this.canvas.getContext('webgl2', { antialias: true, alpha: true })!; this.gl = gl;
    this.prog = createProgram(gl, [discVertShaderSource, discFragShaderSource], null,
      { aModelPosition:0, aModelNormal:1, aModelUvs:2, aInstanceMatrix:3 })!;
    this.locs = { aPos: 0, aUvs: gl.getAttribLocation(this.prog,'aModelUvs'), aInst: gl.getAttribLocation(this.prog,'aInstanceMatrix'),
      wm: gl.getUniformLocation(this.prog,'uWorldMatrix'), vm: gl.getUniformLocation(this.prog,'uViewMatrix'),
      pm: gl.getUniformLocation(this.prog,'uProjectionMatrix'), cp: gl.getUniformLocation(this.prog,'uCameraPosition'),
      rav: gl.getUniformLocation(this.prog,'uRotationAxisVelocity'), tex: gl.getUniformLocation(this.prog,'uTex'),
      fr: gl.getUniformLocation(this.prog,'uFrames'), ic: gl.getUniformLocation(this.prog,'uItemCount'),
      as: gl.getUniformLocation(this.prog,'uAtlasSize'), sf: gl.getUniformLocation(this.prog,'uScaleFactor') };
    const dg = new DiscGeometry(56,1);
    const vd = dg.vertexData, ud = dg.uvData, id = dg.indexData;
    this.bufs = { indices: id };
    this.vao = makeVertexArray(gl, [[makeBuffer(gl,vd,gl.STATIC_DRAW),0,3],[makeBuffer(gl,ud,gl.STATIC_DRAW),this.locs.aUvs as number,2]], id)!;
    const ico = new IcosahedronGeometry(); ico.subdivide(1).spherize(this.SR);
    this.iPos = ico.vertices.map(v => v.position); this.iCount = ico.vertices.length;
    this.initInst(); this.initTex();
    this.ctrl = new ArcballControl(this.canvas, dt => this.onCtrlUpdate(dt));
    this.updateCam(); this.updateProj(); this.resize();
    if (onInit) onInit(this);
  }

  private initTex() {
    const gl = this.gl; this.tex = createTexture(gl);
    this.atlasSize = Math.ceil(Math.sqrt(Math.max(1, this.items.length)));
    const cs = 512, c = document.createElement('canvas'), ctx = c.getContext('2d')!;
    c.width = this.atlasSize*cs; c.height = this.atlasSize*cs;
    // Fill with dark bg first
    ctx.fillStyle = '#08070b'; ctx.fillRect(0, 0, c.width, c.height);
    Promise.all(this.items.map(item => new Promise<HTMLImageElement>(res => {
      const img = new Image(); img.crossOrigin = 'anonymous';
      img.onload = () => res(img); img.onerror = () => res(img); img.src = item.image;
    }))).then(imgs => {
      imgs.forEach((img, i) => { ctx.drawImage(img, (i%this.atlasSize)*cs, Math.floor(i/this.atlasSize)*cs, cs, cs); });
      gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c); gl.generateMipmap(gl.TEXTURE_2D);
    });
  }

  private initInst() {
    const gl = this.gl, n = this.iCount, arr = new Float32Array(n*16), mats: Float32Array[] = [];
    for (let i = 0; i < n; ++i) { const m = new Float32Array(arr.buffer, i*64, 16); mat4.identity(m as unknown as mat4); mats.push(m); }
    const buf = gl.createBuffer()!;
    this.inst = { arr, mats, buf };
    gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, arr.byteLength, gl.DYNAMIC_DRAW);
    for (let j = 0; j < 4; ++j) { const loc = (this.locs.aInst as number)+j;
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,4,gl.FLOAT,false,64,j*16); gl.vertexAttribDivisor(loc,1); }
    gl.bindBuffer(gl.ARRAY_BUFFER, null); gl.bindVertexArray(null);
  }

  private animate(dt: number) {
    this.ctrl.update(dt, this.TFD);
    const ps = this.iPos.map(p => vec3.transformQuat(vec3.create(), p, this.ctrl.orientation));
    ps.forEach((p, i) => {
      const s = (Math.abs(p[2])/this.SR)*0.6+0.4, fs = s*0.25, m = mat4.create();
      mat4.multiply(m,m,mat4.fromTranslation(mat4.create(),vec3.negate(vec3.create(),p)));
      mat4.multiply(m,m,mat4.targetTo(mat4.create(),[0,0,0],p,[0,1,0]));
      mat4.multiply(m,m,mat4.fromScaling(mat4.create(),[fs,fs,fs]));
      mat4.multiply(m,m,mat4.fromTranslation(mat4.create(),[0,0,-this.SR]));
      mat4.copy(this.inst.mats[i], m);
    });
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.inst.buf);
    this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,this.inst.arr);
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null);
    this.srv = this.ctrl.rotationVelocity;
  }

  private render() {
    const gl = this.gl; gl.useProgram(this.prog); gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(this.locs.wm as WebGLUniformLocation,false,this.wm);
    gl.uniformMatrix4fv(this.locs.vm as WebGLUniformLocation,false,this.cam.m.view);
    gl.uniformMatrix4fv(this.locs.pm as WebGLUniformLocation,false,this.cam.m.proj);
    gl.uniform3f(this.locs.cp as WebGLUniformLocation,...(this.cam.position as unknown as [number,number,number]));
    gl.uniform4f(this.locs.rav as WebGLUniformLocation,this.ctrl.rotationAxis[0],this.ctrl.rotationAxis[1],this.ctrl.rotationAxis[2],this.srv*1.1);
    gl.uniform1i(this.locs.ic as WebGLUniformLocation,this.items.length);
    gl.uniform1i(this.locs.as as WebGLUniformLocation,this.atlasSize);
    gl.uniform1f(this.locs.fr as WebGLUniformLocation,this._f);
    gl.uniform1f(this.locs.sf as WebGLUniformLocation,this.sf);
    gl.uniform1i(this.locs.tex as WebGLUniformLocation,0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.bindVertexArray(this.vao);
    gl.drawElementsInstanced(gl.TRIANGLES, this.bufs.indices.length, gl.UNSIGNED_SHORT, 0, this.iCount);
    gl.bindVertexArray(null);
  }

  private updateCam() { mat4.targetTo(this.cam.matrix,this.cam.position,[0,0,0],this.cam.up); mat4.invert(this.cam.m.view,this.cam.matrix); }
  private updateProj() {
    const c = this.gl.canvas as HTMLCanvasElement; this.cam.aspect = c.clientWidth/c.clientHeight;
    const h = this.SR*0.35, d = this.cam.position[2];
    this.cam.fov = this.cam.aspect>1 ? 2*Math.atan(h/d) : 2*Math.atan(h/this.cam.aspect/d);
    mat4.perspective(this.cam.m.proj,this.cam.fov,this.cam.aspect,this.cam.near,this.cam.far);
    mat4.invert(this.cam.m.iProj,this.cam.m.proj);
  }

  private onCtrlUpdate(dt: number) {
    const ts = dt/this.TFD+0.0001; let damp = 5/ts, ctz = 3*this.sf;
    const mv = this.ctrl.isPointerDown || Math.abs(this.srv)>0.01;
    if (mv !== this.mvActive) { this.mvActive = mv; this.onMove(mv); }
    if (!this.ctrl.isPointerDown) {
      const ni = this.findNearest(), ii = ni%Math.max(1,this.items.length); this.onActive(ii);
      this.ctrl.snapTargetDirection = vec3.normalize(vec3.create(), this.getWP(ni));
    } else { ctz += this.ctrl.rotationVelocity*80+2.5; damp = 7/ts; }
    this.cam.position[2] += (ctz-this.cam.position[2])/damp; this.updateCam();
  }

  private findNearest() {
    const nt = vec3.transformQuat(vec3.create(), this.ctrl.snapDirection, quat.conjugate(quat.create(), this.ctrl.orientation));
    let md = -1, mi = 0;
    for (let i = 0; i < this.iPos.length; ++i) { const d = vec3.dot(nt, this.iPos[i]); if (d>md) { md=d; mi=i; } }
    return mi;
  }
  private getWP(i: number) { return vec3.transformQuat(vec3.create(), this.iPos[i], this.ctrl.orientation); }
}

/* ─── React Component ─── */
interface InfiniteMenuProps { items?: MenuItem[]; scale?: number; }

const InfiniteMenu: FC<InfiniteMenuProps> = ({ items = [], scale = 1 }) => {
  const canvasRef = useRef<HTMLCanvasElement|null>(null) as MutableRefObject<HTMLCanvasElement|null>;
  const [activeItem, setActiveItem] = useState<MenuItem|null>(null);
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas || !items.length) return;
    const sketch = new InfiniteGridMenu(canvas, items, i => setActiveItem(items[i%items.length]), setIsMoving, sk => sk.run(), scale);
    const onResize = () => sketch.resize();
    window.addEventListener('resize', onResize); onResize();
    return () => window.removeEventListener('resize', onResize);
  }, [items, scale]);

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="cursor-grab w-full h-full overflow-hidden relative outline-none active:cursor-grabbing" />
      {activeItem && (<>
        <h2 className={`select-none absolute font-[family-name:var(--font-display)] font-black text-2xl sm:text-4xl left-6 sm:left-10 top-1/2 -translate-y-1/2 transition-all ease-[cubic-bezier(0.25,0.1,0.25,1.0)] text-text ${isMoving?'opacity-0 pointer-events-none duration-100':'opacity-100 duration-500'}`}>
          {activeItem.title}
        </h2>
        <p className={`select-none absolute max-w-[12ch] text-xs sm:text-sm text-text-secondary top-1/2 right-6 sm:right-10 -translate-y-1/2 transition-all ease-[cubic-bezier(0.25,0.1,0.25,1.0)] ${isMoving?'opacity-0 duration-100':'opacity-100 duration-500'}`}>
          {activeItem.description}
        </p>
        <div className={`absolute left-1/2 -translate-x-1/2 z-10 w-12 h-12 grid place-items-center bg-accent border-4 border-bg-card rounded-full cursor-pointer transition-all hover:scale-110 ${isMoving?'bottom-[-80px] opacity-0 scale-0 duration-100':'bottom-8 opacity-100 scale-100 duration-500'}`}>
          <span className="select-none text-bg text-lg font-bold">&#x2197;</span>
        </div>
      </>)}
    </div>
  );
};

export default InfiniteMenu;
