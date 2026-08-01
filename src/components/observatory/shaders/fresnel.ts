export const atmosphereVertexShader = `
varying vec3 vNormal;
varying vec3 vWorldPosition;

void main() {

    vec4 worldPosition = modelMatrix * vec4(position,1.0);

    vWorldPosition = worldPosition.xyz;

    vNormal = normalize(mat3(modelMatrix) * normal);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

export const atmosphereFragmentShader = `
varying vec3 vNormal;
varying vec3 vWorldPosition;

uniform vec3 glowColor;
uniform float intensity;

void main(){

    vec3 viewDirection = normalize(cameraPosition - vWorldPosition);

    float fresnel = pow(
        1.0 - max(dot(viewDirection, normalize(vNormal)),0.0),
        3.0
    );

    vec3 color = glowColor * fresnel * intensity;

    gl_FragColor = vec4(color, fresnel * 0.8);
}
`;