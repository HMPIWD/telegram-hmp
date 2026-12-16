const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-D4-Jh_l9.js","./index-zTGwSMQ0.js","./rolldown-runtime-BLXQ4ufn.js","./index-DFlvvryr.css","./FullNameTitle-D09kpiCP.js","./FullNameTitle-DmS8-xz2.css","./gpu-7a52C2C6.js","./model-B4NRHLhv.js","./WalletAppIcon-Dg3iit8t.js","./useTimeout-2ClsHo28.js","./Modal-CA3qNsx-.js","./Modal-Com1ybXA.css","./WalletAppIcon-DFfXB7SE.css"])))=>i.map(i=>d[i]);
import{$i as e,BA as t,BE as n,BO as r,Da as i,EO as a,Ff as o,Hi as s,IO as c,If as l,JO as u,LE as d,LO as f,NO as p,OO as m,RO as h,TO as g,XO as _,Xp as v,c as y,f as b,gC as x,m as S,ql as C,s as w,vO as ee,yC as T,yi as E}from"./index-zTGwSMQ0.js";import{l as D}from"./FullNameTitle-D09kpiCP.js";import{t as O}from"./ListItem-DQWHz3dR.js";import{b as k,v as A}from"./Modal-CA3qNsx-.js";import{w as j}from"./WalletAppIcon-Dg3iit8t.js";var M=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/ui/TextArea.tsx`,N=p(({ref:e,id:o,className:s,value:l,label:d,error:f,success:p,disabled:m,readOnly:g,placeholder:v,autoComplete:y,inputMode:x,maxLength:S,maxLengthIndicator:C,hasLengthIndicator:w,tabIndex:ee,onChange:E,onInput:D,onKeyPress:O,onKeyDown:k,onBlur:A,onPaste:j,noReplaceNewlines:N})=>{let P=r();e&&(P=e);let F=i(),I=f||p||d,L=n(`input-group`,l&&`touched`,f?`error`:p&&`success`,m&&`disabled`,g&&`disabled`,I&&`with-label`,s),R=r(),z=T(e=>{R.current=e.value,_(()=>{e.style.height=`0`,u(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});h(()=>{let e=P.current;e&&e.value!==R.current&&z(e)},[l]);let te=c(e=>{let t=e.currentTarget;if(!N){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}z(t),E?.(e)},[N,E]);return a(`div`,{className:L,dir:F.isRtl?`rtl`:void 0,children:[a(`textarea`,{ref:P,className:`form-control`,id:o,dir:`auto`,value:l||``,tabIndex:ee,placeholder:v,maxLength:S,autoComplete:y,spellCheck:!t&&void 0,inputMode:x,disabled:m,readOnly:g,onChange:te,onInput:D,onKeyPress:O,onKeyDown:k,onBlur:A,onPaste:j,"aria-label":I},void 0,!1,{fileName:M,lineNumber:122,columnNumber:7},void 0),I&&a(`label`,{htmlFor:o,children:I},void 0,!1,{fileName:M,lineNumber:145,columnNumber:9},void 0),(C||w&&S!==void 0)&&a(`div`,{className:`max-length-indicator`,children:a(b,{text:C||Math.max(0,S-(l||``).length).toString()},void 0,!1,{fileName:M,lineNumber:149,columnNumber:11},void 0)},void 0,!1,{fileName:M,lineNumber:148,columnNumber:9},void 0)]},void 0,!0,{fileName:M,lineNumber:121,columnNumber:5},void 0)}),P=d(`#0098EA`),F={blue:P,blueGradient:[d(`#0158AF`),d(`#67D0FF`)],purple:d(`#966FFE`),purpleGradient:[d(`#6B93FF`),d(`#E46ACE`)],gold:d(`#FFBF0A`),goldGradient:[d(`#FDEB32`),d(`#D75902`)]},I={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},L={width:350,height:230,particleCount:100,color:P,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},R=.67,z=1.33,te=2.2,B=new Map;function ne(e,t){let n=B.get(e);return n||(n=re(e),B.set(e,n)),n.addSystem(t)}function re(t){let n=t.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!n)throw Error(`WebGL not supported`);let r=oe(n,n.VERTEX_SHADER,ie),i=oe(n,n.FRAGMENT_SHADER,ae);if(!r||!i)throw Error(`Failed to create shaders`);let a=se(n,r,i);if(!a)throw Error(`Failed to create shader program`);let o=window.devicePixelRatio||1,s=new Map,c={attributes:{startPosition:n.getAttribLocation(a,`a_startPosition`),velocity:n.getAttribLocation(a,`a_velocity`),startTime:n.getAttribLocation(a,`a_startTime`),lifetime:n.getAttribLocation(a,`a_lifetime`),size:n.getAttribLocation(a,`a_size`),baseOpacity:n.getAttribLocation(a,`a_baseOpacity`),color:n.getAttribLocation(a,`a_color`)},uniforms:{resolution:n.getUniformLocation(a,`u_resolution`),time:n.getUniformLocation(a,`u_time`),canvasWidth:n.getUniformLocation(a,`u_canvasWidth`),canvasHeight:n.getUniformLocation(a,`u_canvasHeight`),accelerationFactor:n.getUniformLocation(a,`u_accelerationFactor`),fadeInTime:n.getUniformLocation(a,`u_fadeInTime`),fadeOutTime:n.getUniformLocation(a,`u_fadeOutTime`),edgeFadeZone:n.getUniformLocation(a,`u_edgeFadeZone`),rotationMatrices:n.getUniformLocation(a,`u_rotationMatrices`),spawnCenter:n.getUniformLocation(a,`u_spawnCenter`)}},l,u;function d(e){let t=new ce(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),a=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let n=0;n<r.particleCount;n++){let f=t.next()*Math.PI*2,p=t.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[n*2]=g*o,i[n*2+1]=_*o,c[n]=t.nextBetween(r.minLifetime,r.maxLifetime),s[n]=t.next()*r.maxStartTimeDelay;let v=t.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[n]*o;a[n*2]=m*v,a[n*2+1]=h*v;let y=t.next();y<.3?l[n]=r.baseSize*R*o:y<.7?l[n]=r.baseSize*z*o:l[n]=r.baseSize*te*o,u[n]=t.nextBetween(.3,.8);let[b,x,S]=ue(r.color,t).coords;d[n*3]=b||0,d[n*3+1]=x||0,d[n*3+2]=S||0}n.bindBuffer(n.ARRAY_BUFFER,e.buffers.startPosition),n.bufferData(n.ARRAY_BUFFER,i,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.velocity),n.bufferData(n.ARRAY_BUFFER,a,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.startTime),n.bufferData(n.ARRAY_BUFFER,s,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.lifetime),n.bufferData(n.ARRAY_BUFFER,c,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.size),n.bufferData(n.ARRAY_BUFFER,l,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.baseOpacity),n.bufferData(n.ARRAY_BUFFER,u,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.color),n.bufferData(n.ARRAY_BUFFER,d,n.STATIC_DRAW)}function f(){let e=0,r=0;s.forEach(t=>{e=Math.max(e,t.config.width),r=Math.max(r,t.config.height)}),s.size===0&&(e=L.width,r=L.height),(t.width!==e*o||t.height!==r*o)&&(t.width=e*o,t.height=r*o,t.style.width=e+`px`,t.style.height=r+`px`),n.viewport(0,0,t.width,t.height)}function p(){n.useProgram(a),n.uniform2f(c.uniforms.resolution,t.width,t.height),n.uniformMatrix2fv(c.uniforms.rotationMatrices,!1,le()),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.clearColor(0,0,0,0)}function h(e){l&&=(n.clear(n.COLOR_BUFFER_BIT),s.forEach(t=>{let r=(e-t.startTime)/1e3;n.uniform1f(c.uniforms.time,r),n.uniform1f(c.uniforms.canvasWidth,t.config.width*o),n.uniform1f(c.uniforms.canvasHeight,t.config.height*o),n.uniform1f(c.uniforms.accelerationFactor,t.config.accelerationFactor),n.uniform1f(c.uniforms.fadeInTime,t.config.fadeInTime),n.uniform1f(c.uniforms.fadeOutTime,t.config.fadeOutTime),n.uniform1f(c.uniforms.edgeFadeZone,t.config.edgeFadeZone*o),n.uniform2f(c.uniforms.spawnCenter,t.centerX*o,t.centerY*o),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.startPosition),n.enableVertexAttribArray(c.attributes.startPosition),n.vertexAttribPointer(c.attributes.startPosition,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.velocity),n.enableVertexAttribArray(c.attributes.velocity),n.vertexAttribPointer(c.attributes.velocity,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.startTime),n.enableVertexAttribArray(c.attributes.startTime),n.vertexAttribPointer(c.attributes.startTime,1,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.lifetime),n.enableVertexAttribArray(c.attributes.lifetime),n.vertexAttribPointer(c.attributes.lifetime,1,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.size),n.enableVertexAttribArray(c.attributes.size),n.vertexAttribPointer(c.attributes.size,1,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.baseOpacity),n.enableVertexAttribArray(c.attributes.baseOpacity),n.vertexAttribPointer(c.attributes.baseOpacity,1,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.color),n.enableVertexAttribArray(c.attributes.color),n.vertexAttribPointer(c.attributes.color,3,n.FLOAT,!1,0,0),n.drawArrays(n.POINTS,0,t.config.particleCount)}),requestAnimationFrame(h))}function g(t){let r=m(),i={...L,...t},a={id:r,config:i,buffers:{startPosition:n.createBuffer(),velocity:n.createBuffer(),startTime:n.createBuffer(),lifetime:n.createBuffer(),size:n.createBuffer(),baseOpacity:n.createBuffer(),color:n.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:i.width/2+i.centerShift[0],centerY:i.height/2+i.centerShift[1],avgDistance:(i.width/2+i.height/2)/2};return s.set(r,a),d(a),f(),i.selfDestroyTime&&(a.selfDestroyTimeout=window.setTimeout(()=>{_(r)},i.selfDestroyTime*1e3)),s.size===1&&(p(),u=e.subscribe(()=>{let t=!e();t&&!l?l=requestAnimationFrame(h):!t&&l&&(cancelAnimationFrame(l),l=void 0)}),l=requestAnimationFrame(h)),()=>_(r)}function _(e){let t=s.get(e);t&&(t.selfDestroyTimeout&&clearTimeout(t.selfDestroyTimeout),Object.values(t.buffers).forEach(e=>{e&&n.deleteBuffer(e)}),s.delete(e),s.size===0&&v())}function v(){l!==void 0&&(cancelAnimationFrame(l),l=void 0),u?.(),s.clear(),n.deleteProgram(a),n.deleteShader(r),n.deleteShader(i),B.delete(t)}return{addSystem:g}}var ie=`
    attribute vec2 a_startPosition;
    attribute vec2 a_velocity;
    attribute float a_startTime;
    attribute float a_lifetime;
    attribute float a_size;
    attribute float a_baseOpacity;
    attribute vec3 a_color;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_canvasWidth;
    uniform float u_canvasHeight;
    uniform float u_accelerationFactor;
    uniform float u_fadeInTime;
    uniform float u_fadeOutTime;
    uniform float u_edgeFadeZone;
    uniform mat2 u_rotationMatrices[18];
    uniform vec2 u_spawnCenter;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        float totalAge = u_time - a_startTime;
        float age = mod(totalAge, a_lifetime);

        // For the initial animation, fade in all particles
        float globalFadeIn = min(u_time / u_fadeInTime, 1.0);

        float lifeRatio = age / a_lifetime;

        // Calculate rotation based on completed lifecycles
        float lifecycleCount = floor(totalAge / a_lifetime);
        int rotationIndex = int(mod(lifecycleCount, 18.0));

        // Get rotation matrix
        mat2 rotationMatrix = u_rotationMatrices[rotationIndex];

        // Rotate start position around spawn center
        vec2 startOffset = a_startPosition - u_spawnCenter;
        vec2 rotatedStartOffset = rotationMatrix * startOffset;
        vec2 rotatedStartPosition = u_spawnCenter + rotatedStartOffset;

        // Apply rotation matrix to velocity
        vec2 rotatedVelocity = rotationMatrix * a_velocity;

        // Apply shoot-out effect: fast initial speed that slows down
        float speedMultiplier = 1.0 + u_accelerationFactor * exp(-3.0 * lifeRatio);

        vec2 position = rotatedStartPosition + rotatedVelocity * age * speedMultiplier;

        float opacity = 1.0;
        if (lifeRatio < u_fadeInTime / a_lifetime) {
            opacity = (lifeRatio * a_lifetime) / u_fadeInTime;
        } else if (lifeRatio > 1.0 - u_fadeOutTime / a_lifetime) {
            opacity = (1.0 - lifeRatio) * a_lifetime / u_fadeOutTime;
        }
        opacity *= a_baseOpacity * globalFadeIn;

        float distToLeft = position.x;
        float distToRight = u_canvasWidth - position.x;
        float distToTop = position.y;
        float distToBottom = u_canvasHeight - position.y;
        float distToEdge = min(min(distToLeft, distToRight), min(distToTop, distToBottom));

        if (distToEdge < u_edgeFadeZone) {
            opacity *= distToEdge / u_edgeFadeZone;
        }

        vec2 clipSpace = ((position / u_resolution) * 2.0 - 1.0) * vec2(1, -1);
        gl_Position = vec4(clipSpace, 0, 1);
        gl_PointSize = a_size;
        v_opacity = opacity;
        v_color = a_color;
    }
