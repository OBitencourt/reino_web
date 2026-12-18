import {
  InstancedMesh,
  Mesh,
  Object3D,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export async function mount(
  stage: HTMLElement,
  context: WebGL2RenderingContext,
  session: AbortController,
) {
  const { signal } = session;
  // Use the Hero's cached mesh. Only one curve and one draw call for all 31 cuts.
  const response = await fetch("/models/reino-logo.glb", { cache: "force-cache", signal });
  if (!response.ok) throw new Error("Missing curve");
  const { scene: model } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "");
  const curve = model.getObjectByName("RUpper");
  model.traverse((part) => {
    if (part instanceof Mesh) {
      part.material.dispose();
      if (part !== curve || signal.aborted) part.geometry.dispose();
    }
  });
  if (signal.aborted || !(curve instanceof Mesh)) return;

  const canvas = context.canvas as HTMLCanvasElement;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.debug.onShaderError = () => queueMicrotask(() => session.abort());
  const camera = new OrthographicCamera(-3.45, 3.45, 3.45, -3.45, 0.1, 30);
  camera.position.set(6, -9, 5);
  camera.up.set(0, 0, 1);
  camera.lookAt(0, 0, 0);
  camera.rotateZ((-38 * Math.PI) / 180);
  const scene = new Scene();
  const material = new ShaderMaterial({
    vertexShader: `
      varying vec3 n,p;
      varying float silver;
      void main(){
        silver = float(gl_InstanceID >= 12 && gl_InstanceID <= 16);
        vec4 point = modelViewMatrix * instanceMatrix * vec4(position,1.);
        p = point.xyz;
        n = normalMatrix * mat3(instanceMatrix) * normal;
        gl_Position = projectionMatrix * point;
      }`,
    fragmentShader: `
      varying vec3 n,p;
      varying float silver;
      float strip(float x){return exp(-x*x);}
      void main(){
        vec3 normal = normalize(n);
        vec3 r = reflect(vec3(0.,0.,-1.),normal);
        float h = r.x*.8+r.y*.5+p.x*.18+p.y*.23;
        float soft = strip((h-.28)*2.)+.54*strip((h+.9)*3.);
        float key = strip((h-.32)*9.)+.52*strip((h+.78)*12.);
        float edge = pow(1.-abs(normal.z),2.);
        vec3 shadow = mix(vec3(.085,.012,.24),vec3(.09,.08,.14),silver);
        vec3 pigment = mix(vec3(.45,.19,.91),vec3(.8,.8,.86),silver);
        vec3 metal = shadow + pigment*soft + vec3(.55,.53,.7)*key;
        metal += vec3(.42,.24,.8)*edge + vec3(.27,.18,.65)*strip((r.z-.42)*3.);
        gl_FragColor = vec4(metal,1.);
      }`,
  });
  curve.geometry.scale(1, 1, 0.135);
  const blades = new InstancedMesh(curve.geometry, material, 31);
  blades.frustumCulled = false;
  scene.add(blades);
  const pose = new Object3D();

  function render(progress: number) {
    // Reconstruct build_studio.py at mid-scroll. Fold the fan on entry, open on exit.
    const turn = progress * 2 - 1;
    for (let i = 0; i < 31; i++) {
      const offset = i - 15;
      pose.position.z = offset * (0.177 - 0.062 * turn * turn);
      pose.rotation.z = ((i * 5.8 - 40 + turn * (offset * 4.6 + 55)) * Math.PI) / 180;
      pose.updateMatrix();
      blades.setMatrixAt(i, pose.matrix);
    }
    blades.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  const trigger = ScrollTrigger.create({
    trigger: stage,
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => render(self.progress),
  });
  const resize = new ResizeObserver(() => {
    const size = Math.min(960, Math.round(stage.clientWidth * window.devicePixelRatio));
    renderer.setSize(size, size, false);
    render(trigger.progress);
    if (!context.isContextLost() && !stage.contains(canvas)) stage.append(canvas);
  });
  resize.observe(stage);
  // Keep the trigger aligned after the services expand or collapse.
  const layout = new ResizeObserver(() => trigger.refresh());
  layout.observe(document.body);
  signal.addEventListener(
    "abort",
    () => {
      layout.disconnect();
      resize.disconnect();
      trigger.kill();
      canvas.remove();
      blades.dispose();
      material.dispose();
      curve.geometry.dispose();
      renderer.dispose();
    },
    { once: true },
  );
}
