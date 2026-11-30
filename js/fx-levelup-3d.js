// =========================================================================
// PYTHON LAB v7.6 — 12-LEVEL 3D LEVEL-UP CARD ENGINE (EXTRACTED FROM v6.1)
// =========================================================================
const LEVEL_CARD_IMAGES = {"1": "./assets/img/level-card-01.webp", "2": "./assets/img/level-card-02.webp", "3": "./assets/img/level-card-03.webp", "4": "./assets/img/level-card-04.webp", "5": "./assets/img/level-card-05.webp", "6": "./assets/img/level-card-06.webp", "7": "./assets/img/level-card-07.webp", "8": "./assets/img/level-card-08.webp", "9": "./assets/img/level-card-09.webp", "10": "./assets/img/level-card-10.webp", "11": "./assets/img/level-card-11.webp", "12": "./assets/img/level-card-12.webp"};

    // === 3D Epic Level-Up Card Reveal Module v2 (12-Tier Cyber Holo Three.js Engine) ===
    const LEVEL_CARD_THEMES = [
      { lv: 1,  code: 'Lv.01', name: '電光鮮檸', hex: '#E6FF00', color: 0xE6FF00 },
      { lv: 2,  code: 'Lv.02', name: '螢光薄荷', hex: '#00F5A0', color: 0x00F5A0 },
      { lv: 3,  code: 'Lv.03', name: '電光青藍', hex: '#00E5FF', color: 0x00E5FF },
      { lv: 4,  code: 'Lv.04', name: '電光鮮檸', hex: '#E6FF00', color: 0xE6FF00 },
      { lv: 5,  code: 'Lv.05', name: '螢光薄荷', hex: '#00F5A0', color: 0x00F5A0 },
      { lv: 6,  code: 'Lv.06', name: '電光青藍', hex: '#00E5FF', color: 0x00E5FF },
      { lv: 7,  code: 'Lv.07', name: '電光鮮檸', hex: '#E6FF00', color: 0xE6FF00 },
      { lv: 8,  code: 'Lv.08', name: '螢光薄荷', hex: '#00F5A0', color: 0x00F5A0 },
      { lv: 9,  code: 'Lv.09', name: '電光青藍', hex: '#00E5FF', color: 0x00E5FF },
      { lv: 10, code: 'Lv.10', name: '電光鮮檸', hex: '#E6FF00', color: 0xE6FF00 },
      { lv: 11, code: 'Lv.11', name: '螢光薄荷', hex: '#00F5A0', color: 0x00F5A0 },
      { lv: 12, code: 'Lv.12', name: '至尊鮮檸', hex: '#E6FF00', color: 0xE6FF00 }
    ];

    function getLevelTheme(lvNum) {
      const idx = Math.max(1, Math.min(12, Number(lvNum) || 1)) - 1;
      return LEVEL_CARD_THEMES[idx];
    }



    (function initLevelUp3DModule() {
      let activeCleanup = null;

      const T_BUILD_END = 1.25;
      const T_FLIP_END  = 2.25;
      const T_BURST_END = 2.95;

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }
      function easeOutBack(t) {
        const c1 = 1.45, c3 = c1 + 1;
        return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      }

      function makeRoundedShape(w, h, r) {
        const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
        return s;
      }

      // Cyber Blue Circuit </> Python Card Back
      function createCyberCardBackTex() {
        const c = document.createElement('canvas');
        c.width = 768; c.height = 1152;
        const ctx = c.getContext('2d');
        const W = c.width, H = c.height;

        // Pure matte charcoal graphite surface (zero blue tint)
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, '#18181B');
        bg.addColorStop(0.5, '#111111');
        bg.addColorStop(1, '#0C0C0E');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Subtle diagonal crystal facet sheen
        const sheen = ctx.createLinearGradient(0, 0, W, H);
        sheen.addColorStop(0, 'rgba(230, 255, 0, 0.08)');
        sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0.03)');
        sheen.addColorStop(0.55, 'rgba(0, 245, 160, 0.05)');
        sheen.addColorStop(1, 'rgba(0, 229, 255, 0.06)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 0, W, H);

        // Crisp double hairline border
        ctx.strokeStyle = '#E6FF00';
        ctx.lineWidth = 10;
        ctx.strokeRect(28, 28, W - 56, H - 56);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 2;
        ctx.strokeRect(52, 52, W - 104, H - 104);

        // Minimal corner ticks
        ctx.fillStyle = '#E6FF00';
        [[72, 72], [W - 96, 72], [72, H - 96], [W - 96, H - 96]].forEach(([x, y]) => {
          ctx.fillRect(x, y, 24, 6);
        });

        // Center Brand Pixel-Cross Logo (Matches Top-Left Site Logo)
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.shadowColor = 'rgba(230, 255, 0, 0.55)';
        ctx.shadowBlur = 36;

        const cell = 74;
        const r = 14;
        const drawSq = (x, y, fill, stroke) => {
          ctx.beginPath();
          ctx.roundRect(x - cell / 2, y - cell / 2, cell, cell, r);
          ctx.fillStyle = fill;
          ctx.fill();
          if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = 4;
            ctx.stroke();
          }
        };
        drawSq(0, -cell - 10, '#E6FF00');
        drawSq(0, cell + 10, '#E6FF00');
        drawSq(-cell - 10, 0, '#E6FF00');
        drawSq(cell + 10, 0, '#E6FF00');
        ctx.shadowBlur = 0;
        drawSq(0, 0, '#18181B', '#E6FF00');
        ctx.restore();

        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 4;
        return tex;
      }

      // Procedural Pedestal Stone + Glowing Concentric Circuit Runes
      function createPedestalTex() {
        const size = 1024;
        const c = document.createElement('canvas');
        c.width = size; c.height = size;
        const ctx = c.getContext('2d');
        const cx = size / 2, cy = size / 2;
        const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, size / 2);
        bg.addColorStop(0, '#1E1E22');
        bg.addColorStop(0.6, '#141416');
        bg.addColorStop(1, '#0B0B0D');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, size, size);

        [160, 250, 340, 425, 470].forEach((r, idx) => {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = idx === 2 || idx === 4 ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.25)';
          ctx.lineWidth = idx === 2 ? 4 : 2;
          ctx.stroke();
        });
        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < 24; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI * 2) / 24);
          ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.22)';
          ctx.lineWidth = i % 3 === 0 ? 3 : 1.5;
          ctx.beginPath();
          ctx.moveTo(255, 0);
          ctx.lineTo(335, 0);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 4;
        return tex;
      }

      function makeDotTex() {
        const c = document.createElement('canvas');
        c.width = 64; c.height = 64;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.35, 'rgba(255,255,255,0.75)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(c);
      }

      // Reusable Web Audio Context for 3D Level-Up SFX
      let sfxCtx = null;
      function getSfxCtx(audioOn) {
        if (!audioOn) return null;
        try {
          if (!sfxCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) sfxCtx = new AC();
          }
          if (sfxCtx && sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
          return sfxCtx;
        } catch (e) { return null; }
      }

      function playBuildSFX(lv, audioOn) {
        const ctx = getSfxCtx(audioOn); if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const base = 90 + lv * 8;
          const osc = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(base, now);
          osc.frequency.exponentialRampToValueAtTime(base * 3.4, now + T_BUILD_END);
          f.type = 'lowpass';
          f.frequency.setValueAtTime(280, now);
          f.frequency.exponentialRampToValueAtTime(2200, now + T_BUILD_END);
          g.gain.setValueAtTime(0.001, now);
          g.gain.exponentialRampToValueAtTime(0.08, now + T_BUILD_END * 0.85);
          g.gain.exponentialRampToValueAtTime(0.001, now + T_BUILD_END + 0.14);
          osc.connect(f); f.connect(g); g.connect(ctx.destination);
          osc.start(now); osc.stop(now + T_BUILD_END + 0.18);
        } catch (e) {}
      }

      function playWhooshSFX(audioOn) {
        const ctx = getSfxCtx(audioOn); if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const bufSize = Math.floor(ctx.sampleRate * 0.85);
          const nBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
          const data = nBuf.getChannelData(0);
          for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
          const src = ctx.createBufferSource();
          src.buffer = nBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.Q.value = 2.2;
          bp.frequency.setValueAtTime(260, now);
          bp.frequency.exponentialRampToValueAtTime(1650, now + 0.42);
          bp.frequency.exponentialRampToValueAtTime(420, now + 0.85);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.075, now + 0.32);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
          src.connect(bp); bp.connect(g); g.connect(ctx.destination);
          src.start(now); src.stop(now + 0.86);
        } catch (e) {}
      }

      function playBurstSFX(lv, audioOn) {
        const ctx = getSfxCtx(audioOn); if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const boom = ctx.createOscillator(), bg = ctx.createGain();
          boom.type = 'sine';
          boom.frequency.setValueAtTime(138, now);
          boom.frequency.exponentialRampToValueAtTime(36, now + 0.5);
          bg.gain.setValueAtTime(0.24, now);
          bg.gain.exponentialRampToValueAtTime(0.001, now + 0.56);
          boom.connect(bg); bg.connect(ctx.destination);
          boom.start(now); boom.stop(now + 0.6);

          const shift = 1 + (lv - 1) * 0.035;
          const notes = lv === 12
            ? [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98]
            : [523.25, 659.25, 783.99, 1046.5, 1318.5];
          notes.forEach((f0, i) => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = i % 2 === 0 ? 'triangle' : 'sine';
            const t0 = now + i * 0.032;
            o.frequency.setValueAtTime(f0 * shift, t0);
            g.gain.setValueAtTime(0.001, t0);
            g.gain.linearRampToValueAtTime(0.068 / (1 + i * 0.14), t0 + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0008, t0 + (lv === 12 ? 1.85 : 1.45));
            o.connect(g); g.connect(ctx.destination);
            o.start(t0); o.stop(t0 + (lv === 12 ? 1.9 : 1.5));
          });
        } catch (e) {}
      }

      window.showLevelUpCard = function showLevelUpCard(options = {}) {
        if (typeof THREE === 'undefined') {
          if (typeof options.onClose === 'function') options.onClose();
          return;
        }
        if (typeof activeCleanup === 'function') {
          activeCleanup(false);
        }

        const startLv = Math.max(1, Math.min(12, Number(options.lv) || 1));
        const durationMs = Number(options.durationMs) > 3500 ? Number(options.durationMs) : 7200;
        const onClose = typeof options.onClose === 'function' ? options.onClose : null;

        const st = {
          idx: startLv - 1,
          isPlaying: true,
          animTime: 0,
          burstTriggered: false,
          whooshPlayed: false,
          autoCloseTimer: null,
          audioOn: options.enableAudio !== false,
          pointerX: 0,
          pointerY: 0,
          smoothX: 0,
          smoothY: 0,
          pointerActive: false,
          disposed: false
        };

        // Pure 3D Stage Only (Zero text overlays or buttons)
        const overlay = document.createElement('div');
        overlay.className = 'lvlup-3d-overlay';
        const host = document.createElement('div');
        host.className = 'lvlup-3d-canvas-host';
        const flashEl = document.createElement('div');
        flashEl.className = 'lvlup-3d-flash';
        overlay.appendChild(host);
        overlay.appendChild(flashEl);
        document.body.appendChild(overlay);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x111111, 0.036);

        const camera = new THREE.PerspectiveCamera(38, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 100);
        camera.position.set(0, 1.05, 8.8);

        scene.add(new THREE.AmbientLight(0xa1a1aa, 1.0));
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.55); keyLight.position.set(4.5, 6.5, 6.5); scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xE6FF00, 0.85); rimLight.position.set(-5.5, 3, -4.5); scene.add(rimLight);
        const themeLight = new THREE.PointLight(0x00b4ff, 2.2, 16, 1.6); themeLight.position.set(0, 0.3, 1.8); scene.add(themeLight);
        const pedLight = new THREE.PointLight(0x00b4ff, 2.0, 12, 1.8); pedLight.position.set(0, -1.7, 0.4); scene.add(pedLight);

        const disposables = { geos: [], mats: [], texs: [] };
        const texLoader = new THREE.TextureLoader();
        texLoader.setCrossOrigin('anonymous');
        const keyStr = String(st.idx + 1);
        const cardSrc = (typeof LEVEL_CARD_IMAGES !== 'undefined' && (LEVEL_CARD_IMAGES[keyStr] || LEVEL_CARD_IMAGES['1'])) || options.frontImageUrl || '';
        const cardTex = texLoader.load(cardSrc);
        cardTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        disposables.texs.push(cardTex);

        const item = LEVEL_CARD_THEMES[st.idx];
        const themeCol = new THREE.Color(item.color);

        // Pedestal
        const pedestalGroup = new THREE.Group();
        pedestalGroup.position.set(0, -2.62, 0);
        scene.add(pedestalGroup);

        const pedTex = createPedestalTex();
        disposables.texs.push(pedTex);
        const pedTopMat = new THREE.MeshStandardMaterial({
          map: pedTex, emissiveMap: pedTex, emissive: themeCol.clone(), emissiveIntensity: 0.45, roughness: 0.65, metalness: 0.3
        });
        const pedSideMat = new THREE.MeshStandardMaterial({ color: 0x161619, roughness: 0.8, metalness: 0.25 });
        const pedGeo = new THREE.CylinderGeometry(3.85, 4.25, 0.55, 64);
        const pedMesh = new THREE.Mesh(pedGeo, [pedSideMat, pedTopMat, pedSideMat]);
        pedestalGroup.add(pedMesh);

        const pedRimGeo = new THREE.TorusGeometry(3.85, 0.032, 16, 96);
        const pedRimMat = new THREE.MeshStandardMaterial({ color: themeCol.clone(), emissive: themeCol.clone(), emissiveIntensity: 0.7, metalness: 0.9, roughness: 0.2 });
        const pedRim = new THREE.Mesh(pedRimGeo, pedRimMat);
        pedRim.rotation.x = Math.PI / 2;
        pedRim.position.y = 0.27;
        pedestalGroup.add(pedRim);
        disposables.geos.push(pedGeo, pedRimGeo);
        disposables.mats.push(pedTopMat, pedSideMat, pedRimMat);

        // Dual-Ring Shockwave Shader
        const shockUniforms = {
          uProgress: { value: 0.0 },
          uOpacity: { value: 0.0 },
          uColor: { value: themeCol.clone() }
        };
        const shockGeo = new THREE.PlaneGeometry(9.6, 9.6);
        const shockMat = new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
          uniforms: shockUniforms,
          vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
          fragmentShader: `
            uniform float uProgress, uOpacity; uniform vec3 uColor; varying vec2 vUv;
            void main(){
              vec2 p = vUv * 2.0 - 1.0; float dist = length(p);
              float r = mix(0.05, 0.98, uProgress); float w = mix(0.11, 0.04, uProgress);
              float ring = smoothstep(r - w, r, dist) * (1.0 - smoothstep(r, r + w * 1.4, dist));
              float r2 = max(0.0, r - 0.14);
              float ring2 = smoothstep(r2 - 0.035, r2, dist) * (1.0 - smoothstep(r2, r2 + 0.05, dist)) * 0.45;
              float a = (ring + ring2) * uOpacity * (1.0 - smoothstep(0.82, 1.0, dist));
              gl_FragColor = vec4(mix(uColor, vec3(1.0), ring * 0.7), a);
            }`
        });
        const shockPlane = new THREE.Mesh(shockGeo, shockMat);
        shockPlane.rotation.x = -Math.PI / 2;
        shockPlane.position.y = 0.295;
        pedestalGroup.add(shockPlane);
        disposables.geos.push(shockGeo);
        disposables.mats.push(shockMat);

        // 3D Rounded Beveled Card
        const cardRoot = new THREE.Group();
        cardRoot.position.set(0, 0.08, 0);
        cardRoot.rotation.set(0.06, Math.PI, 0);
        cardRoot.scale.set(0.94, 0.94, 0.94);
        scene.add(cardRoot);

        const CARD_W = 2.52, CARD_H = 3.78, CARD_D = 0.08, CARD_R = 0.14;
        const cShape = makeRoundedShape(CARD_W, CARD_H, CARD_R);
        const extrudeGeo = new THREE.ExtrudeGeometry(cShape, {
          depth: CARD_D, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.022, bevelThickness: 0.022
        });
        extrudeGeo.center();
        const cardEdgeMat = new THREE.MeshStandardMaterial({
          color: themeCol.clone(), emissive: themeCol.clone().multiplyScalar(0.5), emissiveIntensity: 0.45, metalness: 0.9, roughness: 0.2
        });
        cardRoot.add(new THREE.Mesh(extrudeGeo, cardEdgeMat));

        const faceGeo = new THREE.ShapeGeometry(cShape, 24);
        const fPos = faceGeo.attributes.position, fUv = faceGeo.attributes.uv;
        for (let i = 0; i < fPos.count; i++) {
          fUv.setXY(i, (fPos.getX(i) + CARD_W / 2) / CARD_W, (fPos.getY(i) + CARD_H / 2) / CARD_H);
        }
        fUv.needsUpdate = true;

        const foilUniforms = {
          uMap: { value: cardTex },
          uTime: { value: 0 },
          uTilt: { value: new THREE.Vector2(0, 0) },
          uFoil: { value: 0 },
          uFlash: { value: 0 }
        };
        const frontMat = new THREE.ShaderMaterial({
          uniforms: foilUniforms,
          vertexShader: `varying vec2 vUv; varying vec3 vNormal, vViewDir;
            void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.0); vNormal=normalize(normalMatrix*normal); vViewDir=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
          fragmentShader: `
            uniform sampler2D uMap; uniform float uTime, uFoil, uFlash; uniform vec2 uTilt;
            varying vec2 vUv; varying vec3 vNormal, vViewDir;
            vec3 rainbow(float t){ return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67))); }
            void main(){
              vec3 base = texture2D(uMap, vUv).rgb;
              vec3 lDir = normalize(vec3(0.45 + uTilt.x * 0.9, 0.65 - uTilt.y * 0.9, 1.0));
              float spec = pow(max(dot(vNormal, normalize(lDir + vViewDir)), 0.0), 26.0);
              float diag = vUv.x * 0.85 + vUv.y * 0.55;
              float sweep = diag + uTilt.x * 0.68 - uTilt.y * 0.42 + sin(uTime * 0.95) * 0.28;
              float band = exp(-pow((fract(sweep * 0.65) - 0.5) * 4.4, 2.0));
              vec3 irid = rainbow(diag * 1.4 + uTilt.x * 1.2 + uTilt.y * 0.8 + uTime * 0.24);
              vec3 col = base + vec3(1.0) * spec * 0.2 + (irid * band * 0.46 + vec3(1.0) * band * 0.28) * uFoil;
              col = mix(col, vec3(1.0), uFlash * 0.82);
              gl_FragColor = vec4(col, 1.0);
            }`
        });
        const frontMesh = new THREE.Mesh(faceGeo, frontMat);
        frontMesh.position.z = CARD_D / 2 + 0.0235;
        cardRoot.add(frontMesh);

        const backTex = createCyberCardBackTex();
        disposables.texs.push(backTex);
        const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.32, metalness: 0.45 });
        const backMesh = new THREE.Mesh(faceGeo, backMat);
        backMesh.rotation.y = Math.PI;
        backMesh.position.z = -(CARD_D / 2 + 0.0235);
        cardRoot.add(backMesh);
        disposables.geos.push(extrudeGeo, faceGeo);
        disposables.mats.push(cardEdgeMat, frontMat, backMat);

        // Seamless Feathered Aura
        const auraUniforms = {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uBurst: { value: 0 },
          uColor: { value: themeCol.clone() }
        };
        const auraGeo = new THREE.PlaneGeometry(CARD_W * 2.8, CARD_H * 2.25);
        const auraMat = new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
          uniforms: auraUniforms,
          vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
          fragmentShader: `
            uniform float uTime, uIntensity, uBurst; uniform vec3 uColor; varying vec2 vUv;
            void main(){
              vec2 p = vUv * 2.0 - 1.0;
              vec2 d = abs(p) - vec2(0.42, 0.52);
              float sdf = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
              float glow = exp(-max(sdf, 0.0) * 6.2);
              float ang = atan(p.y, p.x);
              float rays = 0.72 + 0.28 * sin(ang * 14.0 + uTime * 3.8) * cos(ang * 7.0 - uTime * 2.1);
              float burst = exp(-length(p) * 2.3) * (0.65 + 0.35 * sin(ang * 18.0 - uTime * 5.0));
              float fade = smoothstep(1.0, 0.62, max(abs(p.x), abs(p.y)));
              vec3 col = mix(uColor, vec3(1.0), clamp(glow * 0.75, 0.0, 1.0));
              gl_FragColor = vec4(col, clamp((glow * rays * uIntensity + burst * uBurst * 1.35) * fade, 0.0, 1.0));
            }`
        });
        const auraPlane = new THREE.Mesh(auraGeo, auraMat);
        auraPlane.position.z = -0.15;
        cardRoot.add(auraPlane);
        disposables.geos.push(auraGeo);
        disposables.mats.push(auraMat);

        themeLight.color.copy(themeCol);
        pedLight.color.copy(themeCol);
        flashEl.style.background = `radial-gradient(circle at 50% 46%, rgba(255,255,255,0.95) 0%, ${item.hex}99 36%, transparent 72%)`;

        // Ambient Particles + Burst Sparks
        const dotTex = makeDotTex();
        disposables.texs.push(dotTex);

        const AMB_N = 170;
        const ambPos = new Float32Array(AMB_N * 3), ambVel = new Float32Array(AMB_N * 3);
        for (let i = 0; i < AMB_N; i++) {
          ambPos[i * 3] = (Math.random() - 0.5) * 12;
          ambPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
          ambPos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
          ambVel[i * 3] = (Math.random() - 0.5) * 0.14;
          ambVel[i * 3 + 1] = 0.2 + Math.random() * 0.35;
          ambVel[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
        }
        const ambGeo = new THREE.BufferGeometry();
        ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
        const ambMat = new THREE.PointsMaterial({
          size: 0.14, map: dotTex, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, color: themeCol.clone()
        });
        scene.add(new THREE.Points(ambGeo, ambMat));
        disposables.geos.push(ambGeo);
        disposables.mats.push(ambMat);

        const SPK_N = 140;
        const spkPos = new Float32Array(SPK_N * 3), spkVel = new Float32Array(SPK_N * 3);
        let spkLife = 0;
        const spkGeo = new THREE.BufferGeometry();
        spkGeo.setAttribute('position', new THREE.BufferAttribute(spkPos, 3));
        const spkMat = new THREE.PointsMaterial({
          size: 0.22, map: dotTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
          color: themeCol.clone().lerp(new THREE.Color(0xffffff), 0.5)
        });
        scene.add(new THREE.Points(spkGeo, spkMat));
        disposables.geos.push(spkGeo);
        disposables.mats.push(spkMat);

        function fireSparks() {
          spkLife = 1.0;
          for (let i = 0; i < SPK_N; i++) {
            spkPos[i * 3] = (Math.random() - 0.5) * 0.5;
            spkPos[i * 3 + 1] = 0.25 + (Math.random() - 0.5) * 0.7;
            spkPos[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
            const th = Math.random() * Math.PI * 2;
            const ph = Math.acos(2 * Math.random() - 1);
            const sp = 2.6 + Math.random() * 5.2;
            spkVel[i * 3] = Math.sin(ph) * Math.cos(th) * sp;
            spkVel[i * 3 + 1] = Math.sin(ph) * Math.sin(th) * sp * 0.85 + 1.05;
            spkVel[i * 3 + 2] = Math.cos(ph) * sp * 0.7;
          }
          spkGeo.attributes.position.needsUpdate = true;
        }

        // Tilt + Click anywhere (after reveal) or press ESC to dismiss
        let pointerDownPos = null;
        const onPointerMove = (e) => {
          const cx = e.touches ? e.touches[0].clientX : e.clientX;
          const cy = e.touches ? e.touches[0].clientY : e.clientY;
          st.pointerX = Math.max(-1, Math.min(1, (cx / Math.max(1, window.innerWidth)) * 2 - 1));
          st.pointerY = Math.max(-1, Math.min(1, (cy / Math.max(1, window.innerHeight)) * 2 - 1));
          st.pointerActive = true;
        };
        const onPointerLeave = () => { st.pointerActive = false; };
        const onHostDown = (e) => { pointerDownPos = { x: e.clientX, y: e.clientY }; };
        const onHostUp = (e) => {
          if (!pointerDownPos || st.animTime < T_BURST_END) return;
          if (Math.abs(e.clientX - pointerDownPos.x) < 10 && Math.abs(e.clientY - pointerDownPos.y) < 10) {
            fadeAndClose(true);
          }
        };
        const onKeyDown = (e) => { if (e.key === 'Escape') fadeAndClose(true); };

        host.addEventListener('pointermove', onPointerMove, { passive: true });
        host.addEventListener('touchmove', onPointerMove, { passive: true });
        host.addEventListener('pointerleave', onPointerLeave);
        host.addEventListener('pointerdown', onHostDown);
        host.addEventListener('pointerup', onHostUp);
        window.addEventListener('keydown', onKeyDown);

        const handleResize = () => {
          const w = window.innerWidth, h = Math.max(1, window.innerHeight);
          camera.aspect = w / h;
          const pf = w < h ? Math.min(1.38, (h / w) * 0.72) : 1.0;
          camera.fov = 38 * pf;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', handleResize);
        handleResize();

        let rafId = null;
        let closing = false;
        function fadeAndClose(invokeCb) {
          if (closing || st.disposed) return;
          closing = true;
          overlay.classList.add('lvlup-3d-fadeout');
          setTimeout(() => cleanup(invokeCb), 440);
        }

        function cleanup(invokeCb = true) {
          if (st.disposed) return;
          st.disposed = true;
          if (rafId) cancelAnimationFrame(rafId);
          clearTimeout(st.autoCloseTimer);
          host.removeEventListener('pointermove', onPointerMove);
          host.removeEventListener('touchmove', onPointerMove);
          host.removeEventListener('pointerleave', onPointerLeave);
          host.removeEventListener('pointerdown', onHostDown);
          host.removeEventListener('pointerup', onHostUp);
          window.removeEventListener('keydown', onKeyDown);
          window.removeEventListener('resize', handleResize);
          disposables.geos.forEach((g) => { try { g.dispose(); } catch (e) {} });
          disposables.mats.forEach((m) => { try { m.dispose(); } catch (e) {} });
          disposables.texs.forEach((t) => { try { t.dispose(); } catch (e) {} });
          try { renderer.dispose(); } catch (e) {}
          if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
          if (activeCleanup === cleanup) activeCleanup = null;
          if (invokeCb && onClose) onClose();
        }
        activeCleanup = cleanup;

        playBuildSFX(item.lv, st.audioOn);
        st.autoCloseTimer = setTimeout(() => fadeAndClose(true), durationMs);

        const clock = new THREE.Clock();
        function animate() {
          if (st.disposed) return;
          rafId = requestAnimationFrame(animate);
          const dt = Math.min(clock.getDelta(), 0.05);
          const elapsed = clock.getElapsedTime();
          foilUniforms.uTime.value = elapsed;
          auraUniforms.uTime.value = elapsed;
          pedMesh.rotation.y = elapsed * 0.09;

          const ap = ambGeo.attributes.position.array;
          const boost = st.isPlaying && st.animTime < T_FLIP_END ? 2.5 : 1.0;
          for (let i = 0; i < AMB_N; i++) {
            ap[i * 3] += ambVel[i * 3] * dt * boost;
            ap[i * 3 + 1] += ambVel[i * 3 + 1] * dt * boost;
            ap[i * 3 + 2] += ambVel[i * 3 + 2] * dt * boost;
            if (ap[i * 3 + 1] > 4.2) {
              ap[i * 3 + 1] = -3.4;
              ap[i * 3] = (Math.random() - 0.5) * 11;
            }
          }
          ambGeo.attributes.position.needsUpdate = true;

          if (spkLife > 0) {
            spkLife = Math.max(0, spkLife - dt * 0.92);
            const sp = spkGeo.attributes.position.array;
            for (let i = 0; i < SPK_N; i++) {
              sp[i * 3] += spkVel[i * 3] * dt;
              sp[i * 3 + 1] += spkVel[i * 3 + 1] * dt;
              sp[i * 3 + 2] += spkVel[i * 3 + 2] * dt;
              spkVel[i * 3 + 1] -= 4.2 * dt;
            }
            spkGeo.attributes.position.needsUpdate = true;
            spkMat.opacity = Math.pow(spkLife, 1.3);
          }

          if (st.isPlaying) {
            st.animTime += dt;
            const t = st.animTime;
            const isLv12 = st.idx === 11;

            if (t < T_BUILD_END) {
              const p = t / T_BUILD_END, e = p * p;
              auraUniforms.uIntensity.value = e * (isLv12 ? 1.85 : 1.45);
              themeLight.intensity = 1.6 + e * 3.8;
              pedTopMat.emissiveIntensity = 0.4 + e * 1.1;
              const sh = e * 0.042;
              cardRoot.position.x = (Math.random() - 0.5) * sh;
              cardRoot.position.y = 0.08 + e * 0.22 + (Math.random() - 0.5) * sh;
              cardRoot.rotation.y = Math.PI + Math.sin(t * 16) * 0.025 * e;
              cardRoot.scale.setScalar(0.94 + e * 0.06);
              camera.position.set(0, 1.05, 8.8 - e * 0.6);
            } else if (t < T_FLIP_END) {
              if (!st.whooshPlayed) {
                st.whooshPlayed = true;
                playWhooshSFX(st.audioOn);
              }
              const p = (t - T_BUILD_END) / (T_FLIP_END - T_BUILD_END);
              const e = easeInOutCubic(p);
              cardRoot.rotation.y = Math.PI * (1 - e);
              cardRoot.rotation.x = Math.sin(p * Math.PI) * -0.18;
              cardRoot.rotation.z = Math.sin(p * Math.PI) * 0.06;
              cardRoot.position.set(0, 0.3 + Math.sin(p * Math.PI) * 0.34, 0);
              cardRoot.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.08);
              auraUniforms.uIntensity.value = 1.45 + Math.sin(p * Math.PI) * 0.55;
              camera.position.set(0, 1.05, 8.2 + e * 0.2);
            } else if (t < T_BURST_END) {
              if (!st.burstTriggered) {
                st.burstTriggered = true;
                fireSparks();
                playBurstSFX(item.lv, st.audioOn);
              }
              const p = (t - T_FLIP_END) / (T_BURST_END - T_FLIP_END);
              const fd = Math.exp(-p * 5.2);
              flashEl.style.opacity = String((fd * (isLv12 ? 0.95 : 0.78)).toFixed(3));
              foilUniforms.uFlash.value = fd;
              auraUniforms.uBurst.value = Math.exp(-p * 3.4) * (isLv12 ? 1.35 : 1.0);
              auraUniforms.uIntensity.value = 1.3 * (1 - p * 0.65);
              shockUniforms.uProgress.value = 1 - Math.pow(1 - p, 2.2);
              shockUniforms.uOpacity.value = Math.sin(Math.min(1, p * 1.15) * Math.PI) * 1.35;
              const pop = easeOutBack(Math.min(1, p * 1.6));
              cardRoot.scale.setScalar(1 + (pop - 1) * 0.14 + fd * 0.06);
              cardRoot.rotation.set(0, 0, 0);
              const punch = fd * 0.14;
              camera.position.set(
                (Math.random() - 0.5) * punch,
                1.05 + (Math.random() - 0.5) * punch,
                8.4 + fd * 0.3
              );
              foilUniforms.uFoil.value = p;
            } else {
              st.isPlaying = false;
              flashEl.style.opacity = '0';
              shockUniforms.uOpacity.value = 0;
              foilUniforms.uFlash.value = 0;
              foilUniforms.uFoil.value = 1.0;
              auraUniforms.uBurst.value = 0;
              auraUniforms.uIntensity.value = 0.42;
              pedTopMat.emissiveIntensity = 0.55;
              themeLight.intensity = 2.0;
              camera.position.set(0, 1.05, 8.4);
              cardRoot.scale.setScalar(1);
            }
          } else {
            const tx = st.pointerActive ? st.pointerX * 0.42 : Math.sin(elapsed * 1.2) * 0.24;
            const ty = st.pointerActive ? st.pointerY * 0.28 : Math.cos(elapsed * 0.85) * 0.12;
            st.smoothX += (tx - st.smoothX) * Math.min(1, dt * 7.5);
            st.smoothY += (ty - st.smoothY) * Math.min(1, dt * 7.5);
            cardRoot.rotation.set(st.smoothY, st.smoothX, -st.smoothX * 0.07);
            cardRoot.position.y = 0.24 + Math.sin(elapsed * 1.7) * 0.08;
            foilUniforms.uTilt.value.set(st.smoothX, st.smoothY);
            auraUniforms.uIntensity.value = 0.38 + Math.sin(elapsed * 2.2) * 0.08;
          }

          camera.lookAt(0, 0.12, 0);
          renderer.render(scene, camera);
        }

        animate();
      };
    })();