`,ae=`
    precision mediump float;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);

        // Create a four-pointed star
        float absX = abs(coord.x);
        float absY = abs(coord.y);

        // Star parameters
        float innerSize = 0.12;    // Size of center square
        float armLength = 0.45;    // Length of star arms
        float armWidth = 0.08;     // Half-width of star arms at base

        float dist = 1.0; // Default to outside

        // Center square
        if (absX <= innerSize && absY <= innerSize) {
            dist = max(absX, absY) - innerSize;
        }
        // Horizontal arms (left and right points)
        else if (absY <= armWidth && absX <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedX = (absX - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedX * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absY - currentArmWidth;
        }
        // Vertical arms (top and bottom points)
        else if (absX <= armWidth && absY <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedY = (absY - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedY * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absX - currentArmWidth;
        }

        // Use smoothstep for anti-aliasing to reduce subpixel artifacts
        float alpha = 1.0 - smoothstep(-0.01, 0.01, dist);

        if (alpha <= 0.0) {
            discard;
        }

        gl_FragColor = vec4(v_color * v_opacity * alpha, v_opacity * alpha);
    }
`;function oe(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function se(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var ce=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},V;function le(){if(!V){V=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);V[e*4]=n,V[e*4+1]=r,V[e*4+2]=-r,V[e*4+3]=n}}return V}function ue(e,t){if(`coords`in e)return e;let[n,r]=e,[i,a,o]=n.coords,[s,c,l]=r.coords;return d({space:`srgb`,coords:[t.nextBetween(i||0,s||0),t.nextBetween(a||0,c||0),t.nextBetween(o||0,l||0)]})}var de={sparkles:`JxY8hVTW`},fe=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/common/InteractiveSparkles.tsx`,pe={centerShift:[0,-36]},me=15,H=p(({color:e=`purple`,centerShift:t=pe.centerShift,isDisabled:i,className:o,onRequestAnimation:s})=>{let c=r(),l=r(0);return h(()=>{if(!i)return ne(c.current,{color:F[`${e}Gradient`],centerShift:t})},[t,e,i]),f(()=>{s&&s(()=>{if(i)return;let n=Date.now();n-l.current<me||(l.current=n,ne(c.current,{color:F[`${e}Gradient`],centerShift:t,...I}))})},[t,e,i,s]),a(`canvas`,{ref:c,className:n(de.sparkles,o)},void 0,!1,{fileName:fe,lineNumber:66,columnNumber:5},void 0)}),U={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},W=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/wallet/WalletDiamond.tsx`,G=p(({size:e})=>{let t=r(),i=l(v),[o,c]=s(),[u,d]=s(),p=i&&!u;if(f(()=>{if(!p)return;let e=t.current,n,r=!1;return x(async()=>{let{setupDiamond:e}=await import(`./diamond-D4-Jh_l9.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(({setupDiamond:t})=>{r||(n=t(e,c,d))},d),()=>{r=!0,n?.()}},[p]),!p)return a(k,{tgsUrl:y.BlueDiamond,previewUrl:w.BlueDiamond,size:e,play:i,nonInteractive:!i},void 0,!1,{fileName:W,lineNumber:49,columnNumber:7},void 0);let m=Math.round(e*(window.devicePixelRatio||1));return a(`div`,{className:U.root,style:`width: ${e}px; height: ${e}px`,children:[a(`img`,{src:w.BlueDiamond3d,alt:``,draggable:!1,className:n(U.preview,o&&U.previewHidden)},void 0,!1,{fileName:W,lineNumber:64,columnNumber:7},void 0),a(`canvas`,{ref:t,className:n(U.canvas,o&&U.ready),width:m,height:m,style:`width: ${e}px; height: ${e}px`},void 0,!1,{fileName:W,lineNumber:70,columnNumber:7},void 0)]},void 0,!0,{fileName:W,lineNumber:63,columnNumber:5},void 0)}),K={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},he=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/common/SwayingStar.tsx`,ge=50;function _e({className:e,color:t,centerShift:o,onMouseMove:s}){let c=i(),l=r(),u=T(e=>{let t=e.currentTarget.getBoundingClientRect(),n=t.left+t.width/2+o[0],r=t.top+t.height/2+o[1],i=e.clientX-n,a=e.clientY-r,c=Math.max(-1,Math.min(1,i/ge)),u=Math.max(-1,Math.min(1,a/ge)),d=c*40,f=-u*40;_(()=>{l.current.style.transform=`scale(1.1) rotateX(${f}deg) rotateY(${d}deg)`}),s()}),d=T(()=>{_(()=>{l.current.style.transform=``})});return a(`div`,{className:n(K.root,e),onMouseMove:u,onMouseLeave:d,children:a(`div`,{ref:l,className:n(K.star,K[`star_${t}`]),role:`img`,"aria-label":c(`TelegramStars`)},void 0,!1,{fileName:he,lineNumber:60,columnNumber:7},this)},void 0,!1,{fileName:he,lineNumber:55,columnNumber:5},this)}var ve=p(_e),q={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},ye=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,J=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/common/ParticlesHeader.tsx`,Y=8*C,be=130,xe={centerShift:[0,-36]};function Se({model:e,sticker:t,color:i,title:o,description:s,isDisabled:c,className:l,modelClassName:u,titleClassName:d}){let f=r(),p=r(),m=T(()=>{p.current?.()}),h=T(e=>{p.current=e});return a(`div`,{className:n(q.root,q[e],l),children:[a(H,{color:i,centerShift:xe.centerShift,isDisabled:c,className:q.particles,onRequestAnimation:h},void 0,!1,{fileName:J,lineNumber:63,columnNumber:7},this),e===`swaying-star`?a(ve,{className:u,color:i,centerShift:xe.centerShift,onMouseMove:m},void 0,!1,{fileName:J,lineNumber:72,columnNumber:9},this):e===`ai-egg`?a(`img`,{src:ye,alt:``,role:`presentation`,"aria-hidden":`true`,className:n(q.cocoon,u),draggable:!1,onMouseMove:m},void 0,!1,{fileName:J,lineNumber:79,columnNumber:9},this):e===`diamond-3d`?a(`div`,{className:n(q.diamond3d,u),onMouseMove:m,children:a(G,{size:be},void 0,!1,{fileName:J,lineNumber:90,columnNumber:11},this)},void 0,!1,{fileName:J,lineNumber:89,columnNumber:9},this):e===`sticker`&&t&&a(`div`,{ref:f,className:n(q.stickerWrapper,u),style:`width: ${Y}px; height: ${Y}px`,onMouseMove:m,children:a(E,{containerRef:f,sticker:t,size:Y,shouldPreloadPreview:!0,shouldLoop:!0},void 0,!1,{fileName:J,lineNumber:99,columnNumber:11},this)},void 0,!1,{fileName:J,lineNumber:93,columnNumber:9},this),a(`h2`,{className:n(q.title,d),children:o},void 0,!1,{fileName:J,lineNumber:109,columnNumber:7},this),a(`div`,{className:q.description,children:s},void 0,!1,{fileName:J,lineNumber:113,columnNumber:7},this)]},void 0,!0,{fileName:J,lineNumber:62,columnNumber:5},this)}var Ce=p(Se),X={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`,customPeerItem:`hCQ8wSNV`},Z=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/common/TableInfo.tsx`,we=p(({tableData:e,className:t,onChatClick:r})=>{let{openChat:i}=ee(),o=T(e=>{r?r(e):i({id:e})});if(!e?.length)return;function s(e){return typeof e==`object`&&`chatId`in e?a(A,{peerId:e.chatId,className:X.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:o},void 0,!1,{fileName:Z,lineNumber:48,columnNumber:9},this):typeof e==`object`&&`customPeer`in e?a(A,{customPeer:e.customPeer,className:n(X.chatItem,X.customPeerItem)},void 0,!1,{fileName:Z,lineNumber:61,columnNumber:9},this):e}return a(`div`,{className:n(X.table,t),children:e.map(([e,t])=>a(g,{children:[!!e&&a(`div`,{className:n(X.cell,X.title),children:e},void 0,!1,{fileName:Z,lineNumber:75,columnNumber:30},void 0),a(`div`,{className:n(X.cell,X.value,!e&&X.fullWidth),children:s(t)},void 0,!1,{fileName:Z,lineNumber:76,columnNumber:11},void 0)]},void 0,!0,{fileName:Z,lineNumber:74,columnNumber:9},void 0))},void 0,!1,{fileName:Z,lineNumber:72,columnNumber:5},void 0)}),Q={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},$=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/common/TableAboutModal.tsx`,Te=p(({className:e,isOpen:t,listItemData:r,headerIconName:i,headerIconPremiumGradient:s,header:c,footer:l,buttonText:u,hasBackdrop:d,absoluteCloseButtonColor:f,withSeparator:p,isNativeDialog:m,contentClassName:h,onClose:g,onButtonClick:_})=>a(D,{isOpen:t,className:n(Q.root,e),contentClassName:n(Q.content,h),hasAbsoluteCloseButton:!0,isNativeDialog:m,absoluteCloseButtonColor:f||(d?`translucent-white`:void 0),onClose:g,children:[i&&a(`div`,{className:n(Q.topIcon,s&&Q.premiumGradient),children:a(o,{name:i},void 0,!1,{fileName:$,lineNumber:65,columnNumber:11},void 0)},void 0,!1,{fileName:$,lineNumber:64,columnNumber:9},void 0),c,a(`div`,{className:Q.listItems,children:r?.map(([e,t,r])=>a(O,{isStatic:!0,multiline:!0,icon:e,className:Q.listItem,children:[a(`span`,{className:n(`title`,Q.listItemTitle),children:t},void 0,!1,{fileName:$,lineNumber:78,columnNumber:15},void 0),a(`span`,{className:`subtitle`,children:r},void 0,!1,{fileName:$,lineNumber:79,columnNumber:15},void 0)]},void 0,!0,{fileName:$,lineNumber:72,columnNumber:13},void 0))},void 0,!1,{fileName:$,lineNumber:69,columnNumber:7},void 0),p&&a(j,{className:Q.separator},void 0,!1,{fileName:$,lineNumber:84,columnNumber:25},void 0),l,!!u&&a(S,{onClick:_||g,children:u},void 0,!1,{fileName:$,lineNumber:87,columnNumber:9},void 0)]},void 0,!0,{fileName:$,lineNumber:54,columnNumber:5},void 0));export{H as a,G as i,we as n,N as o,Ce as r,Te as t};
//# sourceMappingURL=TableAboutModal-B9Tq9DHZ.js.map