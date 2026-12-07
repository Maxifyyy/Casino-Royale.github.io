import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function createEngine(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance',
    stencil: false,
  });
  // Retina tablets/phones get a slightly lower cap so shadows and bloom stay smooth.
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const maxDpr = coarse ? 1.5 : 1.85;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070a);
  scene.fog = new THREE.FogExp2(0x05080a, 0.021);

  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.05, 90);

  // A neutral studio probe gives the metals something to reflect.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.32;

  const size = new THREE.Vector2(window.innerWidth, window.innerHeight);
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(size.x, size.y);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.19, 0.5, 1.12);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* Grafikprofile: Auflösung, Schatten und Bloom lassen sich live umstellen. */
  const QUALITY = {
    Low: { dpr: 0.7, shadows: false, shadowSize: 1024, bloom: 0.1, fog: 1.25, exposure: 1.0 },
    Medium: { dpr: 1, shadows: true, shadowSize: 1024, bloom: 0.14, fog: 1.1, exposure: 0.98 },
    High: { dpr: 1.3, shadows: true, shadowSize: 2048, bloom: 0.19, fog: 1, exposure: 0.98 },
    Ultra: { dpr: 1.55, shadows: true, shadowSize: 2048, bloom: 0.21, fog: 0.95, exposure: 1.0 },
    Cinematic: { dpr: 1.85, shadows: true, shadowSize: 4096, bloom: 0.24, fog: 0.92, exposure: 1.02 },
  };
  let qualityName = 'High';

  function setQuality(name) {
    const q = QUALITY[name] || QUALITY.High;
    qualityName = name in QUALITY ? name : 'High';
    renderer.shadowMap.enabled = q.shadows;
    bloom.strength = q.bloom;
    renderer.toneMappingExposure = q.exposure;
    const base = scene.fog?.density || 0.021;
    if (scene.fog) scene.fog.density = base * q.fog;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.dpr));
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(window.innerWidth, window.innerHeight);
    // Schattenauflösung einmalig anpassen
    scene.traverse((o) => {
      if (o.isLight && o.shadow && o.castShadow) {
        if (o.shadow.mapSize.x !== q.shadowSize) {
          o.shadow.mapSize.set(q.shadowSize, q.shadowSize);
          o.shadow.map?.dispose();
          o.shadow.map = null;
        }
      }
    });
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    size.set(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    bloom.setSize(w, h);
  }
  window.addEventListener('resize', resize);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function render() {
    composer.render();
  }

  return {
    renderer, scene, camera, composer, bloom, render, resize, raycaster, pointer, size,
    setQuality,
    get quality() {
      return qualityName;
    },
  };
}

/** Convert a pointer event into normalised device coordinates. */
export function ndc(event, out = new THREE.Vector2()) {
  out.x = (event.clientX / window.innerWidth) * 2 - 1;
  out.y = -(event.clientY / window.innerHeight) * 2 + 1;
  return out;
}
