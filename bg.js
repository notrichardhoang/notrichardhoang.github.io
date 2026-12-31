function makeBackground(cv){const still=matchMedia("(prefers-reduced-motion:reduce)").matches,TINY=8;const gl=cv.getContext("webgl",{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true,powerPreference:"low-power"});if(!gl)return{size(){},time(){},start(){},stop(){}};const F=`precision highp float;
uniform vec2 res;uniform float t;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
/* wide, flat folds, like light through a sheet of old glass */
vec3 sheet(vec2 p){
 vec2 q=p/1100.*vec2(.75,1.9);
 q+=vec2(ns(q*1.1+vec2(t*.035,4.)),ns(q*1.1+vec2(7.,-t*.03)))*.9;
 float f=ns(q*1.25+vec2(-t*.03,t*.018));
 float fold=.5+.5*sin(6.2832*(f*1.35+q.y*.22-q.x*.18)+t*.09);
 float edge=smoothstep(.72,1.,fold);
 float v=smoothstep(.0,1.,p.x/res.x*.38+fold*.52+f*.22);
 return mix(vec3(.893,.902,.916),vec3(1.),clamp(v+edge*.18,0.,1.));
}
void main(){vec2 p=vec2(gl_FragCoord.x,res.y/8.-gl_FragCoord.y)*8.;gl_FragColor=vec4(sheet(p)+(h1(gl_FragCoord.xy)-.5)/300.,1.);}`;const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.bindAttribLocation(pr,0,"a");gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);const uR=gl.getUniformLocation(pr,"res"),uT=gl.getUniformLocation(pr,"t");let W=0,H=0,T=20,raf=0,last=0;const draw=()=>{gl.uniform1f(uT,T);gl.drawArrays(gl.TRIANGLES,0,3)};const frame=ts=>{if(LAG.lite){raf=0;return}raf=requestAnimationFrame(frame);const d=ts-last;if(d<80||LAG.rest)return;last=ts;T+=Math.min(100,d)/1e3;draw()};const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h||w==W&&h==H)return;W=w;H=h;cv.width=Math.ceil(w/TINY);cv.height=Math.ceil(h/TINY);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(uR,w,h);draw()};return{size,time(v){if(v!=null)T=v;return T},start(){size();if(!still&&!raf&&!LAG.lite){last=performance.now();raf=requestAnimationFrame(frame)}},stop(){cancelAnimationFrame(raf);raf=0}}}
