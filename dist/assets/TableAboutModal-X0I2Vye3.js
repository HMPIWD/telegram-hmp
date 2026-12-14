const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-ws40Vf-k.js","./index-CwQcfjQJ.js","./rolldown-runtime-BLXQ4ufn.js","./index-DFlvvryr.css","./FullNameTitle-dZfvFv15.js","./FullNameTitle-DmS8-xz2.css","./gpu-B9h61kR8.js","./model-VF6Rvngs.js","./WalletAppIcon-BecIOhwl.js","./useTimeout-DL-HRuqu.js","./Modal-D-BoR8ZF.js","./Modal-Com1ybXA.css","./WalletAppIcon-DFfXB7SE.css"])))=>i.map(i=>d[i]);
import{AA as e,AE as t,AO as n,BO as r,Bi as i,CO as a,DE as o,DO as s,EO as c,Gl as l,Jp as u,Nf as d,OO as f,Pf as p,RO as m,Ta as h,Zi as g,_i as _,c as v,cO as y,f as ee,gC as b,gO as x,hO as S,m as C,pC as w,s as T,vO as E}from"./index-CwQcfjQJ.js";import{l as te}from"./FullNameTitle-dZfvFv15.js";import{t as ne}from"./ListItem-R2QOYFCO.js";import{b as re,v as D}from"./Modal-D-BoR8ZF.js";import{w as O}from"./WalletAppIcon-BecIOhwl.js";var k=`C:/Users/HMPIWD/Desktop/Prog/telegram-hmp/src/components/ui/TextArea.tsx`,A=a(({ref:i,id:a,className:o,value:s,label:l,error:u,success:d,disabled:p,readOnly:g,placeholder:_,autoComplete:v,inputMode:y,maxLength:S,maxLengthIndicator:C,hasLengthIndicator:w,tabIndex:T,onChange:E,onInput:te,onKeyPress:ne,onKeyDown:re,onBlur:D,onPaste:O,noReplaceNewlines:A})=>{let j=n();i&&(j=i);let M=h(),N=u||d||l,P=t(`input-group`,s&&`touched`,u?`error`:d&&`success`,p&&`disabled`,g&&`disabled`,N&&`with-label`,o),F=n(),I=b(e=>{F.current=e.value,r(()=>{e.style.height=`0`,m(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});f(()=>{let e=j.current;e&&e.value!==F.current&&I(e)},[s]);let L=c(e=>{let t=e.currentTarget;if(!A){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}I(t),E?.(e)},[A,E]);return x(`div`,{className:P,dir:M.isRtl?`rtl`:void 0,children:[x(`textarea`,{ref:j,className:`form-control`,id:a,dir:`auto`,value:s||``,tabIndex:T,placeholder:_,maxLength:S,autoComplete:v,spellCheck:!e&&void 0,inputMode:y,disabled:p,readOnly:g,onChange:L,onInput:te,onKeyPress:ne,onKeyDown:re,onBlur:D,onPaste:O,"aria-label":N},void 0,!1,{fileName:k,lineNumber:122,columnNumber:7},void 0),N&&x(`label`,{htmlFor:a,children:N},void 0,!1,{fileName:k,lineNumber:145,columnNumber:9},void 0),(C||w&&S!==void 0)&&x(`div`,{className:`max-length-indicator`,children:x(ee,{text:C||Math.max(0,S-(s||``).length).toString()},void 0,!1,{fileName:k,lineNumber:149,columnNumber:11},void 0)},void 0,!1,{fileName:k,lineNumber:148,columnNumber:9},void 0)]},void 0,!0,{fileName:k,lineNumber:121,columnNumber:5},void 0)}),j=o(`#0098EA`),M={blue:j,blueGradient:[o(`#0158AF`),o(`#67D0FF`)],purple:o(`#966FFE`),purpleGradient:[o(`#6B93FF`),o(`#E46ACE`)],gold:o(`#FFBF0A`),goldGradient:[o(`#FDEB32`),o(`#D75902`)]},N={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},P={width:350,height:230,particleCount:100,color:j,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},F=.67,I=1.33,L=2.2,R=new Map;function z(e,t){let n=R.get(e);return n||(n=ie(e),R.set(e,n)),n.addSystem(t)}function ie(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=B(t,t.VERTEX_SHADER,ae),r=B(t,t.FRAGMENT_SHADER,oe);if(!n||!r)throw Error(`Failed to create shaders`);let i=se(t,n,r);if(!i)throw Error(`Failed to create shader program`);let a=window.devicePixelRatio||1,o=new Map,s={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},c,l;function u(e){let n=new ce(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),o=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*a,i[t*2+1]=_*a,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*a;o[t*2]=m*v,o[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*F*a:y<.7?l[t]=r.baseSize*I*a:l[t]=r.baseSize*L*a,u[t]=n.nextBetween(.3,.8);let[ee,b,x]=ue(r.color,n).coords;d[t*3]=ee||0,d[t*3+1]=b||0,d[t*3+2]=x||0}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function d(){let n=0,r=0;o.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),o.size===0&&(n=P.width,r=P.height),(e.width!==n*a||e.height!==r*a)&&(e.width=n*a,e.height=r*a,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function f(){t.useProgram(i),t.uniform2f(s.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(s.uniforms.rotationMatrices,!1,le()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function p(e){c&&=(t.clear(t.COLOR_BUFFER_BIT),o.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(s.uniforms.time,r),t.uniform1f(s.uniforms.canvasWidth,n.config.width*a),t.uniform1f(s.uniforms.canvasHeight,n.config.height*a),t.uniform1f(s.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(s.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(s.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(s.uniforms.edgeFadeZone,n.config.edgeFadeZone*a),t.uniform2f(s.uniforms.spawnCenter,n.centerX*a,n.centerY*a),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(s.attributes.startPosition),t.vertexAttribPointer(s.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(s.attributes.velocity),t.vertexAttribPointer(s.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(s.attributes.startTime),t.vertexAttribPointer(s.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(s.attributes.lifetime),t.vertexAttribPointer(s.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(s.attributes.size),t.vertexAttribPointer(s.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(s.attributes.baseOpacity),t.vertexAttribPointer(s.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(s.attributes.color),t.vertexAttribPointer(s.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(p))}function m(e){let n=E(),r={...P,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return o.set(n,i),u(i),d(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{h(n)},r.selfDestroyTime*1e3)),o.size===1&&(f(),l=g.subscribe(()=>{let e=!g();e&&!c?c=requestAnimationFrame(p):!e&&c&&(cancelAnimationFrame(c),c=void 0)}),c=requestAnimationFrame(p)),()=>h(n)}function h(e){let n=o.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),o.delete(e),o.size===0&&_())}function _(){c!==void 0&&(cancelAnimationFrame(c),c=void 0),l?.(),o.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),R.delete(e)}return{addSystem:m}}var ae=`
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
`,oe=`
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
`;function B(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function se(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var ce=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},V;function le(){if(!V){V=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);V[e*4]=n,V[e*4+1]=r,V[e*4+2]=-r,V[e*4+3]=n}}return V}function ue(e,t){if(`coords`in e)return e;let[n,r]=e,[i,a,s]=n.coords,[c,l,u]=r.coords;return o({space:`srgb`,coords:[t.nextBetween(i||0,c||0),t.nextBetween(a||0,l||0),t.nextBetween(s||0,u||0)]})}var de={sparkles:`JxY8hVTW`},fe=`C:/Users/HMPIWD/Desktop/Prog/telegram-hmp/src/components/common/InteractiveSparkles.tsx`,pe={centerShift:[0,-36]},me=15,H=a(({color:e=`purple`,centerShift:r=pe.centerShift,isDisabled:i,className:a,onRequestAnimation:o})=>{let c=n(),l=n(0);return f(()=>{if(!i)return z(c.current,{color:M[`${e}Gradient`],centerShift:r})},[r,e,i]),s(()=>{o&&o(()=>{if(i)return;let t=Date.now();t-l.current<me||(l.current=t,z(c.current,{color:M[`${e}Gradient`],centerShift:r,...N}))})},[r,e,i,o]),x(`canvas`,{ref:c,className:t(de.sparkles,a)},void 0,!1,{fileName:fe,lineNumber:66,columnNumber:5},void 0)}),U={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},W=`C:/Users/HMPIWD/Desktop/Prog/telegram-hmp/src/components/modals/wallet/WalletDiamond.tsx`,G=a(({size:e})=>{let r=n(),a=p(u),[o,c]=i(),[l,d]=i(),f=a&&!l;if(s(()=>{if(!f)return;let e=r.current,t,n=!1;return w(async()=>{let{setupDiamond:e}=await import(`./diamond-ws40Vf-k.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(({setupDiamond:r})=>{n||(t=r(e,c,d))},d),()=>{n=!0,t?.()}},[f]),!f)return x(re,{tgsUrl:v.BlueDiamond,previewUrl:T.BlueDiamond,size:e,play:a,nonInteractive:!a},void 0,!1,{fileName:W,lineNumber:49,columnNumber:7},void 0);let m=Math.round(e*(window.devicePixelRatio||1));return x(`div`,{className:U.root,style:`width: ${e}px; height: ${e}px`,children:[x(`img`,{src:T.BlueDiamond3d,alt:``,draggable:!1,className:t(U.preview,o&&U.previewHidden)},void 0,!1,{fileName:W,lineNumber:64,columnNumber:7},void 0),x(`canvas`,{ref:r,className:t(U.canvas,o&&U.ready),width:m,height:m,style:`width: ${e}px; height: ${e}px`},void 0,!1,{fileName:W,lineNumber:70,columnNumber:7},void 0)]},void 0,!0,{fileName:W,lineNumber:63,columnNumber:5},void 0)}),K={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},he=`C:/Users/HMPIWD/Desktop/Prog/telegram-hmp/src/components/modals/common/SwayingStar.tsx`,ge=50;function _e({className:e,color:i,centerShift:a,onMouseMove:o}){let s=h(),c=n(),l=b(e=>{let t=e.currentTarget.getBoundingClientRect(),n=t.left+t.width/2+a[0],i=t.top+t.height/2+a[1],s=e.clientX-n,l=e.clientY-i,u=Math.max(-1,Math.min(1,s/ge)),d=Math.max(-1,Math.min(1,l/ge)),f=u*40,p=-d*40;r(()=>{c.current.style.transform=`scale(1.1) rotateX(${p}deg) rotateY(${f}deg)`}),o()}),u=b(()=>{r(()=>{c.current.style.transform=``})});return x(`div`,{className:t(K.root,e),onMouseMove:l,onMouseLeave:u,children:x(`div`,{ref:c,className:t(K.star,K[`star_${i}`]),role:`img`,"aria-label":s(`TelegramStars`)},void 0,!1,{fileName:he,lineNumber:60,columnNumber:7},this)},void 0,!1,{fileName:he,lineNumber:55,columnNumber:5},this)}var ve=a(_e),q={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},ye=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,J=`C:/Users/HMPIWD/Desktop/Prog/telegram-hmp/src/components/modals/common/ParticlesHeader.tsx`,Y=8*l,be=130,xe={centerShift:[0,-36]};function Se({model:e,sticker:r,color:i,title:a,description:o,isDisabled:s,className:c,modelClassName:l,titleClassName:u}){let d=n(),f=n(),p=b(()=>{f.current?.()}),m=b(e=>{f.current=e});return x(`div`,{className:t(q.root,q[e],c),children:[x(H,{color:i,centerShift:xe.centerShift,isDisabled:s,className:q.particles,onRequestAnimation:m},void 0,!1,{fileName:J,lineNumber:63,columnNumber:7},this),e===`swaying-star`?x(ve,{className:l,color:i,centerShift:xe.centerShift,onMouseMove:p},void 0,!1,{fileName:J,lineNumber:72,columnNumber:9},this):e===`ai-egg`?x(`img`,{src:ye,alt:``,role:`presentation`,"aria-hidden":`true`,className:t(q.cocoon,l),draggable:!1,onMouseMove:p},void 0,!1,{fileName:J,lineNumber:79,columnNumber:9},this):e===`diamond-3d`?x(`div`,{className:t(q.diamond3d,l),onMouseMove:p,children:x(G,{size:be},void 0,!1,{fileName:J,lineNumber:90,columnNumber:11},this)},void 0,!1,{fileName:J,lineNumber:89,columnNumber:9},this):e===`sticker`&&r&&x(`div`,{ref:d,className:t(q.stickerWrapper,l),style:`width: ${Y}px; height: ${Y}px`,onMouseMove:p,children:x(_,{containerRef:d,sticker:r,size:Y,shouldPreloadPreview:!0,shouldLoop:!0},void 0,!1,{fileName:J,lineNumber:99,columnNumber:11},this)},void 0,!1,{fileName:J,lineNumber:93,columnNumber:9},this),x(`h2`,{className:t(q.title,u),children:a},void 0,!1,{fileName:J,lineNumber:109,columnNumber:7},this),x(`div`,{className:q.description,children:o},void 0,!1,{fileName:J,lineNumber:113,columnNumber:7},this)]},void 0,!0,{fileName:J,lineNumber:62,columnNumber:5},this)}var Ce=a(Se),X={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`,customPeerItem:`hCQ8wSNV`},Z=`C:/Users/HMPIWD/Desktop/Prog/telegram-hmp/src/components/modals/common/TableInfo.tsx`,we=a(({tableData:e,className:n,onChatClick:r})=>{let{openChat:i}=y(),a=b(e=>{r?r(e):i({id:e})});if(!e?.length)return;function o(e){return typeof e==`object`&&`chatId`in e?x(D,{peerId:e.chatId,className:X.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:a},void 0,!1,{fileName:Z,lineNumber:48,columnNumber:9},this):typeof e==`object`&&`customPeer`in e?x(D,{customPeer:e.customPeer,className:t(X.chatItem,X.customPeerItem)},void 0,!1,{fileName:Z,lineNumber:61,columnNumber:9},this):e}return x(`div`,{className:t(X.table,n),children:e.map(([e,n])=>x(S,{children:[!!e&&x(`div`,{className:t(X.cell,X.title),children:e},void 0,!1,{fileName:Z,lineNumber:75,columnNumber:30},void 0),x(`div`,{className:t(X.cell,X.value,!e&&X.fullWidth),children:o(n)},void 0,!1,{fileName:Z,lineNumber:76,columnNumber:11},void 0)]},void 0,!0,{fileName:Z,lineNumber:74,columnNumber:9},void 0))},void 0,!1,{fileName:Z,lineNumber:72,columnNumber:5},void 0)}),Q={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},$=`C:/Users/HMPIWD/Desktop/Prog/telegram-hmp/src/components/modals/common/TableAboutModal.tsx`,Te=a(({className:e,isOpen:n,listItemData:r,headerIconName:i,headerIconPremiumGradient:a,header:o,footer:s,buttonText:c,hasBackdrop:l,absoluteCloseButtonColor:u,withSeparator:f,isNativeDialog:p,contentClassName:m,onClose:h,onButtonClick:g})=>x(te,{isOpen:n,className:t(Q.root,e),contentClassName:t(Q.content,m),hasAbsoluteCloseButton:!0,isNativeDialog:p,absoluteCloseButtonColor:u||(l?`translucent-white`:void 0),onClose:h,children:[i&&x(`div`,{className:t(Q.topIcon,a&&Q.premiumGradient),children:x(d,{name:i},void 0,!1,{fileName:$,lineNumber:65,columnNumber:11},void 0)},void 0,!1,{fileName:$,lineNumber:64,columnNumber:9},void 0),o,x(`div`,{className:Q.listItems,children:r?.map(([e,n,r])=>x(ne,{isStatic:!0,multiline:!0,icon:e,className:Q.listItem,children:[x(`span`,{className:t(`title`,Q.listItemTitle),children:n},void 0,!1,{fileName:$,lineNumber:78,columnNumber:15},void 0),x(`span`,{className:`subtitle`,children:r},void 0,!1,{fileName:$,lineNumber:79,columnNumber:15},void 0)]},void 0,!0,{fileName:$,lineNumber:72,columnNumber:13},void 0))},void 0,!1,{fileName:$,lineNumber:69,columnNumber:7},void 0),f&&x(O,{className:Q.separator},void 0,!1,{fileName:$,lineNumber:84,columnNumber:25},void 0),s,!!c&&x(C,{onClick:g||h,children:c},void 0,!1,{fileName:$,lineNumber:87,columnNumber:9},void 0)]},void 0,!0,{fileName:$,lineNumber:54,columnNumber:5},void 0));export{H as a,G as i,we as n,A as o,Ce as r,Te as t};
//# sourceMappingURL=TableAboutModal-X0I2Vye3.js.map