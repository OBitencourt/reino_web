import { ShaderMaterial } from "three";

// A small analytic studio in view space. The reflection vector shifts the
// softboxes when the piece turns. Values are authored directly in sRGB.
export function studioMetal(violet: boolean) {
  return new ShaderMaterial({
    uniforms: { violet: { value: violet } },
    vertexShader: `
      varying vec3 vNormal, vPoint, vLocal;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        vPoint = p.xyz;
        vLocal = position;
        vNormal = normalMatrix * normal;
        gl_Position = projectionMatrix * p;
      }
    `,
    fragmentShader: `
      uniform bool violet;
      varying vec3 vNormal, vPoint, vLocal;

      float panel(float x, float width) {
        return exp(-pow(abs(x / width), 2.));
      }
      float grain(vec3 p) {
        p = fract(p * vec3(443.897, 441.423, 437.195));
        p += dot(p, p.yzx + 19.19);
        return fract((p.x + p.y) * p.z) - .5;
      }

      void main() {
        vec3 n = normalize(vNormal);
        vec3 r = reflect(vec3(0.,0.,-1.), n);
        float h = vPoint.y - vPoint.x * .38 + (r.y + .38) * 1.65;
        float key = panel(h - 1.85, 1.48);
        float fill = panel(h + 2.45, .92);
        float sheen = panel(h - .85, .55) + .58 * panel(h + 1.95, .38);
        vec3 face = violet
          ? vec3(.26,.018,.63) + vec3(.27,.165,.39)*key + vec3(.21,.08,.37)*fill
          : vec3(.415,.413,.48) + vec3(.54,.54,.51)*key + vec3(.48,.48,.46)*fill;
        face += sheen * (violet ? vec3(.15,.1,.08) : vec3(.17));

        float strip = r.x*.8 + r.y*.52 + vPoint.y*.22 - vPoint.x*.11;
        float soft = panel(strip-1.08,.23) + .6*panel(strip+.34,.2);
        float line = panel(strip-.55,.075) + panel(strip+.93,.13);
        vec3 side = violet ? vec3(.065,.004,.18) : vec3(.065,.063,.11);
        side += (soft + line*.42) * (violet ? vec3(.39,.14,.8) : vec3(.8,.79,.87));
        side += vec3(.34,.07,.87) * panel(r.y+.65,.32);

        vec3 color = mix(side, face, smoothstep(.57,.81,n.z));
        float rim = pow(1.-abs(n.z), 3.);
        color += vec3(.53,.3,1.) * rim;
        // Keep reflections intense on the bevel, but preserve pigment
        // across the broad face at the extremes of cursor rotation.
        float edge = 1. - smoothstep(.65,.76,n.z);
        color += vec3(.94,.88,1.) * panel(r.z-.24,.19) * (.58+soft) * edge;
        color += vec3(.13,.095,.16) * panel(r.x+.19,.16) * smoothstep(.8,1.,n.z);

        // Microtexture stays attached to the metal, even during assembly.
        color += grain(vLocal*91.) * (violet ? .081 : .059);
        gl_FragColor = vec4(color,1.);
      }
    `,
  });
}
