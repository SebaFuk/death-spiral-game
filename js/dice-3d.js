/* === DICE 3D (Three.js) ===
 * Cubo 3D real con texturas por cara, rolling animation, callback con resultado.
 * Faces: 1=Continuar, 2=Twist, 3=Enemy, 4=Oportunidad, 5=Recuerdo, 6=Muerte */

const Dice3D = (() => {

  const FACE_LABELS = {
    1: { icon: '🌀', name: 'CONTINUAR', color: '#80a8c8' },
    2: { icon: '🎲', name: 'TWIST', color: '#c8a058' },
    3: { icon: '🩸', name: 'ENEMIGO', color: '#c83030' },
    4: { icon: '💼', name: 'OPORTUNIDAD', color: '#a8c83a' },
    5: { icon: '🧠', name: 'RECUERDO', color: '#c850c8' },
    6: { icon: '💀', name: 'MUERTE', color: '#3a3a3a' },
    7: { icon: '⚡', name: 'COMBO', color: '#f8e040' }
  };

  let scene, camera, renderer, cube;
  let dualCubes = null;  // [cubeLeft, cubeRight] cuando hay combo dual
  let container, canvas;
  let rolling = false;
  let face7Material = null;
  let origTopMaterial = null;

  function init(targetContainer) {
    container = targetContainer;
    container.innerHTML = '';

    const w = container.clientWidth || 400;
    const h = container.clientHeight || 400;

    scene = new THREE.Scene();
    scene.background = null;

    camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 4.2, 3.2);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    canvas = renderer.domElement;

    // Lights
    const ambient = new THREE.AmbientLight(0xffeecc, 0.5);
    scene.add(ambient);
    const directional = new THREE.DirectionalLight(0xffffff, 1.2);
    directional.position.set(3, 5, 4);
    directional.castShadow = true;
    scene.add(directional);
    const rim = new THREE.DirectionalLight(0xc83020, 0.5);
    rim.position.set(-4, 2, -2);
    scene.add(rim);

    // Build cube
    const materials = [
      createFaceMaterial(2),  // +X (right)
      createFaceMaterial(5),  // -X (left)
      createFaceMaterial(1),  // +Y (top)
      createFaceMaterial(6),  // -Y (bottom)
      createFaceMaterial(3),  // +Z (front)
      createFaceMaterial(4)   // -Z (back)
    ];
    const geo = new THREE.BoxGeometry(1.6, 1.6, 1.6);
    cube = new THREE.Mesh(geo, materials);
    cube.castShadow = true;
    scene.add(cube);

    // Pre-create cara 7 material (oculta hasta combo)
    face7Material = createFaceMaterial(7);
    origTopMaterial = materials[2];

    // Floor para sombra
    const floorGeo = new THREE.PlaneGeometry(8, 8);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.35 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.4;
    floor.receiveShadow = true;
    scene.add(floor);

    // Initial idle rotation suave
    cube.rotation.set(-0.15, 0.3, 0);

    animate();
    window.addEventListener('resize', onResize);
  }

  function createFaceMaterial(face) {
    const info = FACE_LABELS[face];
    const canvas2 = document.createElement('canvas');
    canvas2.width = 256;
    canvas2.height = 256;
    const ctx = canvas2.getContext('2d');

    // Background con gradient
    const grad = ctx.createRadialGradient(128, 128, 30, 128, 128, 180);
    grad.addColorStop(0, '#f4ecd4');
    grad.addColorStop(0.7, '#d8c8a0');
    grad.addColorStop(1, '#8a7848');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Borde
    ctx.strokeStyle = '#3a2818';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 240, 240);

    // Número grande
    ctx.fillStyle = '#1a1208';
    ctx.font = 'bold 96px "Special Elite", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(face), 128, 90);

    // Ícono
    ctx.font = '64px serif';
    ctx.fillText(info.icon, 128, 175);

    // Color stripe
    ctx.fillStyle = info.color;
    ctx.fillRect(0, 230, 256, 12);

    const tex = new THREE.CanvasTexture(canvas2);
    tex.anisotropy = 4;
    return new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.4,
      metalness: 0.1
    });
  }

  let idleSpinning = true;
  let idleSpeed = { x: 0.005, y: 0.008, z: 0.003 };

  function animate() {
    requestAnimationFrame(animate);
    if (cube && idleSpinning && !rolling) {
      cube.rotation.x += idleSpeed.x;
      cube.rotation.y += idleSpeed.y;
      cube.rotation.z += idleSpeed.z;
    }
    renderer.render(scene, camera);
  }

  function onResize() {
    if (!container || !renderer) return;
    const w = container.clientWidth || 400;
    const h = container.clientHeight || 400;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  /* Rota cube hasta que cara `face` quede arriba */
  function targetRotationFor(face) {
    // Materials: [+X=2, -X=5, +Y=1, -Y=6, +Z=3, -Z=4]
    // Queremos cara N apuntando hacia +Y (arriba).
    switch (face) {
      case 1: return { x: 0, y: 0, z: 0 };             // +Y ya arriba
      case 6: return { x: Math.PI, y: 0, z: 0 };       // -Y → arriba (flip)
      case 2: return { x: 0, y: 0, z: Math.PI / 2 };   // +X → arriba
      case 5: return { x: 0, y: 0, z: -Math.PI / 2 };  // -X → arriba
      case 3: return { x: -Math.PI / 2, y: 0, z: 0 };  // +Z → arriba
      case 4: return { x: Math.PI / 2, y: 0, z: 0 };   // -Z → arriba
    }
    return { x: 0, y: 0, z: 0 };
  }

  function roll(resultFace, onComplete) {
    if (rolling) return;
    rolling = true;
    idleSpinning = false;

    // Cara 7 = combo. Reemplaza temporalmente material superior (+Y) con cara 7.
    if (resultFace === 7) {
      cube.material[2] = face7Material;
    } else {
      cube.material[2] = origTopMaterial;
    }

    const startRot = { x: cube.rotation.x, y: cube.rotation.y, z: cube.rotation.z };
    // Cara 7 usa target de cara 1 (mismo eje +Y arriba), pero textura ya cambiada
    const target = targetRotationFor(resultFace === 7 ? 1 : resultFace);

    // Add many full rotations during animation
    const spinsX = (Math.random() * 2 + 3) * Math.PI * 2;
    const spinsY = (Math.random() * 2 + 4) * Math.PI * 2;
    const spinsZ = (Math.random() * 2 + 2) * Math.PI * 2;

    const finalX = target.x + spinsX;
    const finalY = target.y + spinsY;
    const finalZ = target.z + spinsZ;

    // Bounce: arriba y abajo
    const startY = 0;
    const peakY = 1.6;

    const duration = 1800;
    const startTime = performance.now();

    if (typeof SoundEngine !== 'undefined') SoundEngine.click && SoundEngine.click();

    function step() {
      const now = performance.now();
      const t = Math.min(1, (now - startTime) / duration);
      const easeOut = 1 - Math.pow(1 - t, 3);

      // Rotation interp
      cube.rotation.x = startRot.x + (finalX - startRot.x) * easeOut;
      cube.rotation.y = startRot.y + (finalY - startRot.y) * easeOut;
      cube.rotation.z = startRot.z + (finalZ - startRot.z) * easeOut;

      // Y bounce (parabola)
      const bounce = Math.sin(t * Math.PI) * peakY;
      // Small secondary bounce
      const bounce2 = t > 0.85 ? Math.sin((t - 0.85) / 0.15 * Math.PI) * 0.2 : 0;
      cube.position.y = startY + bounce - bounce2;

      // Sound puls per "bounce"
      if (typeof SoundEngine !== 'undefined' && t > 0.55 && !cube._soundedHit) {
        cube._soundedHit = true;
        SoundEngine.hit && SoundEngine.hit();
      }

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        cube.position.y = startY;
        cube.rotation.set(target.x, target.y, target.z);
        cube._soundedHit = false;
        rolling = false;
        // Pequeño glow
        flashGlow(resultFace);
        setTimeout(() => {
          idleSpinning = false;
          if (onComplete) onComplete(resultFace);
        }, 500);
      }
    }
    step();
  }

  /* === ROLL DUAL (2 dados simultáneo para combo) === */
  function rollDual(face1, face2, onComplete) {
    if (rolling) return;
    rolling = true;
    idleSpinning = false;

    // Restaurar topMaterial (por si venía de combo cara 7)
    cube.material[2] = origTopMaterial;

    // Esconder cubo principal
    cube.visible = false;

    // Crear 2 cubos nuevos
    const geo = new THREE.BoxGeometry(1.2, 1.2, 1.2);
    const matsA = [
      createFaceMaterial(2), createFaceMaterial(5),
      createFaceMaterial(1), createFaceMaterial(6),
      createFaceMaterial(3), createFaceMaterial(4)
    ];
    const matsB = [
      createFaceMaterial(2), createFaceMaterial(5),
      createFaceMaterial(1), createFaceMaterial(6),
      createFaceMaterial(3), createFaceMaterial(4)
    ];
    const cubeA = new THREE.Mesh(geo, matsA);
    const cubeB = new THREE.Mesh(geo, matsB);
    cubeA.castShadow = true;
    cubeB.castShadow = true;
    cubeA.position.set(-1.1, 0, 0);
    cubeB.position.set(1.1, 0, 0);
    scene.add(cubeA);
    scene.add(cubeB);
    dualCubes = [cubeA, cubeB];

    if (typeof SoundEngine !== 'undefined') SoundEngine.click && SoundEngine.click();

    const targetA = targetRotationFor(face1);
    const targetB = targetRotationFor(face2);

    const spinA = {
      x: (Math.random() * 2 + 3) * Math.PI * 2,
      y: (Math.random() * 2 + 4) * Math.PI * 2,
      z: (Math.random() * 2 + 2) * Math.PI * 2
    };
    const spinB = {
      x: (Math.random() * 2 + 3) * Math.PI * 2,
      y: (Math.random() * 2 + 4) * Math.PI * 2,
      z: (Math.random() * 2 + 2) * Math.PI * 2
    };

    // Start rot 0
    cubeA.rotation.set(0, 0, 0);
    cubeB.rotation.set(0, 0, 0);

    const startTime = performance.now();
    const duration = 2000;
    const peakY = 1.4;
    let hitSounded = false;

    function step() {
      const now = performance.now();
      const t = Math.min(1, (now - startTime) / duration);
      const easeOut = 1 - Math.pow(1 - t, 3);

      cubeA.rotation.x = (targetA.x + spinA.x) * easeOut;
      cubeA.rotation.y = (targetA.y + spinA.y) * easeOut;
      cubeA.rotation.z = (targetA.z + spinA.z) * easeOut;
      cubeB.rotation.x = (targetB.x + spinB.x) * easeOut;
      cubeB.rotation.y = (targetB.y + spinB.y) * easeOut;
      cubeB.rotation.z = (targetB.z + spinB.z) * easeOut;

      const bounce = Math.sin(t * Math.PI) * peakY;
      cubeA.position.y = bounce;
      cubeB.position.y = bounce;

      if (typeof SoundEngine !== 'undefined' && t > 0.55 && !hitSounded) {
        hitSounded = true;
        SoundEngine.hit && SoundEngine.hit();
      }

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        cubeA.rotation.set(targetA.x, targetA.y, targetA.z);
        cubeB.rotation.set(targetB.x, targetB.y, targetB.z);
        cubeA.position.y = 0;
        cubeB.position.y = 0;
        rolling = false;
        if (typeof SoundEngine !== 'undefined') SoundEngine.moneyUp && SoundEngine.moneyUp();
        setTimeout(() => {
          // Remove dual cubes, restore main cube
          scene.remove(cubeA);
          scene.remove(cubeB);
          dualCubes = null;
          cube.visible = true;
          if (onComplete) onComplete(face1, face2);
        }, 1200);
      }
    }
    step();
  }

  function flashGlow(face) {
    if (typeof SoundEngine !== 'undefined') SoundEngine.moneyUp && SoundEngine.moneyUp();
    const info = FACE_LABELS[face];
    // Pulsing glow using emissive temporarily
    const mat = cube.material[2]; // +Y face (top one visible)
    // Actually applied to all
    cube.material.forEach(m => {
      if (m.emissive) {
        const orig = m.emissive.clone();
        m.emissive = new THREE.Color(info.color);
        m.emissiveIntensity = 0.6;
        setTimeout(() => {
          m.emissive = orig;
          m.emissiveIntensity = 0;
        }, 600);
      }
    });
  }

  function dispose() {
    if (renderer) {
      renderer.dispose();
      if (container) container.innerHTML = '';
    }
    window.removeEventListener('resize', onResize);
    scene = null;
    camera = null;
    renderer = null;
    cube = null;
  }

  function setIdleSpin(on) { idleSpinning = on; }

  return { init, roll, rollDual, dispose, setIdleSpin, FACE_LABELS };
})();
