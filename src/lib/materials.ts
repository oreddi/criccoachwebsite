import * as THREE from 'three';

/*
  Scan look for the human body: one continuous see-through surface with a bright edge (fresnel)
  and faint moving scan lines. Works on skinned meshes. A depth-only copy is drawn first so only
  the front surface shows: the body reads as one solid human shape, not stacked transparent parts.
*/
export function scanMaterial(color: number, strength = 1) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { rim: { value: new THREE.Color(color) }, o: { value: strength }, tm: { value: 0 } },
    vertexShader: /* glsl */ `
      #include <common>
      #include <skinning_pars_vertex>
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){
        #include <skinbase_vertex>
        #include <beginnormal_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        #include <project_vertex>
        vN = normalize(transformedNormal);
        vV = -mvPosition.xyz;
        vY = (modelMatrix * vec4(transformed, 1.0)).y;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 rim; uniform float o; uniform float tm;
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
        float scan = 0.86 + 0.14 * sin(vY * 70.0 - tm * 3.0);
        float band = smoothstep(0.02, 0.0, abs(fract(vY * 0.35 - tm * 0.18) - 0.5) - 0.48);
        vec3 c = rim * (0.16 + f * 1.35) * scan + rim * band * 0.25;
        gl_FragColor = vec4(c * o, 1.0);
      }`,
  });
}

export const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false });
