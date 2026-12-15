const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-DlCo8zaT.js","./index-DFPb9u-e.js","./rolldown-runtime-BLXQ4ufn.js","./index-DFlvvryr.css","./FullNameTitle-ooifF5Z2.js","./FullNameTitle-DmS8-xz2.css","./gpu-zh_UFfXS.js","./model-YuCI9ENZ.js","./WalletAppIcon-BB6iOW16.js","./useTimeout-B6XDQ597.js","./Modal-BL7rUr2x.js","./Modal-Com1ybXA.css","./WalletAppIcon-DFfXB7SE.css"])))=>i.map(i=>d[i]);
import{Bi as e,DO as t,Gl as n,Jp as r,Nf as i,OE as a,OO as o,Pf as s,Ta as c,VO as l,Zi as u,_C as d,_O as f,_i as p,c as m,f as h,gO as g,jA as _,jE as v,jO as y,kO as b,lO as x,m as S,mC as C,s as w,wO as T,yO as E,zO as ee}from"./index-DFPb9u-e.js";import{l as te}from"./FullNameTitle-ooifF5Z2.js";import{t as D}from"./ListItem-B3LajoVO.js";import{b as O,v as k}from"./Modal-BL7rUr2x.js";import{w as ne}from"./WalletAppIcon-BB6iOW16.js";var A=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/ui/TextArea.tsx`,j=T(({ref:e,id:n,className:r,value:i,label:a,error:o,success:s,disabled:u,readOnly:p,placeholder:m,autoComplete:g,inputMode:x,maxLength:S,maxLengthIndicator:C,hasLengthIndicator:w,tabIndex:T,onChange:E,onInput:te,onKeyPress:D,onKeyDown:O,onBlur:k,onPaste:ne,noReplaceNewlines:j})=>{let M=y();e&&(M=e);let N=c(),P=o||s||a,F=v(`input-group`,i&&`touched`,o?`error`:s&&`success`,u&&`disabled`,p&&`disabled`,P&&`with-label`,r),I=y(),L=d(e=>{I.current=e.value,l(()=>{e.style.height=`0`,ee(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});b(()=>{let e=M.current;e&&e.value!==I.current&&L(e)},[i]);let R=t(e=>{let t=e.currentTarget;if(!j){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}L(t),E?.(e)},[j,E]);return f(`div`,{className:F,dir:N.isRtl?`rtl`:void 0,children:[f(`textarea`,{ref:M,className:`form-control`,id:n,dir:`auto`,value:i||``,tabIndex:T,placeholder:m,maxLength:S,autoComplete:g,spellCheck:!_&&void 0,inputMode:x,disabled:u,readOnly:p,onChange:R,onInput:te,onKeyPress:D,onKeyDown:O,onBlur:k,onPaste:ne,"aria-label":P},void 0,!1,{fileName:A,lineNumber:122,columnNumber:7},void 0),P&&f(`label`,{htmlFor:n,children:P},void 0,!1,{fileName:A,lineNumber:145,columnNumber:9},void 0),(C||w&&S!==void 0)&&f(`div`,{className:`max-length-indicator`,children:f(h,{text:C||Math.max(0,S-(i||``).length).toString()},void 0,!1,{fileName:A,lineNumber:149,columnNumber:11},void 0)},void 0,!1,{fileName:A,lineNumber:148,columnNumber:9},void 0)]},void 0,!0,{fileName:A,lineNumber:121,columnNumber:5},void 0)}),M=a(`#0098EA`),N={blue:M,blueGradient:[a(`#0158AF`),a(`#67D0FF`)],purple:a(`#966FFE`),purpleGradient:[a(`#6B93FF`),a(`#E46ACE`)],gold:a(`#FFBF0A`),goldGradient:[a(`#FDEB32`),a(`#D75902`)]},P={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},F={width:350,height:230,particleCount:100,color:M,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},I=.67,L=1.33,R=2.2,z=new Map;function B(e,t){let n=z.get(e);return n||(n=re(e),z.set(e,n)),n.addSystem(t)}function re(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=V(t,t.VERTEX_SHADER,ie),r=V(t,t.FRAGMENT_SHADER,ae);if(!n||!r)throw Error(`Failed to create shaders`);let i=oe(t,n,r);if(!i)throw Error(`Failed to create shader program`);let a=window.devicePixelRatio||1,o=new Map,s={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},c,l;function d(e){let n=new se(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),o=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*a,i[t*2+1]=_*a,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*a;o[t*2]=m*v,o[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*I*a:y<.7?l[t]=r.baseSize*L*a:l[t]=r.baseSize*R*a,u[t]=n.nextBetween(.3,.8);let[b,x,S]=le(r.color,n).coords;d[t*3]=b||0,d[t*3+1]=x||0,d[t*3+2]=S||0}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function f(){let n=0,r=0;o.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),o.size===0&&(n=F.width,r=F.height),(e.width!==n*a||e.height!==r*a)&&(e.width=n*a,e.height=r*a,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function p(){t.useProgram(i),t.uniform2f(s.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(s.uniforms.rotationMatrices,!1,ce()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function m(e){c&&=(t.clear(t.COLOR_BUFFER_BIT),o.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(s.uniforms.time,r),t.uniform1f(s.uniforms.canvasWidth,n.config.width*a),t.uniform1f(s.uniforms.canvasHeight,n.config.height*a),t.uniform1f(s.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(s.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(s.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(s.uniforms.edgeFadeZone,n.config.edgeFadeZone*a),t.uniform2f(s.uniforms.spawnCenter,n.centerX*a,n.centerY*a),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(s.attributes.startPosition),t.vertexAttribPointer(s.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(s.attributes.velocity),t.vertexAttribPointer(s.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(s.attributes.startTime),t.vertexAttribPointer(s.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(s.attributes.lifetime),t.vertexAttribPointer(s.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(s.attributes.size),t.vertexAttribPointer(s.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(s.attributes.baseOpacity),t.vertexAttribPointer(s.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(s.attributes.color),t.vertexAttribPointer(s.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(m))}function h(e){let n=E(),r={...F,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return o.set(n,i),d(i),f(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{g(n)},r.selfDestroyTime*1e3)),o.size===1&&(p(),l=u.subscribe(()=>{let e=!u();e&&!c?c=requestAnimationFrame(m):!e&&c&&(cancelAnimationFrame(c),c=void 0)}),c=requestAnimationFrame(m)),()=>g(n)}function g(e){let n=o.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),o.delete(e),o.size===0&&_())}function _(){c!==void 0&&(cancelAnimationFrame(c),c=void 0),l?.(),o.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),z.delete(e)}return{addSystem:h}}var ie=`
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
`;function V(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function oe(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var se=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},H;function ce(){if(!H){H=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);H[e*4]=n,H[e*4+1]=r,H[e*4+2]=-r,H[e*4+3]=n}}return H}function le(e,t){if(`coords`in e)return e;let[n,r]=e,[i,o,s]=n.coords,[c,l,u]=r.coords;return a({space:`srgb`,coords:[t.nextBetween(i||0,c||0),t.nextBetween(o||0,l||0),t.nextBetween(s||0,u||0)]})}var ue={sparkles:`JxY8hVTW`},de=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/common/InteractiveSparkles.tsx`,fe={centerShift:[0,-36]},pe=15,U=T(({color:e=`purple`,centerShift:t=fe.centerShift,isDisabled:n,className:r,onRequestAnimation:i})=>{let a=y(),s=y(0);return b(()=>{if(!n)return B(a.current,{color:N[`${e}Gradient`],centerShift:t})},[t,e,n]),o(()=>{i&&i(()=>{if(n)return;let r=Date.now();r-s.current<pe||(s.current=r,B(a.current,{color:N[`${e}Gradient`],centerShift:t,...P}))})},[t,e,n,i]),f(`canvas`,{ref:a,className:v(ue.sparkles,r)},void 0,!1,{fileName:de,lineNumber:66,columnNumber:5},void 0)}),W={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},G=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/wallet/WalletDiamond.tsx`,me=T(({size:t})=>{let n=y(),i=s(r),[a,c]=e(),[l,u]=e(),d=i&&!l;if(o(()=>{if(!d)return;let e=n.current,t,r=!1;return C(async()=>{let{setupDiamond:e}=await import(`./diamond-DlCo8zaT.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(({setupDiamond:n})=>{r||(t=n(e,c,u))},u),()=>{r=!0,t?.()}},[d]),!d)return f(O,{tgsUrl:m.BlueDiamond,previewUrl:w.BlueDiamond,size:t,play:i,nonInteractive:!i},void 0,!1,{fileName:G,lineNumber:49,columnNumber:7},void 0);let p=Math.round(t*(window.devicePixelRatio||1));return f(`div`,{className:W.root,style:`width: ${t}px; height: ${t}px`,children:[f(`img`,{src:w.BlueDiamond3d,alt:``,draggable:!1,className:v(W.preview,a&&W.previewHidden)},void 0,!1,{fileName:G,lineNumber:64,columnNumber:7},void 0),f(`canvas`,{ref:n,className:v(W.canvas,a&&W.ready),width:p,height:p,style:`width: ${t}px; height: ${t}px`},void 0,!1,{fileName:G,lineNumber:70,columnNumber:7},void 0)]},void 0,!0,{fileName:G,lineNumber:63,columnNumber:5},void 0)}),K={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},he=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/common/SwayingStar.tsx`,ge=50;function _e({className:e,color:t,centerShift:n,onMouseMove:r}){let i=c(),a=y(),o=d(e=>{let t=e.currentTarget.getBoundingClientRect(),i=t.left+t.width/2+n[0],o=t.top+t.height/2+n[1],s=e.clientX-i,c=e.clientY-o,u=Math.max(-1,Math.min(1,s/ge)),d=Math.max(-1,Math.min(1,c/ge)),f=u*40,p=-d*40;l(()=>{a.current.style.transform=`scale(1.1) rotateX(${p}deg) rotateY(${f}deg)`}),r()}),s=d(()=>{l(()=>{a.current.style.transform=``})});return f(`div`,{className:v(K.root,e),onMouseMove:o,onMouseLeave:s,children:f(`div`,{ref:a,className:v(K.star,K[`star_${t}`]),role:`img`,"aria-label":i(`TelegramStars`)},void 0,!1,{fileName:he,lineNumber:60,columnNumber:7},this)},void 0,!1,{fileName:he,lineNumber:55,columnNumber:5},this)}var ve=T(_e),q={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},ye=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,J=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/common/ParticlesHeader.tsx`,Y=8*n,be=130,xe={centerShift:[0,-36]};function Se({model:e,sticker:t,color:n,title:r,description:i,isDisabled:a,className:o,modelClassName:s,titleClassName:c}){let l=y(),u=y(),m=d(()=>{u.current?.()}),h=d(e=>{u.current=e});return f(`div`,{className:v(q.root,q[e],o),children:[f(U,{color:n,centerShift:xe.centerShift,isDisabled:a,className:q.particles,onRequestAnimation:h},void 0,!1,{fileName:J,lineNumber:63,columnNumber:7},this),e===`swaying-star`?f(ve,{className:s,color:n,centerShift:xe.centerShift,onMouseMove:m},void 0,!1,{fileName:J,lineNumber:72,columnNumber:9},this):e===`ai-egg`?f(`img`,{src:ye,alt:``,role:`presentation`,"aria-hidden":`true`,className:v(q.cocoon,s),draggable:!1,onMouseMove:m},void 0,!1,{fileName:J,lineNumber:79,columnNumber:9},this):e===`diamond-3d`?f(`div`,{className:v(q.diamond3d,s),onMouseMove:m,children:f(me,{size:be},void 0,!1,{fileName:J,lineNumber:90,columnNumber:11},this)},void 0,!1,{fileName:J,lineNumber:89,columnNumber:9},this):e===`sticker`&&t&&f(`div`,{ref:l,className:v(q.stickerWrapper,s),style:`width: ${Y}px; height: ${Y}px`,onMouseMove:m,children:f(p,{containerRef:l,sticker:t,size:Y,shouldPreloadPreview:!0,shouldLoop:!0},void 0,!1,{fileName:J,lineNumber:99,columnNumber:11},this)},void 0,!1,{fileName:J,lineNumber:93,columnNumber:9},this),f(`h2`,{className:v(q.title,c),children:r},void 0,!1,{fileName:J,lineNumber:109,columnNumber:7},this),f(`div`,{className:q.description,children:i},void 0,!1,{fileName:J,lineNumber:113,columnNumber:7},this)]},void 0,!0,{fileName:J,lineNumber:62,columnNumber:5},this)}var Ce=T(Se),X={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`,customPeerItem:`hCQ8wSNV`},Z=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/common/TableInfo.tsx`,we=T(({tableData:e,className:t,onChatClick:n})=>{let{openChat:r}=x(),i=d(e=>{n?n(e):r({id:e})});if(!e?.length)return;function a(e){return typeof e==`object`&&`chatId`in e?f(k,{peerId:e.chatId,className:X.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:i},void 0,!1,{fileName:Z,lineNumber:48,columnNumber:9},this):typeof e==`object`&&`customPeer`in e?f(k,{customPeer:e.customPeer,className:v(X.chatItem,X.customPeerItem)},void 0,!1,{fileName:Z,lineNumber:61,columnNumber:9},this):e}return f(`div`,{className:v(X.table,t),children:e.map(([e,t])=>f(g,{children:[!!e&&f(`div`,{className:v(X.cell,X.title),children:e},void 0,!1,{fileName:Z,lineNumber:75,columnNumber:30},void 0),f(`div`,{className:v(X.cell,X.value,!e&&X.fullWidth),children:a(t)},void 0,!1,{fileName:Z,lineNumber:76,columnNumber:11},void 0)]},void 0,!0,{fileName:Z,lineNumber:74,columnNumber:9},void 0))},void 0,!1,{fileName:Z,lineNumber:72,columnNumber:5},void 0)}),Q={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},$=`C:/Users/HMPIWD/Desktop/Prog/hmp-msg/telegram-hmp/src/components/modals/common/TableAboutModal.tsx`,Te=T(({className:e,isOpen:t,listItemData:n,headerIconName:r,headerIconPremiumGradient:a,header:o,footer:s,buttonText:c,hasBackdrop:l,absoluteCloseButtonColor:u,withSeparator:d,isNativeDialog:p,contentClassName:m,onClose:h,onButtonClick:g})=>f(te,{isOpen:t,className:v(Q.root,e),contentClassName:v(Q.content,m),hasAbsoluteCloseButton:!0,isNativeDialog:p,absoluteCloseButtonColor:u||(l?`translucent-white`:void 0),onClose:h,children:[r&&f(`div`,{className:v(Q.topIcon,a&&Q.premiumGradient),children:f(i,{name:r},void 0,!1,{fileName:$,lineNumber:65,columnNumber:11},void 0)},void 0,!1,{fileName:$,lineNumber:64,columnNumber:9},void 0),o,f(`div`,{className:Q.listItems,children:n?.map(([e,t,n])=>f(D,{isStatic:!0,multiline:!0,icon:e,className:Q.listItem,children:[f(`span`,{className:v(`title`,Q.listItemTitle),children:t},void 0,!1,{fileName:$,lineNumber:78,columnNumber:15},void 0),f(`span`,{className:`subtitle`,children:n},void 0,!1,{fileName:$,lineNumber:79,columnNumber:15},void 0)]},void 0,!0,{fileName:$,lineNumber:72,columnNumber:13},void 0))},void 0,!1,{fileName:$,lineNumber:69,columnNumber:7},void 0),d&&f(ne,{className:Q.separator},void 0,!1,{fileName:$,lineNumber:84,columnNumber:25},void 0),s,!!c&&f(S,{onClick:g||h,children:c},void 0,!1,{fileName:$,lineNumber:87,columnNumber:9},void 0)]},void 0,!0,{fileName:$,lineNumber:54,columnNumber:5},void 0));export{U as a,me as i,we as n,j as o,Ce as r,Te as t};
//# sourceMappingURL=TableAboutModal-SALYTDhT.js.map