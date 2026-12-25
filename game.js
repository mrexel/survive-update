// ===================== CONFIG & DATA =====================
    const MAP_RADIUS = 115;
    const WEAPONS = [
      { id: 'rifle', name: 'Hunting Rifle', price: 0, dmg: 38, mag: 10, fireRate: 0.48, reload: 1.4, spread: 0.012, pellets: 1, range: 110, color: 0x5c4033, auto: false, recoil: 0.055 },
      { id: 'pistol', name: '9mm Tactical Pistol', price: 45, dmg: 22, mag: 15, fireRate: 0.22, reload: 0.9, spread: 0.025, pellets: 1, range: 55, color: 0x37474f, auto: false, recoil: 0.03 },
      { id: 'revolver', name: 'Magnum .44 Revolver', price: 80, dmg: 62, mag: 6, fireRate: 0.55, reload: 1.6, spread: 0.018, pellets: 1, range: 70, color: 0x90a4ae, auto: false, recoil: 0.11 },
      { id: 'shotgun', name: 'Pump Shotgun', price: 90, dmg: 20, mag: 6, fireRate: 0.72, reload: 1.7, spread: 0.095, pellets: 6, range: 45, color: 0x2f353b, auto: false, recoil: 0.12 },
      { id: 'sawedoff', name: 'Sawed-Off Shotgun', price: 115, dmg: 24, mag: 4, fireRate: 0.45, reload: 1.5, spread: 0.14, pellets: 8, range: 32, color: 0x4e342e, auto: false, recoil: 0.14 },
      { id: 'doublebarrel', name: 'Double-Barrel Shotgun', price: 160, dmg: 22, mag: 2, fireRate: 0.3, reload: 1.85, spread: 0.12, pellets: 10, range: 38, color: 0x6d4c41, auto: false, recoil: 0.17 },
      { id: 'smg', name: 'Tactical SMG', price: 140, dmg: 18, mag: 28, fireRate: 0.11, reload: 1.3, spread: 0.042, pellets: 1, range: 65, color: 0x3b444b, auto: true, recoil: 0.032 },
      { id: 'vector', name: 'Vector Rapid SMG', price: 195, dmg: 16, mag: 35, fireRate: 0.068, reload: 1.25, spread: 0.05, pellets: 1, range: 58, color: 0x263238, auto: true, recoil: 0.028 },
      { id: 'ak47', name: 'AK-47 Assault Rifle', price: 210, dmg: 34, mag: 30, fireRate: 0.135, reload: 1.75, spread: 0.032, pellets: 1, range: 95, color: 0x795548, auto: true, recoil: 0.055 },
      { id: 'm4a1', name: 'M4A1 Tactical Carbine', price: 235, dmg: 28, mag: 30, fireRate: 0.1, reload: 1.45, spread: 0.018, pellets: 1, range: 105, color: 0x455a64, auto: true, recoil: 0.036 },
      { id: 'crossbow', name: 'Combat Crossbow', price: 180, dmg: 95, mag: 1, fireRate: 0.85, reload: 1.2, spread: 0.004, pellets: 1, range: 90, color: 0x3e2723, auto: false, silent: true, recoil: 0.02 },
      { id: 'sniper', name: 'Marksman Sniper', price: 260, dmg: 120, mag: 5, fireRate: 1.05, reload: 2.0, spread: 0.002, pellets: 1, range: 160, color: 0x2c3e2d, auto: false, recoil: 0.14 },
      { id: 'barrett', name: 'Anti-Materiel .50 Cal', price: 420, dmg: 240, mag: 4, fireRate: 1.35, reload: 2.4, spread: 0.001, pellets: 1, range: 190, color: 0x212121, auto: false, recoil: 0.2 },
      { id: 'lmg', name: 'Heavy Assault LMG', price: 320, dmg: 30, mag: 45, fireRate: 0.125, reload: 2.3, spread: 0.028, pellets: 1, range: 95, color: 0x4b4836, auto: true, recoil: 0.045 },
      { id: 'minigun', name: 'Tactical Minigun', price: 550, dmg: 22, mag: 100, fireRate: 0.048, reload: 2.9, spread: 0.068, pellets: 1, range: 85, color: 0x1c1f22, auto: true, recoil: 0.03 }
    ];

    const SKINS = [
      { id: 'civ1', name: 'Civilian-1', body: 0x8d5524, torso: 0x3d6b4e, pants: 0x2c3e50, hat: 'none', hatColor: 0x333333 },
      { id: 'civ2', name: 'Civilian-2', body: 0xd2a679, torso: 0xb7410e, pants: 0x3b3b3b, hat: 'beanie', hatColor: 0x1f2933 },
      { id: 'pol1', name: 'Police-1', body: 0xd2a679, torso: 0x1a2d5a, pants: 0x0f1a33, hat: 'cap', hatColor: 0x122244, vest: true },
      { id: 'pol2', name: 'Police-2', body: 0x7b4c2e, torso: 0x16243d, pants: 0x0d1522, hat: 'helmet', hatColor: 0x111827, vest: true },
      { id: 'mil1', name: 'Military-1', body: 0xc69c6d, torso: 0x4a5d23, pants: 0x36451a, hat: 'helmet', hatColor: 0x3f4f1d, vest: true, backpack: true },
      { id: 'mil2', name: 'Military-2', body: 0x8d5524, torso: 0x555b52, pants: 0x2e332c, hat: 'helmet', hatColor: 0x232722, vest: true, backpack: true, visor: true }
    ];

    const CAM_MODES = ['first'];

    // ===================== AUDIO (Web Audio API) =====================
    let audioCtx = null;
    function ensureAudio() {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    }
    function playGunshot(weaponId) {
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const dur = weaponId === 'shotgun' || weaponId === 'sniper' ? 0.28 : 0.14;
      const bufferSize = Math.floor(audioCtx.sampleRate * dur);
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * (weaponId === 'sniper' ? 0.28 : 0.18)));
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(weaponId === 'smg' ? 2400 : weaponId === 'shotgun' ? 1100 : 1650, now);
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(weaponId === 'smg' ? 0.18 : 0.34, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
      noise.start(now);

      const osc = audioCtx.createOscillator();
      const og = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(weaponId === 'sniper' ? 130 : 180, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.12);
      og.gain.setValueAtTime(0.28, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(og); og.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.13);
    }
    function playHeartbeat() {
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      [0, 0.22].forEach((offset, idx) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 68 : 54, now + offset);
        osc.frequency.exponentialRampToValueAtTime(32, now + offset + 0.14);
        g.gain.setValueAtTime(idx === 0 ? 0.22 : 0.14, now + offset);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(now + offset); osc.stop(now + offset + 0.17);
      });
    }
    function playCoin() {
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(1320, now + 0.06);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.23);
    }

    // ===================== THREE.JS SETUP =====================
    const canvas = document.getElementById('gameCanvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x9ecbf0);
    scene.fog = new THREE.FogExp2(0xc4dff5, 0.007);

    const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.15, 420);

    // Lights
    const hemiLight = new THREE.HemisphereLight(0xdff4ff, 0x3f5e36, 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff5d6, 2.0);
    sunLight.position.set(60, 95, 45);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 260;
    const d = 95;
    sunLight.shadow.camera.left = -d; sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d; sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    // Tower Searchlight (lighthouse beacon at night)
    const towerLight = new THREE.SpotLight(0xffe8b0, 0, 90, Math.PI / 6.5, 0.4, 1.0);
    towerLight.position.set(0, 12.6, 0);
    const towerLightTarget = new THREE.Object3D();
    towerLightTarget.position.set(20, 0, 0);
    scene.add(towerLightTarget);
    towerLight.target = towerLightTarget;
    scene.add(towerLight);

    // Visible soft volumetric lighthouse cone beam
    function createSoftBeamTexture() {
      const c = document.createElement('canvas');
      c.width = 128; c.height = 128;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0.0, 'rgba(255, 232, 165, 0.55)');
      g.addColorStop(0.45, 'rgba(255, 232, 165, 0.18)');
      g.addColorStop(1.0, 'rgba(255, 232, 165, 0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    }
    const beaconBeamPivot = new THREE.Group();
    beaconBeamPivot.position.set(0, 12.5, 0);
    const beaconCone = new THREE.Mesh(
      new THREE.ConeGeometry(6.8, 42, 24, 1, true),
      new THREE.MeshBasicMaterial({
        map: createSoftBeamTexture(),
        color: 0xffe49c, transparent: true, opacity: 0.075,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      })
    );
    beaconCone.rotation.z = -Math.PI / 2.28;
    beaconCone.position.set(19, -5.2, 0);
    beaconBeamPivot.add(beaconCone);
    beaconBeamPivot.visible = false;
    scene.add(beaconBeamPivot);

    // Campfire lights
    const campfireLights = [];
    const fireEmbers = [];

    // Procedural Ground Texture (detailed moss/grass/dirt)
    function createGroundTexture() {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#33592b';
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 4500; i++) {
        const x = Math.random() * 512, y = Math.random() * 512;
        const r = 1 + Math.random() * 3.5;
        ctx.fillStyle = i % 5 === 0 ? 'rgba(72,56,36,0.38)' : i % 2 === 0 ? 'rgba(38,72,30,0.45)' : 'rgba(66,104,48,0.38)';
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(22, 22);
      return tex;
    }

    // Ground
    const groundGeo = new THREE.CircleGeometry(MAP_RADIUS + 55, 64);
    const groundMat = new THREE.MeshStandardMaterial({ map: createGroundTexture(), roughness: 0.98, metalness: 0.02 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Fallen logs & stumps for horror forest detail
    const detailLogMat = new THREE.MeshStandardMaterial({ color: 0x4a3220, roughness: 0.96 });
    [
      [11, -7, 0.4, 3.6], [13.2, -5.8, -0.9, 3.0], [-11, 8, 1.1, 4.2], [-14, -10, 0.2, 3.5]
    ].forEach(([x, z, rot, len]) => {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, len, 7), detailLogMat);
      log.rotation.z = Math.PI / 2; log.rotation.y = rot;
      log.position.set(x, 0.26, z); log.castShadow = true; log.receiveShadow = true;
      scene.add(log);
    });
    [[-6.5, 4.2], [9.5, 1.5], [-9.5, -2.8]].forEach(([x, z]) => {
      const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.56, 0.55, 7), detailLogMat);
      stump.position.set(x, 0.27, z); stump.castShadow = true; stump.receiveShadow = true;
      scene.add(stump);
    });

    // Night floating dust/firefly particles
    const moteCount = 160;
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 85;
      motePos[i * 3 + 1] = 0.6 + Math.random() * 5.5;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 85;
    }
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const motePoints = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: 0xbfe7ff, size: 0.22, transparent: true, opacity: 0.6 }));
    scene.add(motePoints);

    // Clearing dirt path around watchtower
    const clearMat = new THREE.MeshStandardMaterial({ color: 0x5c4d3a, roughness: 1.0 });
    const clearMesh = new THREE.Mesh(new THREE.CircleGeometry(14, 32), clearMat);
    clearMesh.rotation.x = -Math.PI / 2;
    clearMesh.position.y = 0.02;
    clearMesh.receiveShadow = true;
    scene.add(clearMesh);

    // Winding River
    const riverMat = new THREE.MeshStandardMaterial({ color: 0x2c6f91, roughness: 0.18, metalness: 0.35, transparent: true, opacity: 0.85 });
    for (let i = -18; i <= 18; i++) {
      const rx = 28 + Math.sin(i * 0.28) * 14;
      const rz = i * 6.2;
      const seg = new THREE.Mesh(new THREE.CircleGeometry(5.2, 16), riverMat);
      seg.rotation.x = -Math.PI / 2;
      seg.position.set(rx, 0.04, rz);
      scene.add(seg);
    }

    // Watchtower
    function buildWatchtower() {
      const g = new THREE.Group();
      const wood = new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.92 });
      const darkWood = new THREE.MeshStandardMaterial({ color: 0x3b2515, roughness: 0.95 });
      const roofMat = new THREE.MeshStandardMaterial({ color: 0x2d3336, roughness: 0.8 });

      // 4 legs
      [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9.5, 0.45), darkWood);
        leg.position.set(x, 4.75, z); leg.castShadow = true; leg.receiveShadow = true;
        g.add(leg);
      });
      // Cross braces
      for (let y = 2.5; y <= 6.5; y += 3.5) {
        for (let s = 0; s < 4; s++) {
          const brace = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 0.22), wood);
          brace.position.y = y;
          if (s === 0) brace.position.z = 2.2;
          if (s === 1) brace.position.z = -2.2;
          if (s === 2) { brace.position.x = 2.2; brace.rotation.y = Math.PI / 2; }
          if (s === 3) { brace.position.x = -2.2; brace.rotation.y = Math.PI / 2; }
          g.add(brace);
        }
      }
      // Deck
      const deck = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.45, 6.2), wood);
      deck.position.y = 9.5; deck.castShadow = true; deck.receiveShadow = true;
      g.add(deck);
      // Railings
      [[-2.9, 0, 0.2, 6], [2.9, 0, 0.2, 6], [0, -2.9, 6, 0.2], [0, 2.9, 6, 0.2]].forEach(([x, z, w, l]) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 1.15, l), wood);
        rail.position.set(x, 10.3, z); rail.castShadow = true;
        g.add(rail);
      });
      // Corner roof posts
      [[-2.8, -2.8], [2.8, -2.8], [-2.8, 2.8], [2.8, 2.8]].forEach(([x, z]) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.2, 0.28), darkWood);
        post.position.set(x, 11.3, z);
        g.add(post);
      });
      // Roof
      const roof = new THREE.Mesh(new THREE.ConeGeometry(5.1, 2.4, 4), roofMat);
      roof.position.y = 14.0; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
      g.add(roof);
      // Searchlight housing
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 0.65, 10), new THREE.MeshStandardMaterial({ color: 0xffe082, emissive: 0xffc107, emissiveIntensity: 0.7 }));
      lamp.position.set(0, 12.6, 0);
      g.add(lamp);
      // Ladder
      const ladder = new THREE.Mesh(new THREE.BoxGeometry(0.9, 9.6, 0.16), darkWood);
      ladder.position.set(0, 4.8, 2.55);
      g.add(ladder);

      scene.add(g);
    }
    buildWatchtower();

    // Campfires around watchtower
    function addCampfire(x, z) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x616161, roughness: 0.9 });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), stoneMat);
        st.position.set(Math.cos(a) * 0.75, 0.12, Math.sin(a) * 0.75);
        g.add(st);
      }
      const logMat = new THREE.MeshStandardMaterial({ color: 0x3e2723, roughness: 1 });
      for (let i = 0; i < 3; i++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.3, 6), logMat);
        log.position.y = 0.22; log.rotation.z = Math.PI / 2.2; log.rotation.y = (i * Math.PI) / 3;
        g.add(log);
      }
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.42, 1.1, 7),
        new THREE.MeshBasicMaterial({ color: 0xff8f00 })
      );
      flame.position.y = 0.65;
      g.add(flame);
      const inner = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.68, 6),
        new THREE.MeshBasicMaterial({ color: 0xfff176 })
      );
      inner.position.y = 0.5;
      g.add(inner);

      const light = new THREE.PointLight(0xff8c2b, 2.2, 22, 1.6);
      light.position.set(0, 1.2, 0);
      g.add(light);
      scene.add(g);
      campfireLights.push({ light, flame, base: 2.4 });
    }
    addCampfire(7.2, 6.2);
    addCampfire(-7.5, -5.8);

    // Trees (4x dense!) & Environmental Details
    const colliders = [{ x: 0, z: 0, r: 3.1 }];
    function buildForest() {
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3321, roughness: 0.96 });
      const pineMats = [
        new THREE.MeshStandardMaterial({ color: 0x1e4a27, roughness: 0.88 }),
        new THREE.MeshStandardMaterial({ color: 0x26592f, roughness: 0.88 }),
        new THREE.MeshStandardMaterial({ color: 0x183d20, roughness: 0.9 })
      ];
      const rockMat = new THREE.MeshStandardMaterial({ color: 0x6b706d, roughness: 0.92 });
      const bushMat = new THREE.MeshStandardMaterial({ color: 0x2d5e2e, roughness: 0.95 });

      const treeCount = 460; // 4x dense forest!
      for (let i = 0; i < treeCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 16 + Math.pow(Math.random(), 0.72) * (MAP_RADIUS - 14);
        const x = Math.cos(angle) * dist;
        const z = Math.sin(angle) * dist;
        // Skip river center
        const riverX = 28 + Math.sin((z / 6.2) * 0.28) * 14;
        if (Math.abs(x - riverX) < 6.2) continue;

        const scale = 0.75 + Math.random() * 1.15;
        const t = new THREE.Group();
        t.position.set(x, 0, z);

        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * scale, 0.36 * scale, 2.8 * scale, 6), trunkMat);
        trunk.position.y = 1.4 * scale;
        trunk.castShadow = i < 120;
        t.add(trunk);

        const mat = pineMats[i % pineMats.length];
        for (let tier = 0; tier < 3; tier++) {
          const cone = new THREE.Mesh(
            new THREE.ConeGeometry((2.1 - tier * 0.45) * scale, (3.2 - tier * 0.4) * scale, 7),
            mat
          );
          cone.position.y = (3.3 + tier * 1.75) * scale;
          cone.castShadow = i < 90;
          t.add(cone);
        }
        scene.add(t);
        if (i < 220) colliders.push({ x, z, r: 0.65 * scale });
      }

      // Rocks & boulders
      for (let i = 0; i < 65; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = 14 + Math.random() * (MAP_RADIUS - 16);
        const s = 0.5 + Math.random() * 1.4;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockMat);
        rock.position.set(Math.cos(a) * r, s * 0.45, Math.sin(a) * r);
        rock.rotation.set(Math.random(), Math.random(), Math.random());
        rock.scale.y = 0.65;
        rock.castShadow = true; rock.receiveShadow = true;
        scene.add(rock);
      }

      // Bushes & mushrooms
      const mushMat = new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.6 });
      for (let i = 0; i < 95; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = 11 + Math.random() * (MAP_RADIUS - 14);
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65 + Math.random() * 0.45, 0), bushMat);
        bush.position.set(x, 0.35, z); bush.scale.y = 0.6;
        scene.add(bush);
        if (i % 4 === 0) {
          const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 4), mushMat);
          cap.position.set(x + 0.8, 0.14, z + 0.4);
          scene.add(cap);
        }
      }

      // Distant mountain ring (no invisible barriers!)
      const mntMat = new THREE.MeshStandardMaterial({ color: 0x3b484d, roughness: 0.96 });
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const h = 22 + Math.random() * 28;
        const m = new THREE.Mesh(new THREE.ConeGeometry(24 + Math.random() * 14, h, 6), mntMat);
        m.position.set(Math.cos(a) * (MAP_RADIUS + 34), h / 2 - 2, Math.sin(a) * (MAP_RADIUS + 34));
        scene.add(m);
      }
    }
    buildForest();

    // Rain Particle System
    const rainCount = 900;
    const rainGeo = new THREE.BufferGeometry();
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (Math.random() - 0.5) * 90;
      rainPos[i * 3 + 1] = Math.random() * 35;
      rainPos[i * 3 + 2] = (Math.random() - 0.5) * 90;
    }
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    const rainMat = new THREE.PointsMaterial({ color: 0xaad8ff, size: 0.18, transparent: true, opacity: 0.65 });
    const rainPoints = new THREE.Points(rainGeo, rainMat);
    rainPoints.visible = false;
    scene.add(rainPoints);

    // ===================== DETAILED CHARACTER MODELS =====================
    function createHumanoidMesh(skin) {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: skin.body, roughness: 0.7 });
      const torsoMat = new THREE.MeshStandardMaterial({ color: skin.torso, roughness: 0.8 });
      const pantsMat = new THREE.MeshStandardMaterial({ color: skin.pants, roughness: 0.85 });

      // Legs & boots
      const bootMat = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.85 });
      const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.9, 0.28), pantsMat);
      leftLeg.position.set(-0.17, 0.45, 0); leftLeg.castShadow = true;
      const rightLeg = leftLeg.clone(); rightLeg.position.x = 0.17;
      const leftBoot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.36), bootMat);
      leftBoot.position.set(-0.17, 0.11, -0.04);
      const rightBoot = leftBoot.clone(); rightBoot.position.x = 0.17;
      g.add(leftLeg, rightLeg, leftBoot, rightBoot);

      // Torso & shoulder pads
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.82, 0.36), torsoMat);
      torso.position.y = 1.3; torso.castShadow = true;
      g.add(torso);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.12, 0.4), bootMat);
      belt.position.y = 0.94;
      g.add(belt);
      if (skin.vest) {
        [-0.4, 0.4].forEach(sx => {
          const pad = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.4), new THREE.MeshStandardMaterial({ color: 0x1f2428, roughness: 0.7 }));
          pad.position.set(sx, 1.66, 0);
          g.add(pad);
        });
      }

      // Tactical Vest
      if (skin.vest) {
        const vest = new THREE.Mesh(new THREE.BoxGeometry(0.73, 0.62, 0.42), new THREE.MeshStandardMaterial({ color: 0x1a1e20, roughness: 0.75 }));
        vest.position.y = 1.32;
        g.add(vest);
      }
      // Backpack
      if (skin.backpack) {
        const pack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.24), new THREE.MeshStandardMaterial({ color: 0x2d3326, roughness: 0.9 }));
        pack.position.set(0, 1.32, 0.28);
        g.add(pack);
        const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 5), new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.7 }));
        antenna.position.set(0.16, 1.82, 0.34);
        g.add(antenna);
      }

      // Kneepads
      if (skin.vest) {
        [-0.17, 0.17].forEach(kx => {
          const pad = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.08), new THREE.MeshStandardMaterial({ color: 0x1f2428, roughness: 0.7 }));
          pad.position.set(kx, 0.52, -0.15);
          g.add(pad);
        });
      }

      // Head & headlamp
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), bodyMat);
      head.position.y = 1.96; head.castShadow = true;
      g.add(head);
      const headlamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0xfff59d }));
      headlamp.position.set(0, 2.08, -0.24);
      g.add(headlamp);

      // Hat / Helmet
      if (skin.hat === 'beanie') {
        const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshStandardMaterial({ color: skin.hatColor }));
        beanie.position.y = 2.12; beanie.scale.y = 0.75;
        g.add(beanie);
      } else if (skin.hat === 'cap') {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.15, 10), new THREE.MeshStandardMaterial({ color: skin.hatColor }));
        cap.position.y = 2.16;
        const brim = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.26), new THREE.MeshStandardMaterial({ color: skin.hatColor }));
        brim.position.set(0, 2.12, -0.22);
        g.add(cap, brim);
      } else if (skin.hat === 'helmet') {
        const helm = new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.65), new THREE.MeshStandardMaterial({ color: skin.hatColor, roughness: 0.55 }));
        helm.position.y = 2.04;
        g.add(helm);
        if (skin.visor) {
          const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.08), new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.2 }));
          visor.position.set(0, 1.98, -0.22);
          g.add(visor);
        }
      }

      // Arms
      const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.72, 0.22), torsoMat);
      leftArm.position.set(-0.46, 1.32, -0.1); leftArm.rotation.x = 0.35;
      const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.72, 0.22), torsoMat);
      rightArm.position.set(0.46, 1.32, -0.2); rightArm.rotation.x = 0.9;
      g.add(leftArm, rightArm);

      // Gun
      const gun = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.95), new THREE.MeshStandardMaterial({ color: 0x2c2f33, metalness: 0.5, roughness: 0.4 }));
      body.position.z = -0.35;
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.65, 8), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.75 }));
      barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.04, -0.95);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.28, 8), new THREE.MeshStandardMaterial({ color: 0x15181a, metalness: 0.65, roughness: 0.3 }));
      scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.13, -0.38);
      const tacLight = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8), new THREE.MeshBasicMaterial({ color: 0xfff59d }));
      tacLight.rotation.x = Math.PI / 2; tacLight.position.set(0.07, 0.0, -0.78);
      gun.add(body, barrel, scope, tacLight);
      gun.position.set(0.38, 1.35, -0.25);
      g.add(gun);

      // Muzzle Flash Mesh & Light
      const flashMesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.68, 7),
        new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.95 })
      );
      flashMesh.rotation.x = -Math.PI / 2;
      flashMesh.position.set(0, 0.04, -1.5);
      flashMesh.visible = false;
      gun.add(flashMesh);

      const flashLight = new THREE.PointLight(0xffb74d, 0, 24, 1.4);
      flashLight.position.set(0, 0.1, -1.5);
      gun.add(flashLight);

      g.userData = { leftLeg, rightLeg, gun, gunBody: body, flashMesh, flashLight };
      return g;
    }

    function createDeerMesh() {
      const g = new THREE.Group();
      const fur = new THREE.MeshStandardMaterial({ color: 0x9c6e44, roughness: 0.88 });
      const belly = new THREE.MeshStandardMaterial({ color: 0xd8c3a5, roughness: 0.9 });
      const antlerMat = new THREE.MeshStandardMaterial({ color: 0xe6d7c3, roughness: 0.75 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.62, 1.5), fur);
      body.position.y = 1.1; body.castShadow = true; g.add(body);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.25, 0.18), belly);
      tail.position.set(0, 1.2, 0.78); g.add(tail);

      const legs = [];
      [[-0.25, -0.52], [0.25, -0.52], [-0.25, 0.52], [0.25, 0.52]].forEach(([x, z]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 0.14), fur);
        leg.position.set(x, 0.42, z); leg.castShadow = true;
        g.add(leg); legs.push(leg);
      });

      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 0.34), fur);
      neck.position.set(0, 1.58, -0.68); neck.rotation.x = 0.28; g.add(neck);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.55), fur);
      head.position.set(0, 1.92, -0.92); g.add(head);

      // Antlers
      [-0.14, 0.14].forEach(side => {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.55, 5), antlerMat);
        ant.position.set(side, 2.25, -0.82); ant.rotation.z = side < 0 ? 0.35 : -0.35;
        g.add(ant);
      });

      g.userData = { legs };
      return g;
    }

    function createEnemyMesh(type) {
      const g = new THREE.Group();
      const eyesMat = new THREE.MeshBasicMaterial({ color: type === 'wraith' ? 0x80deea : 0xff3d00 });
      const legs = [];

      if (type === 'wolf') {
        const fur = new THREE.MeshStandardMaterial({ color: 0x3b4045, roughness: 0.92 });
        const darkFur = new THREE.MeshStandardMaterial({ color: 0x24282c, roughness: 0.95 });
        const bellyFur = new THREE.MeshStandardMaterial({ color: 0x5c6369, roughness: 0.9 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.48, 1.25), fur);
        body.position.y = 0.72; body.castShadow = true; g.add(body);
        // Chest ruff / mane
        const chest = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 0.48), bellyFur);
        chest.position.set(0, 0.76, -0.45); g.add(chest);
        // Head + pointed snout + nose + fangs
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.46), fur);
        head.position.set(0, 1.0, -0.82); head.castShadow = true; g.add(head);
        const snout = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.38), darkFur);
        snout.position.set(0, 0.92, -1.16); g.add(snout);
        const nose = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: 0x0a0a0a }));
        nose.position.set(0, 0.96, -1.36); g.add(nose);
        // Pointed ears
        [-0.14, 0.14].forEach(x => {
          const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 4), darkFur);
          ear.position.set(x, 1.28, -0.78); ear.rotation.x = -0.15; g.add(ear);
        });
        // Fierce eyes
        [-0.11, 0.11].forEach(x => {
          const e = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.05), eyesMat);
          e.position.set(x, 1.04, -1.06); e.rotation.z = x < 0 ? -0.25 : 0.25; g.add(e);
        });
        // Bushy tail
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.65, 6), darkFur);
        tail.position.set(0, 0.78, 0.85); tail.rotation.x = -1.15; g.add(tail);
        // Legs + paws
        [[-0.2, -0.46], [0.2, -0.46], [-0.2, 0.46], [0.2, 0.46]].forEach(([x, z]) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.56, 0.14), darkFur);
          leg.position.set(x, 0.28, z); g.add(leg); legs.push(leg);
        });
      } else if (type === 'bear') {
        const fur = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.96 });
        const darkFur = new THREE.MeshStandardMaterial({ color: 0x24150c, roughness: 0.98 });
        const snoutMat = new THREE.MeshStandardMaterial({ color: 0x6b4730, roughness: 0.9 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.96, 1.85), fur);
        body.position.y = 1.0; body.castShadow = true; g.add(body);
        // Shoulder hump
        const hump = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.45, 0.85), darkFur);
        hump.position.set(0, 1.5, -0.45); g.add(hump);
        // Head + snout + round ears
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.62, 0.7), fur);
        head.position.set(0, 1.28, -1.15); head.castShadow = true; g.add(head);
        const snout = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.38), snoutMat);
        snout.position.set(0, 1.14, -1.6); g.add(snout);
        const nose = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.08), new THREE.MeshBasicMaterial({ color: 0x0a0a0a }));
        nose.position.set(0, 1.2, -1.8); g.add(nose);
        [-0.26, 0.26].forEach(x => {
          const ear = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), darkFur);
          ear.position.set(x, 1.62, -1.05); g.add(ear);
        });
        [-0.18, 0.18].forEach(x => {
          const e = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.06), eyesMat);
          e.position.set(x, 1.36, -1.51); g.add(e);
        });
        [[-0.42, -0.6], [0.42, -0.6], [-0.42, 0.6], [0.42, 0.6]].forEach(([x, z]) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.74, 0.3), darkFur);
          leg.position.set(x, 0.37, z); g.add(leg); legs.push(leg);
        });
      } else if (type === 'crawler') {
        const skin = new THREE.MeshStandardMaterial({ color: 0x2a1c2d, roughness: 0.85 });
        const bone = new THREE.MeshStandardMaterial({ color: 0x4b3b4e, roughness: 0.8 });
        const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.1, 0.42), skin);
        torso.position.y = 1.12; torso.rotation.x = 0.42; torso.castShadow = true; g.add(torso);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), skin);
        head.position.set(0, 1.72, -0.28); g.add(head);
        [-0.1, 0.1].forEach(x => {
          const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), eyesMat);
          e.position.set(x, 1.76, -0.52); g.add(e);
        });
        // Long clawed arms
        [-0.42, 0.42].forEach(x => {
          const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.14), bone);
          arm.position.set(x, 1.18, -0.35); arm.rotation.x = 1.0; g.add(arm);
        });
        [-0.2, 0.2].forEach(x => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.78, 0.18), skin);
          leg.position.set(x, 0.39, 0.1); g.add(leg); legs.push(leg);
        });
      } else if (type === 'wraith') {
        const skin = new THREE.MeshStandardMaterial({ color: 0x15191d, roughness: 0.75 });
        const skullMat = new THREE.MeshStandardMaterial({ color: 0xd9d2c5, roughness: 0.8 });
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.62, 2.55, 8), skin);
        body.position.y = 1.48; body.castShadow = true; g.add(body);
        const skull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.58), skullMat);
        skull.position.set(0, 2.86, -0.1); g.add(skull);
        const snout = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.36), skullMat);
        snout.position.set(0, 2.74, -0.45); g.add(snout);
        // Branching antlers
        [-0.28, 0.28].forEach(side => {
          const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 1.05, 6), new THREE.MeshStandardMaterial({ color: 0x3b352c }));
          horn.position.set(side, 3.38, -0.05); horn.rotation.z = side < 0 ? 0.55 : -0.55; g.add(horn);
          const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.035, 0.45, 5), new THREE.MeshStandardMaterial({ color: 0x3b352c }));
          tine.position.set(side * 1.6, 3.55, -0.12); tine.rotation.z = side < 0 ? 0.2 : -0.2; g.add(tine);
        });
        [-0.12, 0.12].forEach(x => {
          const e = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.06), eyesMat);
          e.position.set(x, 2.9, -0.39); g.add(e);
        });
      } else {
        // bandit / poacher
        const m = createHumanoidMesh({ body: 0xc29368, torso: 0x4a1d1f, pants: 0x1f1f1f, hat: 'beanie', hatColor: 0x111111, vest: true });
        m.userData.gun.visible = true;
        return m;
      }
      g.userData = { legs };
      return g;
    }

    // ===================== GAME STATE =====================
    const state = {
      running: false,
      shopOpen: false,
      phase: 'morning', // 'morning' | 'dusk' | 'night' | 'dawn'
      night: 1,
      killsThisNight: 0,
      quota: 10,
      coins: 120,
      hp: 100,
      maxHp: 100,
      camMode: 0, // 0 overhead, 1 third, 2 first
      rain: false,
      ownedWeapons: ['rifle'],
      currentWeaponIdx: 0,
      ammo: 10,
      reloading: false,
      reloadTimer: 0,
      fireCooldown: 0,
      skinId: 'civ1',
      yaw: 0,
      pitch: 0.05,
      recoil: 0,
      dawnTimer: 0,
      duskTimer: 0,
      heartbeatTimer: 0,
      spawnTimer: 0,
      time: 0
    };

    // Player & Flashlight
    let playerMesh = createHumanoidMesh(SKINS[0]);
    playerMesh.position.set(0, 0, 10);
    scene.add(playerMesh);

    const playerFlashlight = new THREE.SpotLight(0xfff8dc, 0, 72, Math.PI / 5.2, 0.42, 0.85);
    const flashlightTarget = new THREE.Object3D();
    scene.add(flashlightTarget);
    playerFlashlight.target = flashlightTarget;
    scene.add(playerFlashlight);

    // 3D Ground Aim Laser & Reticle (matches user screenshot!)
    const aimGroup = new THREE.Group();
    const aimRingOuter = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.72, 28),
      new THREE.MeshBasicMaterial({ color: 0xffd54f, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    aimRingOuter.rotation.x = -Math.PI / 2;
    const aimRingInner = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.39, 24),
      new THREE.MeshBasicMaterial({ color: 0xffecb3, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
    );
    aimRingInner.rotation.x = -Math.PI / 2;
    const aimDot = new THREE.Mesh(
      new THREE.CircleGeometry(0.11, 14),
      new THREE.MeshBasicMaterial({ color: 0xffca28, side: THREE.DoubleSide })
    );
    aimDot.rotation.x = -Math.PI / 2;
    aimGroup.add(aimRingOuter, aimRingInner, aimDot);
    aimGroup.position.y = 0.08;
    scene.add(aimGroup);

    const aimLineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, -10)]);
    const aimLine = new THREE.Line(
      aimLineGeo,
      new THREE.LineBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.65 })
    );
    scene.add(aimLine);

    // 1st person viewmodel
    const fpGunGroup = new THREE.Group();
    const fpGunBody = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.85), new THREE.MeshStandardMaterial({ color: 0x3b3530, metalness: 0.45, roughness: 0.45 }));
    const fpBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 8), new THREE.MeshStandardMaterial({ color: 0x151515, metalness: 0.8 }));
    fpBarrel.rotation.x = Math.PI / 2; fpBarrel.position.set(0, 0.04, -0.55);
    const fpFlash = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.55, 7), new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.95 }));
    fpFlash.rotation.x = -Math.PI / 2; fpFlash.position.set(0, 0.04, -1.05); fpFlash.visible = false;
    fpGunGroup.add(fpGunBody, fpBarrel, fpFlash);
    fpGunGroup.position.set(0.28, -0.24, -0.52);
    camera.add(fpGunGroup);
    scene.add(camera);
    fpGunGroup.visible = false;

    const allies = [];
    const enemies = [];
    const deers = [];
    const tracers = [];

    // ===================== HELPERS =====================
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg; t.style.opacity = '1';
      clearTimeout(t._timer);
      t._timer = setTimeout(() => { t.style.opacity = '0'; }, 2400);
    }
    function spawnFloatText(worldPos, text, color) {
      const v = worldPos.clone().project(camera);
      if (v.z > 1) return;
      const x = (v.x * 0.5 + 0.5) * window.innerWidth;
      const y = (-v.y * 0.5 + 0.5) * window.innerHeight;
      const el = document.createElement('div');
      el.className = 'float-text';
      el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.color = color;
      el.textContent = text;
      document.getElementById('hitMarkers').appendChild(el);
      setTimeout(() => el.remove(), 900);
    }

    function currentWeapon() {
      return WEAPONS.find(w => w.id === state.ownedWeapons[state.currentWeaponIdx]) || WEAPONS[0];
    }

    function applySkin(skinId) {
      state.skinId = skinId;
      const skin = SKINS.find(s => s.id === skinId) || SKINS[0];
      const pos = playerMesh.position.clone();
      const rot = playerMesh.rotation.y;
      scene.remove(playerMesh);
      playerMesh = createHumanoidMesh(skin);
      playerMesh.position.copy(pos);
      playerMesh.rotation.y = rot;
      scene.add(playerMesh);
      playerMesh.visible = CAM_MODES[state.camMode] !== 'first';
      updateWeaponAppearance();
    }

    function updateWeaponAppearance() {
      const w = currentWeapon();
      if (playerMesh.userData.gunBody) playerMesh.userData.gunBody.material.color.setHex(w.color);
      fpGunBody.material.color.setHex(w.color);
    }

    // ===================== ALLIES (WATCHTOWER PATROL, 2x NERFED) =====================
    function spawnAlly() {
      const skin = SKINS[Math.random() < 0.5 ? 2 : 4];
      const mesh = createHumanoidMesh(skin);
      const angle = Math.random() * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 9.5, 0, Math.sin(angle) * 9.5);

      // Floating HP bar above ally
      const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.12), new THREE.MeshBasicMaterial({ color: 0x111111, side: THREE.DoubleSide }));
      hpBg.position.set(0, 2.65, 0);
      const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.08), new THREE.MeshBasicMaterial({ color: 0x66bb6a, side: THREE.DoubleSide }));
      hpFill.position.set(0, 2.65, 0.01);
      mesh.add(hpBg, hpFill);
      scene.add(mesh);

      const light = new THREE.SpotLight(0xfff1c1, 0, 34, Math.PI / 6, 0.5, 1.4);
      const target = new THREE.Object3D();
      scene.add(target);
      light.target = target;
      scene.add(light);

      allies.push({
        mesh, light, target, hpBg, hpFill,
        hp: 65, maxHp: 65,
        angle, radius: 7.5 + Math.random() * 4.5,
        speed: 0.35 + Math.random() * 0.2,
        fireCd: 0.8 + Math.random() * 0.5,
        flashTimer: 0
      });
    }

    // ===================== DEER (MORNING, FLEEING) =====================
    function spawnDeer(count = 6) {
      for (let i = 0; i < count; i++) {
        const mesh = createDeerMesh();
        const a = Math.random() * Math.PI * 2;
        const r = 24 + Math.random() * 48;
        mesh.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        scene.add(mesh);
        deers.push({
          mesh, hp: 55, maxHp: 55,
          fleeTimer: 0,
          wanderAngle: Math.random() * Math.PI * 2,
          wanderTimer: 2 + Math.random() * 3,
          anim: Math.random() * 6
        });
      }
    }
    function clearDeer() {
      deers.forEach(d => scene.remove(d.mesh));
      deers.length = 0;
    }

    // ===================== ENEMIES =====================
    function spawnEnemy() {
      const types = state.night === 1
        ? ['wolf', 'wolf', 'bandit', 'crawler']
        : state.night === 2
          ? ['wolf', 'bandit', 'crawler', 'bear']
          : ['wolf', 'bandit', 'crawler', 'bear', 'wraith'];
      const type = types[Math.floor(Math.random() * types.length)];
      const stats = {
        wolf: { hp: 50, speed: 6.2, dmg: 9, coins: 15 },
        bandit: { hp: 70, speed: 4.1, dmg: 12, coins: 22 },
        crawler: { hp: 85, speed: 5.0, dmg: 15, coins: 26 },
        bear: { hp: 165, speed: 3.4, dmg: 22, coins: 40 },
        wraith: { hp: 130, speed: 5.4, dmg: 20, coins: 48 }
      }[type];

      const mesh = createEnemyMesh(type);
      const a = Math.random() * Math.PI * 2;
      const dist = 48 + Math.random() * 32;
      mesh.position.set(playerMesh.position.x + Math.cos(a) * dist, 0, playerMesh.position.z + Math.sin(a) * dist);
      // Keep inside map
      const d = Math.hypot(mesh.position.x, mesh.position.z);
      if (d > MAP_RADIUS - 4) {
        mesh.position.x *= (MAP_RADIUS - 4) / d;
        mesh.position.z *= (MAP_RADIUS - 4) / d;
      }
      scene.add(mesh);

      enemies.push({
        type, mesh,
        hp: stats.hp + (state.night - 1) * 10,
        speed: stats.speed,
        dmg: stats.dmg,
        coins: stats.coins,
        atkCd: 0.6,
        anim: Math.random() * 10
      });
    }

    // ===================== SHOOTING & TRACERS =====================
    let muzzleFlashTimer = 0;
    function addTracer(start, end, color = 0xffe082) {
      const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95 });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      tracers.push({ line, life: 0.08 });
    }

    function shoot() {
      if (!state.running || state.shopOpen || state.reloading || state.fireCooldown > 0) return;
      const w = currentWeapon();
      if (state.ammo <= 0) { startReload(); return; }

      state.ammo--;
      state.fireCooldown = w.fireRate;
      state.recoil = Math.min(state.recoil + (w.recoil || 0.045), 0.22);
      muzzleFlashTimer = w.silent ? 0.01 : 0.075;
      if (!w.silent) playGunshot(w.id);

      // Muzzle flash light stronger at night!
      const isNight = state.phase === 'night';
      if (!w.silent) {
        playerMesh.userData.flashMesh.visible = true;
        playerMesh.userData.flashLight.intensity = isNight ? (w.id === 'barrett' || w.id === 'doublebarrel' ? 28 : 19) : 5;
        fpFlash.visible = true;
      }

      // Compute raycast: in Overhead mode use mouse position directly; otherwise center crosshair
      const raycaster = new THREE.Raycaster();
      const targets = [
        ...enemies.map(e => e.mesh),
        ...deers.map(d => d.mesh),
        ground
      ];

      const muzzleStart = new THREE.Vector3();
      if (CAM_MODES[state.camMode] === 'first') {
        fpFlash.getWorldPosition(muzzleStart);
      } else {
        playerMesh.userData.flashMesh.getWorldPosition(muzzleStart);
      }

      let hitAnything = false;
      for (let p = 0; p < w.pellets; p++) {
        const sx = (Math.random() - 0.5) * w.spread * 2;
        const sy = (Math.random() - 0.5) * w.spread * 2;
        if (CAM_MODES[state.camMode] === 'overhead') {
          const dir = aimWorldPoint.clone().sub(muzzleStart);
          dir.y = 0;
          if (dir.lengthSq() < 0.001) dir.set(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
          dir.normalize();
          const spreadAngle = (Math.random() - 0.5) * w.spread * 2;
          dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), spreadAngle);
          raycaster.set(new THREE.Vector3(muzzleStart.x, 1.15, muzzleStart.z), dir);
        } else {
          raycaster.setFromCamera(new THREE.Vector2(sx, sy), camera);
        }

        const hits = raycaster.intersectObjects(targets, true);
        let endPt = raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(w.range));

        if (hits.length > 0 && hits[0].distance <= w.range) {
          endPt = hits[0].point.clone();
          const obj = hits[0].object;

          // Find enemy
          const enemy = enemies.find(e => {
            let cur = obj;
            while (cur) { if (cur === e.mesh) return true; cur = cur.parent; }
            return false;
          });
          if (enemy) {
            enemy.hp -= w.dmg;
            hitAnything = true;
            spawnFloatText(endPt, `-${w.dmg}`, '#ff8a80');
            if (enemy.hp <= 0) killEnemy(enemy);
          } else {
            // Find deer
            const deer = deers.find(d => {
              let cur = obj;
              while (cur) { if (cur === d.mesh) return true; cur = cur.parent; }
              return false;
            });
            if (deer) {
              deer.hp -= w.dmg;
              deer.fleeTimer = 8.0; // Deer immediately bolts when shot!
              hitAnything = true;
              spawnFloatText(endPt, `-${w.dmg}`, '#ffe082');
              if (deer.hp <= 0) {
                state.coins += 18;
                playCoin();
                spawnFloatText(deer.mesh.position.clone().add(new THREE.Vector3(0, 2, 0)), '+18 🪙', '#ffd54f');
                scene.remove(deer.mesh);
                deers.splice(deers.indexOf(deer), 1);
              }
            }
          }
        }
        addTracer(muzzleStart, endPt, isNight ? 0xffd54f : 0xfff8e1);
      }

      if (hitAnything) {
        const ch = document.getElementById('crosshair');
        ch.classList.add('hit');
        setTimeout(() => ch.classList.remove('hit'), 90);
      }
      if (state.ammo === 0) startReload();
      updateHUD();
    }

    function killEnemy(enemy) {
      const idx = enemies.indexOf(enemy);
      if (idx === -1) return;
      state.coins += enemy.coins;
      state.killsThisNight++;
      playCoin();
      spawnFloatText(enemy.mesh.position.clone().add(new THREE.Vector3(0, 2.2, 0)), `+${enemy.coins} 🪙`, '#ffd54f');
      scene.remove(enemy.mesh);
      enemies.splice(idx, 1);

      if (state.phase === 'night' && state.killsThisNight >= state.quota) {
        triggerDawn();
      }
      updateHUD();
    }

    function startReload() {
      const w = currentWeapon();
      if (state.reloading || state.ammo === w.mag) return;
      state.reloading = true;
      state.reloadTimer = w.reload;
      showToast('Reloading...');
    }

    // ===================== DAY / NIGHT / DAWN / DUSK TRANSITIONS =====================
    function startNight() {
      if (state.phase !== 'morning') return;
      closeShop();
      clearDeer();
      state.phase = 'dusk';
      state.duskTimer = 2.8;
      document.getElementById('duskOverlay').style.opacity = '1';
      showToast(`Night ${state.night} is falling...`);
      updateHUD();
    }

    function finishDusk() {
      state.phase = 'night';
      state.killsThisNight = 0;
      state.quota = 10 + (state.night - 1) * 5; // Exact +5 quota per night!
      state.spawnTimer = 0.6;
      document.getElementById('duskOverlay').style.opacity = '0';
      showToast(`Night ${state.night} begins! Eliminate ${state.quota} monsters.`);
      updateHUD();
    }

    function triggerDawn() {
      state.phase = 'dawn';
      state.dawnTimer = 3.2;
      enemies.forEach(e => scene.remove(e.mesh));
      enemies.length = 0;
      const ov = document.getElementById('dawnOverlay');
      ov.style.opacity = '1';
      showToast(`Dawn breaks! Night ${state.night} survived.`);
      updateHUD();
    }

    function finishDawn() {
      state.phase = 'morning';
      state.night++;
      state.killsThisNight = 0;
      state.quota = 10 + (state.night - 1) * 5;
      document.getElementById('dawnOverlay').style.opacity = '0';
      spawnDeer(7);
      saveGame(true);
      showToast(`Bright Morning — Day ${state.night}. Shop is now open!`);
      updateHUD();
    }

    // ===================== SHOP & SKINS =====================
    function openShop() {
      if (!state.running) return;
      if (state.phase !== 'morning') {
        showToast('Shop is ONLY open during the morning!');
        return;
      }
      state.shopOpen = true;
      if (document.pointerLockElement) document.exitPointerLock();
      document.getElementById('shopOverlay').style.display = 'flex';
      renderShop();
    }
    function closeShop() {
      state.shopOpen = false;
      document.getElementById('shopOverlay').style.display = 'none';
    }
    function renderShop() {
      document.getElementById('shopCoins').textContent = state.coins;
      const wBox = document.getElementById('shopWeapons');
      wBox.innerHTML = '';
      WEAPONS.forEach((w, idx) => {
        const owned = state.ownedWeapons.includes(w.id);
        const div = document.createElement('div');
        div.className = 'shop-item';
        div.innerHTML = `
          <div>
            <h4>${w.name}</h4>
            <p>DMG ${w.dmg}${w.pellets > 1 ? '×' + w.pellets : ''} • Mag ${w.mag}</p>
          </div>
          <div class="price">${owned ? 'OWNED' : '🪙 ' + w.price}</div>
          <button class="btn ${owned ? 'btn-primary' : 'btn-gold'}" ${!owned && state.coins < w.price ? 'disabled' : ''}>
            ${owned ? (currentWeapon().id === w.id ? 'EQUIPPED' : 'EQUIP') : 'BUY'}
          </button>
        `;
        div.querySelector('button').onclick = () => {
          if (owned) {
            state.currentWeaponIdx = state.ownedWeapons.indexOf(w.id);
            state.ammo = w.mag;
            updateWeaponAppearance();
          } else if (state.coins >= w.price) {
            state.coins -= w.price;
            state.ownedWeapons.push(w.id);
            state.currentWeaponIdx = state.ownedWeapons.length - 1;
            state.ammo = w.mag;
            updateWeaponAppearance();
            playCoin();
          }
          renderShop(); updateHUD();
        };
        wBox.appendChild(div);
      });

      const aBox = document.getElementById('shopAllies');
      aBox.innerHTML = `
        <div class="shop-item">
          <div><h4>Watchtower Guard</h4><p>Patrols tower with flashlight (2x nerfed).</p></div>
          <div class="price">🪙 85</div>
          <button class="btn btn-gold" ${state.coins < 85 ? 'disabled' : ''} id="buyAllyBtn">HIRE</button>
        </div>
        <div class="shop-item">
          <div><h4>Medkit</h4><p>Restore full health instantly.</p></div>
          <div class="price">🪙 40</div>
          <button class="btn btn-primary" ${state.coins < 40 || state.hp >= state.maxHp ? 'disabled' : ''} id="buyMedBtn">USE</button>
        </div>
      `;
      document.getElementById('buyAllyBtn').onclick = () => {
        if (state.coins < 85) return;
        state.coins -= 85; spawnAlly(); playCoin(); renderShop(); updateHUD();
      };
      document.getElementById('buyMedBtn').onclick = () => {
        if (state.coins < 40) return;
        state.coins -= 40; state.hp = state.maxHp; renderShop(); updateHUD();
      };

      const sBox = document.getElementById('shopSkins');
      sBox.innerHTML = '';
      SKINS.forEach(s => {
        const b = document.createElement('button');
        b.className = 'skin-btn' + (state.skinId === s.id ? ' active' : '');
        b.textContent = s.name;
        b.onclick = () => { applySkin(s.id); renderShop(); };
        sBox.appendChild(b);
      });
    }

    // ===================== CAMERA & WEATHER =====================
    function cycleCamera() {
      state.camMode = 0;
      playerMesh.visible = false;
      fpGunGroup.visible = true;
      document.getElementById('camModeText').textContent = '1st Person';
    }
    function toggleRain() {
      state.rain = !state.rain;
      rainPoints.visible = state.rain;
      document.getElementById('weatherText').textContent = state.rain ? 'Rain' : 'Clear';
    }

    // ===================== SAVE / LOAD =====================
    const SAVE_KEY = 'silent_timber_3d_save_v1';
    function saveGame(silent = false) {
      const data = {
        night: state.night,
        coins: state.coins,
        hp: state.hp,
        ownedWeapons: state.ownedWeapons,
        currentWeaponIdx: state.currentWeaponIdx,
        skinId: state.skinId,
        alliesCount: allies.length
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      if (!silent) showToast('Game saved!');
    }
    function loadAndStartGame() {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) { showToast('No save found — starting new game.'); startNewGame(); return; }
      const data = JSON.parse(raw);
      resetWorld();
      state.night = data.night || 1;
      state.coins = data.coins ?? 120;
      state.hp = data.hp ?? 100;
      state.ownedWeapons = data.ownedWeapons || ['rifle'];
      state.currentWeaponIdx = data.currentWeaponIdx || 0;
      state.quota = 10 + (state.night - 1) * 5;
      state.ammo = currentWeapon().mag;
      applySkin(data.skinId || 'civ1');
      for (let i = 0; i < (data.alliesCount || 0); i++) spawnAlly();
      spawnDeer(7);
      enterGame();
      showToast(`Loaded Day ${state.night}`);
    }
    function resetWorld() {
      enemies.forEach(e => scene.remove(e.mesh)); enemies.length = 0;
      allies.forEach(a => { scene.remove(a.mesh); scene.remove(a.light); scene.remove(a.target); }); allies.length = 0;
      clearDeer();
      playerMesh.position.set(0, 0, 10);
      state.phase = 'morning';
      state.killsThisNight = 0;
      state.reloading = false;
      state.shopOpen = false;
    }
    function startNewGame() {
      ensureAudio();
      resetWorld();
      state.night = 1; state.quota = 10; state.coins = 120; state.hp = 100;
      state.ownedWeapons = ['rifle']; state.currentWeaponIdx = 0; state.ammo = WEAPONS[0].mag;
      applySkin('civ1');
      spawnDeer(7);
      enterGame();
      showToast('Day 1 Morning — Hunt deer or press [N] for Night!');
    }
    function enterGame() {
      state.running = true;
      playerMesh.visible = false;
      fpGunGroup.visible = true;
      aimGroup.visible = false;
      aimLine.visible = false;
      document.getElementById('menuOverlay').style.display = 'none';
      document.getElementById('gameOverOverlay').style.display = 'none';
      document.getElementById('hud').style.display = 'block';
      document.getElementById('crosshair').style.display = 'block';
      updateHUD();
    }

    // ===================== HUD & MINIMAP =====================
    function updateHUD() {
      document.getElementById('hpText').textContent = `${Math.max(0, Math.ceil(state.hp))} / ${state.maxHp}`;
      document.getElementById('hpFill').style.width = `${Math.max(0, (state.hp / state.maxHp) * 100)}%`;
      document.getElementById('coinText').textContent = state.coins;
      document.getElementById('alliesText').textContent = `Allies: ${allies.length}`;

      const w = currentWeapon();
      document.getElementById('weaponName').textContent = w.name;
      document.getElementById('ammoText').textContent = state.reloading ? '...' : state.ammo;
      document.getElementById('magText').textContent = w.mag;

      const phaseEl = document.getElementById('phaseText');
      const quotaEl = document.getElementById('quotaText');
      const btnShop = document.getElementById('btnShop');
      const btnNight = document.getElementById('btnStartNight');
      if (state.phase === 'morning') {
        phaseEl.textContent = `☀ MORNING — DAY ${state.night}`;
        phaseEl.style.color = '#ffe082';
        quotaEl.textContent = `Deer: ${deers.length} • Next Night Quota: ${state.quota}`;
        btnShop.disabled = false; btnNight.disabled = false;
      } else if (state.phase === 'night') {
        phaseEl.textContent = `🌙 NIGHT ${state.night}`;
        phaseEl.style.color = '#ef9a9a';
        quotaEl.textContent = `Kills: ${state.killsThisNight} / ${state.quota}`;
        btnShop.disabled = true; btnNight.disabled = true;
      } else if (state.phase === 'dusk') {
        phaseEl.textContent = `🌇 DUSK`;
        phaseEl.style.color = '#ffab91';
        quotaEl.textContent = 'Darkness is descending...';
        btnShop.disabled = true; btnNight.disabled = true;
      } else {
        phaseEl.textContent = `🌅 DAWN`;
        phaseEl.style.color = '#ffcc80';
        quotaEl.textContent = 'Transitioning to bright morning...';
        btnShop.disabled = true; btnNight.disabled = true;
      }
    }

    const mmCtx = document.getElementById('minimapCanvas').getContext('2d');
    function drawMinimap() {
      const s = 150, half = s / 2, scale = half / (MAP_RADIUS * 0.85);
      mmCtx.clearRect(0, 0, s, s);
      mmCtx.fillStyle = state.phase === 'night' ? '#070b09' : '#1b3320';
      mmCtx.fillRect(0, 0, s, s);

      // Watchtower
      mmCtx.fillStyle = '#ffb74d';
      mmCtx.fillRect(half - 4, half - 4, 8, 8);

      // Deer
      mmCtx.fillStyle = '#d7b892';
      deers.forEach(d => {
        const x = half + d.mesh.position.x * scale, y = half + d.mesh.position.z * scale;
        mmCtx.fillRect(x - 2, y - 2, 4, 4);
      });
      // Enemies
      mmCtx.fillStyle = '#ff3d00';
      enemies.forEach(e => {
        const x = half + e.mesh.position.x * scale, y = half + e.mesh.position.z * scale;
        mmCtx.beginPath(); mmCtx.arc(x, y, 3, 0, Math.PI * 2); mmCtx.fill();
      });
      // Allies
      mmCtx.fillStyle = '#4fc3f7';
      allies.forEach(a => {
        const x = half + a.mesh.position.x * scale, y = half + a.mesh.position.z * scale;
        mmCtx.beginPath(); mmCtx.arc(x, y, 2.8, 0, Math.PI * 2); mmCtx.fill();
      });
      // Player
      mmCtx.fillStyle = '#69f0ae';
      const px = half + playerMesh.position.x * scale, py = half + playerMesh.position.z * scale;
      mmCtx.beginPath(); mmCtx.arc(px, py, 3.8, 0, Math.PI * 2); mmCtx.fill();
    }

    // ===================== INPUT =====================
    const keys = {};
    let mouseDown = false;
    const mouseNDC = new THREE.Vector2(0, 0);
    const aimWorldPoint = new THREE.Vector3(0, 0, -10);
    const aimRaycaster = new THREE.Raycaster();

    window.addEventListener('keydown', e => {
      keys[e.code] = true;
      if (!state.running) return;
      if (e.code === 'KeyV') cycleCamera();
      if (e.code === 'KeyT') toggleRain();
      if (e.code === 'KeyR') startReload();
      if (e.code === 'KeyB') state.shopOpen ? closeShop() : openShop();
      if (e.code === 'KeyN') startNight();
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 9 && state.ownedWeapons[num - 1]) {
        state.currentWeaponIdx = num - 1;
        state.ammo = currentWeapon().mag;
        state.reloading = false;
        updateWeaponAppearance();
        updateHUD();
      }
    });
    window.addEventListener('wheel', e => {
      if (!state.running || state.shopOpen || state.ownedWeapons.length < 2) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      state.currentWeaponIdx = (state.currentWeaponIdx + dir + state.ownedWeapons.length) % state.ownedWeapons.length;
      state.ammo = currentWeapon().mag;
      state.reloading = false;
      updateWeaponAppearance();
      updateHUD();
    });
    window.addEventListener('keyup', e => { keys[e.code] = false; });
    canvas.addEventListener('mousedown', e => {
      if (e.button !== 0 || !state.running || state.shopOpen) return;
      ensureAudio();
      mouseDown = true;
      shoot();
      if (CAM_MODES[state.camMode] !== 'overhead' && document.pointerLockElement !== canvas) {
        canvas.requestPointerLock?.();
      }
    });
    window.addEventListener('mouseup', () => { mouseDown = false; });
    window.addEventListener('mousemove', e => {
      mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      if (!state.running || state.shopOpen) return;
      if (document.pointerLockElement === canvas) {
        state.yaw -= e.movementX * 0.0024;
        state.pitch = Math.max(-0.55, Math.min(0.75, state.pitch - e.movementY * 0.002));
      } else if (CAM_MODES[state.camMode] !== 'overhead') {
        state.yaw -= e.movementX * 0.003;
      }
    });
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // ===================== MAIN LOOP =====================
    let lastTime = performance.now();
    const bgMorning = new THREE.Color(0x9ecbf0);
    const bgNight = new THREE.Color(0x05080b);
    const fogMorning = new THREE.Color(0xc4dff5);
    const fogNight = new THREE.Color(0x060a0e);

    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      state.time += dt;

      // Atmosphere interpolation (smooth Dawn & Dusk!)
      let nightFactor = state.phase === 'night' ? 1 : 0;
      if (state.phase === 'dawn') {
        state.dawnTimer -= dt;
        nightFactor = Math.max(0, state.dawnTimer / 3.2);
        if (state.dawnTimer <= 0) finishDawn();
      } else if (state.phase === 'dusk') {
        state.duskTimer -= dt;
        nightFactor = Math.min(1, 1 - state.duskTimer / 2.8);
        if (state.duskTimer <= 0) finishDusk();
      }
      scene.background.lerpColors(bgMorning, bgNight, nightFactor);
      scene.fog.color.lerpColors(fogMorning, fogNight, nightFactor);
      scene.fog.density = THREE.MathUtils.lerp(0.0052, 0.025, nightFactor);
      sunLight.intensity = THREE.MathUtils.lerp(2.2, 0.02, nightFactor);
      hemiLight.intensity = THREE.MathUtils.lerp(1.25, 0.03, nightFactor);
      towerLight.intensity = THREE.MathUtils.lerp(0, 18.0, nightFactor);
      beaconBeamPivot.visible = nightFactor > 0.15 && CAM_MODES[state.camMode] !== 'first';
      beaconCone.material.opacity = 0.075 * nightFactor;
      beaconBeamPivot.rotation.y = -state.time * 0.45;
      playerFlashlight.intensity = THREE.MathUtils.lerp(0, 19.0, nightFactor);
      motePoints.visible = nightFactor > 0.25;
      motePoints.rotation.y += dt * 0.02;

      // Rotating tower searchlight
      towerLightTarget.position.set(Math.cos(state.time * 0.45) * 26, 0, Math.sin(state.time * 0.45) * 26);

      // Campfire flicker
      campfireLights.forEach((cf, i) => {
        cf.light.intensity = cf.base + Math.sin(state.time * 9 + i) * 0.55;
        cf.flame.scale.y = 0.85 + Math.sin(state.time * 14 + i) * 0.2;
      });

      // Rain update
      if (state.rain) {
        const arr = rainPoints.geometry.attributes.position.array;
        for (let i = 0; i < rainCount; i++) {
          arr[i * 3 + 1] -= 34 * dt;
          if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 32;
        }
        rainPoints.geometry.attributes.position.needsUpdate = true;
        rainPoints.position.set(playerMesh.position.x, 0, playerMesh.position.z);
      }

      if (state.running && !state.shopOpen) {
        // Timers
        if (state.fireCooldown > 0) state.fireCooldown -= dt;
        if (mouseDown && currentWeapon().auto) shoot();
        if (state.reloading) {
          state.reloadTimer -= dt;
          if (state.reloadTimer <= 0) {
            state.reloading = false;
            state.ammo = currentWeapon().mag;
            updateHUD();
          }
        }
        if (muzzleFlashTimer > 0) {
          muzzleFlashTimer -= dt;
          if (muzzleFlashTimer <= 0) {
            playerMesh.userData.flashMesh.visible = false;
            playerMesh.userData.flashLight.intensity = 0;
            fpFlash.visible = false;
          }
        }
        state.recoil = Math.max(0, state.recoil - dt * 0.45);

        // Player Movement
        const speed = 8.4;
        const moveX = (keys['KeyD'] ? 1 : 0) - (keys['KeyA'] ? 1 : 0);
        const moveZ = (keys['KeyS'] ? 1 : 0) - (keys['KeyW'] ? 1 : 0);
        if (moveX || moveZ) {
          let dir;
          if (CAM_MODES[state.camMode] === 'overhead') {
            dir = new THREE.Vector3(moveX, 0, moveZ).normalize();
          } else {
            const forward = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
            const right = new THREE.Vector3(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
            dir = forward.multiplyScalar(-moveZ).add(right.multiplyScalar(moveX)).normalize();
          }
          playerMesh.position.x += dir.x * speed * dt;
          playerMesh.position.z += dir.z * speed * dt;
          // Soft map limit
          const dist = Math.hypot(playerMesh.position.x, playerMesh.position.z);
          if (dist > MAP_RADIUS - 3) {
            playerMesh.position.x *= (MAP_RADIUS - 3) / dist;
            playerMesh.position.z *= (MAP_RADIUS - 3) / dist;
          }
          // Leg walk animation
          const sw = Math.sin(state.time * 11) * 0.45;
          playerMesh.userData.leftLeg.rotation.x = sw;
          playerMesh.userData.rightLeg.rotation.x = -sw;
        }
        playerMesh.rotation.y = state.yaw;

        // Flashlight & 3D Aim Laser + Ground Reticle
        const fwd = new THREE.Vector3(-Math.sin(state.yaw), -0.1, -Math.cos(state.yaw));
        playerFlashlight.position.set(playerMesh.position.x, 1.85, playerMesh.position.z);
        flashlightTarget.position.copy(playerFlashlight.position).add(fwd.clone().multiplyScalar(18));

        const isOverhead = CAM_MODES[state.camMode] === 'overhead';
        const showAimLaser = CAM_MODES[state.camMode] !== 'first';
        canvas.style.cursor = isOverhead ? 'none' : 'default';
        document.getElementById('crosshair').style.display = isOverhead ? 'none' : 'block';
        aimGroup.visible = showAimLaser;
        aimLine.visible = showAimLaser;
        if (isOverhead) {
          aimRaycaster.setFromCamera(mouseNDC, camera);
          const groundHits = aimRaycaster.intersectObject(ground, false);
          if (groundHits.length > 0) {
            aimWorldPoint.copy(groundHits[0].point);
            const dx = aimWorldPoint.x - playerMesh.position.x;
            const dz = aimWorldPoint.z - playerMesh.position.z;
            if (dx * dx + dz * dz > 0.04) {
              state.yaw = Math.atan2(-dx, -dz);
              playerMesh.rotation.y = state.yaw;
            }
          }
          aimGroup.position.set(aimWorldPoint.x, 0.08, aimWorldPoint.z);
        } else if (showAimLaser) {
          const aimDist = 14;
          aimWorldPoint.set(
            playerMesh.position.x - Math.sin(state.yaw) * aimDist,
            0.08,
            playerMesh.position.z - Math.cos(state.yaw) * aimDist
          );
          aimGroup.position.copy(aimWorldPoint);
        }
        if (showAimLaser) {
          const pulse = 1 + Math.sin(state.time * 6) * 0.06;
          aimRingOuter.scale.set(pulse, pulse, 1);
          const muzzlePt = new THREE.Vector3();
          playerMesh.userData.flashMesh.getWorldPosition(muzzlePt);
          const posAttr = aimLine.geometry.attributes.position;
          posAttr.setXYZ(0, muzzlePt.x, muzzlePt.y, muzzlePt.z);
          posAttr.setXYZ(1, aimWorldPoint.x, 0.12, aimWorldPoint.z);
          posAttr.needsUpdate = true;
        }

        // Night enemy spawning
        if (state.phase === 'night') {
          state.spawnTimer -= dt;
          if (state.spawnTimer <= 0 && enemies.length < 18 && state.killsThisNight + enemies.length < state.quota) {
            spawnEnemy();
            state.spawnTimer = Math.max(0.75, 2.2 - state.night * 0.14);
          }
        }

        // Update Allies (patrol watchtower, 2x nerfed)
        allies.forEach((a, idx) => {
          a.angle += a.speed * dt;
          const tx = Math.cos(a.angle) * a.radius, tz = Math.sin(a.angle) * a.radius;
          a.mesh.position.x = tx; a.mesh.position.z = tz;
          a.mesh.rotation.y = -a.angle;
          // Patrol leg walk animation
          const sw = Math.sin(state.time * 7 + idx) * 0.38;
          a.mesh.userData.leftLeg.rotation.x = sw;
          a.mesh.userData.rightLeg.rotation.x = -sw;
          // Billboard HP bar
          if (a.hpBg && a.hpFill) {
            a.hpBg.lookAt(camera.position);
            a.hpFill.lookAt(camera.position);
            const ratio = Math.max(0, a.hp / a.maxHp);
            a.hpFill.scale.x = ratio;
            a.hpFill.material.color.setHex(ratio > 0.55 ? 0x66bb6a : ratio > 0.25 ? 0xffca28 : 0xef5350);
          }
          a.light.intensity = nightFactor * 5.2;
          a.light.position.set(tx, 1.8, tz);
          a.target.position.set(tx + Math.cos(a.angle) * 14, 0.2, tz + Math.sin(a.angle) * 14);
          if (a.flashTimer > 0) {
            a.flashTimer -= dt;
            if (a.flashTimer <= 0) { a.mesh.userData.flashMesh.visible = false; a.mesh.userData.flashLight.intensity = 0; }
          }
          if (state.phase === 'night' && enemies.length > 0) {
            let closest = null, bestD = 28;
            enemies.forEach(e => {
              const d = a.mesh.position.distanceTo(e.mesh.position);
              if (d < bestD) { bestD = d; closest = e; }
            });
            if (closest) {
              a.mesh.lookAt(closest.mesh.position.x, 0, closest.mesh.position.z);
              a.mesh.rotateY(Math.PI);
              a.fireCd -= dt;
              if (a.fireCd <= 0) {
                a.fireCd = 1.25; // 2x slower/weaker!
                closest.hp -= 10;
                a.flashTimer = 0.06;
                a.mesh.userData.flashMesh.visible = true;
                a.mesh.userData.flashLight.intensity = 8;
                addTracer(a.mesh.position.clone().add(new THREE.Vector3(0, 1.4, 0)), closest.mesh.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0x80d8ff);
                if (closest.hp <= 0) killEnemy(closest);
              }
            }
          }
          if (a.hp <= 0) {
            scene.remove(a.mesh); scene.remove(a.light); scene.remove(a.target);
            allies.splice(idx, 1);
          }
        });

        // Update Enemies
        enemies.forEach(e => {
          const toPlayer = playerMesh.position.clone().sub(e.mesh.position);
          toPlayer.y = 0;
          const dist = toPlayer.length();
          if (dist > 1.7) {
            toPlayer.normalize();
            e.mesh.position.add(toPlayer.multiplyScalar(e.speed * dt));
            e.mesh.lookAt(playerMesh.position.x, 0, playerMesh.position.z);
            e.mesh.rotateY(Math.PI);
            e.anim += dt * 10;
            if (e.mesh.userData.legs) {
              e.mesh.userData.legs.forEach((l, i) => { l.rotation.x = Math.sin(e.anim + i * Math.PI) * 0.5; });
            }
          } else {
            e.atkCd -= dt;
            if (e.atkCd <= 0) {
              e.atkCd = 0.9;
              state.hp -= e.dmg;
              document.getElementById('damageVignette').style.opacity = '0.9';
              setTimeout(() => { document.getElementById('damageVignette').style.opacity = state.hp < 35 ? '0.35' : '0'; }, 140);
              updateHUD();
              if (state.hp <= 0) {
                state.running = false;
                if (document.pointerLockElement) document.exitPointerLock();
                document.getElementById('gameOverStats').textContent = `Perished on Night ${state.night} • Coins: ${state.coins}`;
                document.getElementById('gameOverOverlay').style.display = 'flex';
              }
            }
          }
        });

        // Update Deer (flee from player and bolt when shot!)
        deers.forEach(d => {
          const away = d.mesh.position.clone().sub(playerMesh.position);
          away.y = 0;
          const dist = away.length();
          if (dist < 18 || d.fleeTimer > 0) {
            if (d.fleeTimer > 0) d.fleeTimer -= dt;
            const spd = d.fleeTimer > 0 ? 11.2 : 8.2;
            away.normalize();
            d.mesh.position.add(away.multiplyScalar(spd * dt));
            d.mesh.lookAt(d.mesh.position.x + away.x, 0, d.mesh.position.z + away.z);
            d.mesh.rotateY(Math.PI);
            d.anim += dt * 14;
          } else {
            d.wanderTimer -= dt;
            if (d.wanderTimer <= 0) { d.wanderAngle = Math.random() * Math.PI * 2; d.wanderTimer = 2 + Math.random() * 4; }
            d.mesh.position.x += Math.cos(d.wanderAngle) * 1.8 * dt;
            d.mesh.position.z += Math.sin(d.wanderAngle) * 1.8 * dt;
            d.mesh.rotation.y = -d.wanderAngle + Math.PI / 2;
            d.anim += dt * 4;
          }
          // Keep deer in bounds
          const rad = Math.hypot(d.mesh.position.x, d.mesh.position.z);
          if (rad > MAP_RADIUS - 6) {
            d.mesh.position.x *= (MAP_RADIUS - 6) / rad;
            d.mesh.position.z *= (MAP_RADIUS - 6) / rad;
            d.wanderAngle += Math.PI;
          }
          if (d.mesh.userData.legs) {
            d.mesh.userData.legs.forEach((l, i) => { l.rotation.x = Math.sin(d.anim + i * Math.PI) * 0.45; });
          }
        });

        // Heartbeat when low HP
        if (state.hp < 35 && state.hp > 0) {
          state.heartbeatTimer -= dt;
          if (state.heartbeatTimer <= 0) {
            state.heartbeatTimer = 0.85;
            playHeartbeat();
            document.getElementById('damageVignette').style.opacity = '0.62';
            setTimeout(() => { document.getElementById('damageVignette').style.opacity = '0.2'; }, 180);
          }
        }
      }

      // Tracers fade
      for (let i = tracers.length - 1; i >= 0; i--) {
        tracers[i].life -= dt;
        tracers[i].line.material.opacity = Math.max(0, tracers[i].life / 0.08);
        if (tracers[i].life <= 0) {
          scene.remove(tracers[i].line);
          tracers.splice(i, 1);
        }
      }

      // Camera modes
      const mode = CAM_MODES[state.camMode];
      const p = playerMesh.position;
      if (mode === 'overhead') {
        camera.position.set(p.x, 18.5, p.z + 14);
        camera.lookAt(p.x, 1.4, p.z);
      } else if (mode === 'third') {
        const back = new THREE.Vector3(Math.sin(state.yaw) * 6.2, 3.1 - state.pitch * 2.2, Math.cos(state.yaw) * 6.2);
        const side = new THREE.Vector3(Math.cos(state.yaw) * 0.85, 0, -Math.sin(state.yaw) * 0.85);
        camera.position.copy(p).add(back).add(side);
        const look = new THREE.Vector3(p.x - Math.sin(state.yaw) * 14, 1.85 + state.pitch * 8 + state.recoil * 4, p.z - Math.cos(state.yaw) * 14);
        camera.lookAt(look);
      } else {
        camera.position.set(p.x, 1.88, p.z);
        camera.rotation.order = 'YXZ';
        camera.rotation.y = state.yaw;
        camera.rotation.x = state.pitch + state.recoil;
        camera.rotation.z = 0;
        fpGunGroup.position.z = -0.52 + state.recoil * 0.45;
      }

      drawMinimap();
      renderer.render(scene, camera);
    }

    // Check saved game button
    document.getElementById('btnContinue').style.display = localStorage.getItem(SAVE_KEY) ? 'inline-block' : 'none';
    requestAnimationFrame(animate);
