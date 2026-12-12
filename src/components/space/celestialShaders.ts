/** Screen-facing spherical projection; longitude and lighting are in camera space. */
export const plateVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const earthFragment = `
  varying vec2 vUv;
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform sampler2D cloudMap;
  uniform float phase;
  const float pi = 3.14159265;
  void main() {
    vec2 xy = (vUv * 2.0 - 1.0) / 0.91;
    float radius = length(xy);
    vec3 sun = normalize(vec3(-0.81, 0.64, 0.04));
    float litEdge = clamp(dot(normalize(xy + 0.0001), sun.xy), 0.0, 1.0);
    vec3 air = mix(vec3(0.26,0.60,0.90), vec3(0.75,0.85,0.94), litEdge * 0.65);
    if (radius > 1.0) {
      float glow = exp(-(radius-1.0)*105.0) * (0.08 + 0.82*litEdge);
      gl_FragColor = vec4(air, glow * (1.0-smoothstep(1.04,1.09,radius)));
      return;
    }
    vec3 n = vec3(xy, sqrt(max(0.0, 1.0 - dot(xy,xy))));
    float tilt = -0.22;
    vec2 meridian = mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt)) * n.yz;
    vec2 coord = vec2(fract(0.69 + atan(n.x,meridian.y)/(2.0*pi) + phase*0.105),
                      0.5 + asin(clamp(meridian.x,-1.0,1.0))/pi);
    vec3 day = texture2D(dayMap,coord).rgb;
    vec3 night = texture2D(nightMap,coord).rgb;
    float cloud = texture2D(cloudMap,coord + vec2(phase*0.003,0.0)).r;
    float incidence = dot(n,sun);
    float diffuse = pow(max(0.0,incidence),0.60);
    vec3 terrain = mix(day * vec3(0.76,0.87,0.99), vec3(0.89,0.93,0.96), pow(cloud,0.85));
    vec3 col = terrain * (0.032+1.16*diffuse);
    float city = max(night.r - night.b*0.52,0.0);
    col += vec3(1.0,0.72,0.39)*pow(city,1.5)*0.78*(1.0-smoothstep(-0.22,0.20,incidence))*(1.0-cloud*0.66);
    col += vec3(0.017,0.026,0.048)*(1.0-diffuse);
    col += air * pow(1.0-n.z, 3.3) * (0.06 + litEdge*0.72);
    gl_FragColor = vec4(col,1.0);
  }
`;

// Two projected images of a disk approximate the bent light from its far side.
export const accretionFragment = `
  varying vec2 vUv;
  uniform float phase;
  float bands(float r, float a) {
    float drift = phase / (0.17+r*r);
    return 0.68 + 0.18*sin(r*277.0 + 1.9*sin(a*3.0+drift))
                + 0.11*sin(r*631.0 - a*5.0+drift);
  }
  void main() {
    vec2 p = (vUv-0.5)*2.0;
    p = mat2(0.985,-0.174,0.174,0.985)*p;
    float r = length(p);
    float a = atan(p.y,p.x);
    float disk = length(vec2(p.x,p.y*5.0));
    float band = smoothstep(0.185,0.27,disk)*exp(-max(0.0,disk-0.25)*4.7)
               * (1.0-smoothstep(0.72,1.0,disk));
    band *= bands(disk,a)*(p.y < 0.0 ? 1.0 : smoothstep(0.249,0.264,r));
    float arcR = length(vec2(p.x,p.y*(p.y>0.0 ? 1.0 : 1.55)));
    float arc = exp(-max(arcR-0.254,0.0)*29.0)*smoothstep(0.245,0.261,arcR)
              *bands(arcR*1.5,a)*smoothstep(0.014,0.14,abs(p.y));
    float light = (band+arc*0.89)*(0.92-0.43*p.x);
    float halo = 0.055*exp(-5.5*abs(disk-0.29))+0.055*exp(-12.0*abs(r-0.26));
    vec3 col = vec3(1.0,0.58,0.32)*light + vec3(0.52,0.35,0.34)*halo;
    col += vec3(0.45,0.65,0.82)*pow(max(light,0.0),2.8);
    // Deflect a sparse background star layer near the shadow.
    vec2 starUv = p * (1.0 - 0.053 / max(r*r,0.035)) * 44.0;
    vec2 cell = floor(starUv);
    float seed = fract(sin(dot(cell,vec2(27.43,79.12))) * 43758.545);
    vec2 starOffset = fract(starUv) - vec2(fract(seed*27.6),fract(seed*63.9));
    float star = step(0.976,seed)*exp(-dot(starOffset,starOffset)*110.0);
    star *= smoothstep(0.26,0.30,r)*(1.0-smoothstep(0.45,0.76,r))*0.62;
    col += vec3(0.78,0.85,1.0)*star;
    float alpha = max(1.0-smoothstep(0.246,0.26,r), clamp(light*1.85+halo*2.5+star,0.0,1.0));
    gl_FragColor = vec4(col/max(alpha,0.001), alpha);
  }
`;
