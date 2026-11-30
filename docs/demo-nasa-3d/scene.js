/* global MCOThree, MCOMarsTexture */
"use strict";

(() => {
  const T = MCOThree;
  const planetCenter = new T.Vector3(3.2, -0.2, -0.8);
  const lightDirection = new T.Vector3(-5, 5, 4).normalize();
  const presets = [
    { eye: [0.2, 1.2, 12.7], target: [0.18, 0.02, 0] },
    { eye: [-1.1, 1.65, 13.4], target: [0.38, -0.25, 0] },
    { eye: [-0.5, 2.45, 12.1], target: [0.58, -0.12, 0] },
    { eye: [0.8, 3.6, 12.4], target: [0.15, 0.04, 0] },
  ];

  function standard(color, roughness, metalness) {
    return new T.MeshStandardMaterial({ color, roughness, metalness });
  }

  function mesh(geometry, material, parent, x = 0, y = 0, z = 0) {
    const result = new T.Mesh(geometry, material);
    result.position.set(x, y, z);
    parent.add(result);
    return result;
  }

  function makeSpacecraft() {
    const body = new T.Group();
    const foil = standard(0xc99240, 0.58, 0.46);
    const silver = standard(0xc0c7cd, 0.37, 0.67);
    const aluminum = standard(0x5f6875, 0.52, 0.63);
    const dark = standard(0x1a1e26, 0.72, 0.28);
    const panel = standard(0x12346d, 0.46, 0.26);
    const cellColors = [0x264a91, 0x1a3a78, 0x25447a, 0x2e5796].map((color) => standard(color, 0.41, 0.22));
    const seams = [
      standard(0xf6ca67, 0.62, 0.31),
      standard(0x99702f, 0.58, 0.36),
      standard(0xbe923b, 0.49, 0.31),
    ];

    mesh(new T.BoxGeometry(0.67, 0.57, 0.56), foil, body);
    mesh(new T.BoxGeometry(0.72, 0.037, 0.61), silver, body, 0, 0.296, 0);
    mesh(new T.BoxGeometry(0.71, 0.035, 0.61), aluminum, body, 0, -0.292, 0);
    const foilStrip = new T.BoxGeometry(0.055, 0.51, 0.02);
    for (let i = 0; i < 9; i++) {
      mesh(foilStrip, seams[i % seams.length], body, -0.29 + i * 0.072, 0, 0.284 + Math.sin(i) * 0.004);
    }

    for (const x of [-0.292, 0.292]) {
      mesh(new T.BoxGeometry(0.085, 0.12, 0.09), silver, body, x, 0.29, 0.24);
      mesh(new T.BoxGeometry(0.09, 0.13, 0.09), dark, body, x, -0.16, 0.305);
    }
    const mainNozzle = mesh(new T.CylinderGeometry(0.064, 0.155, 0.21, 22, 1, true), aluminum, body, 0, -0.401, 0);
    mesh(new T.TorusGeometry(0.146, 0.018, 8, 24), silver, mainNozzle, 0, -0.107, 0).rotation.x = Math.PI / 2;
    mesh(new T.CylinderGeometry(0.07, 0.07, 0.13, 16), dark, body, 0, -0.33, 0);

    const wing = new T.Group();
    wing.rotation.x = 0.09;
    body.add(wing);
    mesh(new T.BoxGeometry(0.31, 0.06, 0.08), silver, wing, -0.45, 0.022, 0);
    const cell = new T.BoxGeometry(0.107, 0.12, 0.009);
    for (let p = 0; p < 3; p++) {
      const center = -0.88 - p * 0.56;
      mesh(new T.BoxGeometry(0.538, 0.59, 0.038), panel, wing, center, 0.02, 0);
      mesh(new T.BoxGeometry(0.543, 0.018, 0.047), silver, wing, center, -0.274, 0);
      mesh(new T.BoxGeometry(0.543, 0.018, 0.047), silver, wing, center, 0.313, 0);
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          mesh(cell, cellColors[(row + 2 * col + p) % cellColors.length], wing,
            center + (col - 1.5) * 0.122, 0.019 + (row - 1.5) * 0.141, 0.021);
        }
      }
    }

    const antenna = new T.Group();
    antenna.position.set(0.36, 0.17, 0.062);
    antenna.rotation.set(Math.PI / 2.65, 0, -Math.PI / 3.8);
    body.add(antenna);
    mesh(new T.CylinderGeometry(0.034, 0.065, 0.25, 12), aluminum, antenna, 0, -0.105, 0);
    const dishProfile = [];
    for (let i = 0; i <= 12; i++) {
      const x = 0.32 * i / 12;
      dishProfile.push(new T.Vector2(x, 0.08 * (x / 0.32) ** 2));
    }
    const ceramic = new T.MeshStandardMaterial({ color: 0xf2e9d6, roughness: 0.51, metalness: 0.23, side: T.DoubleSide });
    mesh(new T.LatheGeometry(dishProfile, 48), ceramic, antenna);
    mesh(new T.TorusGeometry(0.32, 0.011, 8, 40), silver, antenna, 0, 0.08, 0).rotation.x = Math.PI / 2;
    mesh(new T.CylinderGeometry(0.023, 0.017, 0.21, 12), silver, antenna, 0, 0.119, 0);
    mesh(new T.SphereGeometry(0.043, 14, 10), foil, antenna, 0, 0.221, 0);

    return body;
  }

  function makeMars(container) {
    const radius = 3.48;
    const material = new T.MeshStandardMaterial({ color: 0xf8d1b7, roughness: 1 });
    const planet = mesh(new T.SphereGeometry(radius, 96, 64), material, container);
    const atmosphere = new T.ShaderMaterial({
      side: T.BackSide,
      transparent: true,
      depthWrite: false,
      uniforms: { sun: { value: lightDirection } },
      vertexShader: [
        "varying vec3 worldNormal;",
        "varying vec3 worldPosition;",
        "void main() {",
        "  worldNormal = normalize(mat3(modelMatrix) * normal);",
        "  worldPosition = (modelMatrix * vec4(position, 1.0)).xyz;",
        "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
        "}",
      ].join("\n"),
      fragmentShader: [
        "varying vec3 worldNormal;",
        "varying vec3 worldPosition;",
        "uniform vec3 sun;",
        "void main() {",
        "  vec3 normal = normalize(worldNormal);",
        "  vec3 view = normalize(cameraPosition - worldPosition);",
        "  float rim = pow(clamp(1.0 + dot(normal, view), 0.0, 1.0), 3.7);",
        "  float day = smoothstep(-0.31, 0.42, dot(normal, sun));",
        "  gl_FragColor = vec4(0.9, 0.34, 0.16, rim * (0.09 + day * 0.44));",
        "}",
      ].join("\n"),
    });
    mesh(new T.SphereGeometry(radius * 1.031, 64, 48), atmosphere, container);
    return { planet, material };
  }

  function makeStars(scene) {
    const positions = [];
    const colors = [];
    let seed = 3467;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 3600; i++) {
      const yaw = random() * Math.PI * 2;
      const y = random() * 2 - 1;
      const ring = Math.sqrt(1 - y * y);
      const light = random() ** 3 * 0.62 + 0.12;
      positions.push(50 * ring * Math.cos(yaw), 50 * y, 50 * ring * Math.sin(yaw));
      colors.push(light * (0.87 + 0.13 * random()), light * 0.94, light);
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    const stars = new T.Points(geometry, new T.PointsMaterial({
      size: 0.075, vertexColors: true, transparent: true, opacity: 0.75, depthWrite: false,
    }));
    scene.add(stars);
  }

  const makeCurve = (points) => new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));

  function drawTrajectory(curve, material, scene) {
    const line = new T.Line(new T.BufferGeometry().setFromPoints(curve.getPoints(150)), material);
    line.computeLineDistances();
    scene.add(line);
    return line;
  }

  function buildScene(host) {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.setClearColor(0x080b13, 1);
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.append(renderer.domElement);

    const camera = new T.PerspectiveCamera(39, 1, 0.075, 120);
    camera.position.set(...presets[0].eye);
    const controls = new T.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.dampingFactor = 0.075;
    controls.minDistance = 7.2;
    controls.maxDistance = 26;
    controls.target.set(...presets[0].target);
    controls.update();
    const requestedEye = camera.position.clone();
    const requestedTarget = controls.target.clone();
    let moveCamera = false;
    controls.addEventListener("start", () => { moveCamera = false; });

    const scene = new T.Scene();
    makeStars(scene);
    scene.add(new T.AmbientLight(0xe9e6f7, 0.72));
    const sun = new T.DirectionalLight(0xffe0bb, 2.55);
    sun.position.copy(lightDirection.clone().multiplyScalar(8));
    scene.add(sun);
    const coldFill = new T.DirectionalLight(0x6e9af4, 0.32);
    coldFill.position.set(2, -1.1, 3);
    scene.add(coldFill);

    const marsGroup = new T.Group();
    marsGroup.position.copy(planetCenter);
    marsGroup.rotation.z = -0.19;
    scene.add(marsGroup);
    const mars = makeMars(marsGroup);
    const ship = makeSpacecraft();
    scene.add(ship);

    const approach = makeCurve([[0.9, 0.29, 4.45], [1.77, 0.43, 4.15], [2.88, 0.25, 3.55], [4.83, -0.24, 2.68], [6.63, -0.31, 0.25], [6.74, 0.06, -2.4], [4.92, 0.86, -4.44], [3.26, 1.06, -4.57]]);
    const reference = makeCurve([[0.9, 0.29, 4.45], [1.85, 0.68, 4.9], [3.47, 0.92, 4.49], [5.47, 1.17, 3.36], [7.46, 1.62, 0.45], [7.64, 1.67, -2.58], [5.85, 1.58, -4.86], [3.64, 1.49, -5.51]]);
    const reconstructedTrack = drawTrajectory(approach, new T.LineBasicMaterial({ color: 0xf6a17c, transparent: true, opacity: 0.7 }), scene);
    const referenceTrack = drawTrajectory(reference, new T.LineDashedMaterial({ color: 0x9cbae0, dashSize: 0.12, gapSize: 0.09, transparent: true, opacity: 0.8 }), scene);

    const viewport = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = host;
      if (!clientWidth || !clientHeight) return;
      const aspect = clientWidth / clientHeight;
      camera.aspect = aspect;
      camera.fov = aspect < 1.7 ? 45 : 39;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
    });
    viewport.observe(host);

    let phase = 0;
    let phaseProgress = 0;
    const stops = [0, 0.28, 0.87];
    let delta = 0;
    let lastFrame = 0;
    let lastSpin = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function frame(now) {
      delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.1) : 0;
      lastFrame = now;
      if (moveCamera) {
        const weight = reducedMotion.matches ? 1 : 1 - Math.exp(-delta * 3.2);
        camera.position.lerp(requestedEye, weight);
        controls.target.lerp(requestedTarget, weight);
        if (camera.position.distanceToSquared(requestedEye) < 0.0002) moveCamera = false;
      }
      controls.update();
      if (!reducedMotion.matches) lastSpin = (lastSpin + 0.046 * delta) % (Math.PI * 2);
      mars.planet.rotation.y = 0.7 + lastSpin;

      ship.visible = phase < 2;
      if (ship.visible) {
        const pathTime = phase === 0 ? stops[0] + phaseProgress * 0.28 : stops[1] + phaseProgress * 0.59;
        approach.getPointAt(pathTime, ship.position);
        ship.rotation.set(0.13 + Math.sin(pathTime * 4) * 0.22, -0.25 + pathTime * 1.75, -0.16 + Math.sin(pathTime * 6) * 0.11);
      }

      reconstructedTrack.visible = phase === 1 || phase === 2;
      referenceTrack.visible = phase === 2;
      renderer.render(scene, camera);
      requestAnimationFrame(frame);
    }

    new T.TextureLoader().load(MCOMarsTexture, (texture) => {
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      mars.material.map = texture;
      mars.material.needsUpdate = true;
      host.setAttribute("data-ready", "");
    }, undefined, () => {
      host.dataset.error = "texture";
    });

    renderer.domElement.addEventListener("webglcontextlost", () => host.removeAttribute("data-ready"));
    renderer.domElement.addEventListener("webglcontextrestored", () => {
      if (mars.material.map) host.setAttribute("data-ready", "");
    });
    requestAnimationFrame(frame);

    return {
      update(index, progress) {
        if (index !== phase) {
          const preset = presets[index];
          requestedEye.set(...preset.eye);
          requestedTarget.set(...preset.target);
          moveCamera = true;
        }
        phase = index;
        phaseProgress = progress;
      },
      resetView() {
        requestedEye.set(...presets[phase].eye);
        requestedTarget.set(...presets[phase].target);
        moveCamera = true;
      },
    };
  }

  window.startMCOScene = buildScene;
})();
