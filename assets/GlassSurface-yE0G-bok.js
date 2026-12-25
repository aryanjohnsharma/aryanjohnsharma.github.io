import{r as ot,j as It}from"./index-DLAl8LiN.js";const mt=16,Qe=8,Rn=84e5,dt=[1,0,0,1],An=[1,2,3,4],V=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),J=(t,e,n)=>t+(e-t)*n,ge=(t,e)=>[t[0]*e[0]+t[2]*e[1],t[1]*e[0]+t[3]*e[1],t[0]*e[2]+t[2]*e[3],t[1]*e[2]+t[3]*e[3]],Fs=t=>t.every((e,n)=>Math.abs(e-dt[n])<1e-5),ne=t=>{const e=t[0]*t[3]-t[1]*t[2]||1;return[t[3]/e,-t[1]/e,-t[2]/e,t[0]/e]},Bs=t=>[Math.cos(t),Math.sin(t),-Math.sin(t),Math.cos(t)],Ct=(t,e)=>({x:t.x-e,y:t.y-e,w:t.w+e*2,h:t.h+e*2}),le=(t,e)=>{const n=Math.max(t.x,e.x),s=Math.max(t.y,e.y);return{x:n,y:s,w:Math.min(t.x+t.w,e.x+e.w)-n,h:Math.min(t.y+t.h,e.y+e.h)-s}},ze=(t,e)=>{const n=Math.min(t.x,e.x),s=Math.min(t.y,e.y);return{x:n,y:s,w:Math.max(t.x+t.w,e.x+e.w)-n,h:Math.max(t.y+t.h,e.y+e.h)-s}},Ne=(t,e)=>t.x<e.x+e.w&&t.y<e.y+e.h&&t.x+t.w>e.x&&t.y+t.h>e.y,je=(t,e)=>t.x<=e.x+.5&&t.y<=e.y+.5&&t.x+t.w>=e.x+e.w-.5&&t.y+t.h>=e.y+e.h-.5,Ds=(t,e)=>Math.abs(t.x-e.x)+Math.abs(t.y-e.y)+Math.abs(t.w-e.w)+Math.abs(t.h-e.h)<.1,Yt=(t=0)=>({value:t,speed:0,target:t}),_s=(t,e,n,s)=>{const o=Math.max(1,Math.ceil(s/.004)),a=s/o;for(let r=0;r<o;r++)t.speed+=(e*(t.target-t.value)-n*t.speed)*a,t.value+=t.speed*a;return Math.abs(t.speed)>.002||Math.abs(t.target-t.value)>4e-4?!0:(t.value=t.target,t.speed=0,!1)},ho=(t,e,n)=>{const s=t;let o=!1;for(const[a,r]of Object.entries(e)){const i=typeof r=="number"?r-Number(s[a]??r):0,c=Math.abs(i)<.0015;s[a]=c?r:Number(r)-i*Math.exp(-n*15),o=o||!c}return o},bn=t=>Math.sqrt(Math.abs(t[0]*t[3]-t[1]*t[2]))||1,Ft=(t=1,e=1)=>Object.assign(document.createElement("canvas"),{width:t,height:e});let Ge=null;const mo=()=>{if(Ge!==null)return Ge;const t=Ft(4,4).getContext("2d",{willReadFrequently:!0});return t.fillStyle="rgb(60 143 90)",t.fillRect(0,0,4,4),Ge=t.getImageData(0,0,4,4).data.every((e,n)=>e===[60,143,90,255][n%4]),Ge},po=t=>{const e=Ft();return e.style.display="none",t.append(e),e},Ot=(t,e,n)=>t.width===e&&t.height===n?!1:(Object.assign(t,{width:e,height:n}),!0),Ns=`#version 300 es
in vec2 aPosition;
uniform vec2 uSize;
out vec2 vPos;
void main() {
  vPos = (aPosition * 0.5 + 0.5) * uSize;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,js=`#version 300 es
precision highp float;
in vec2 vPos;
uniform sampler2D uSource;
uniform vec2 uAxis;
uniform float uSigma;
uniform float uLod;
out vec4 outColor;
void main() {
  float size = dot(vec2(textureSize(uSource, int(uLod))), uAxis);
  float at = dot(vPos, uAxis) * size - 0.5;
  float first = floor(at);
  float ease = -0.5 / (uSigma * uSigma);
  int reach = int(ceil(uSigma * 1.6));
  float off = first - at - float(reach * 2);
  float a = exp(ease * off * off);
  float rise = exp(ease * (2.0 * off + 1.0));
  float curve = exp(2.0 * ease);
  vec4 color = vec4(0.0);
  float total = 0.0;
  for (int i = -reach; i <= reach; i++) {
    float texel = first + float(i * 2);
    float b = a * rise;
    rise *= curve;
    float weight = a + b;
    float spot = (texel + b / weight + 0.5) / size;
    color += textureLod(uSource, mix(vPos, vec2(spot), uAxis), uLod) * weight;
    total += weight;
    a = b * rise;
    rise *= curve;
  }
  outColor = color / total;
}`,$s=`#version 300 es
precision highp float;
in vec2 vPos;
uniform sampler2D uSource;
uniform mat3 uTone;
uniform float uShift;
uniform float uAlpha;
out vec4 outColor;
void main() {
  vec4 color = texture(uSource, vec2(vPos.x, 1.0 - vPos.y));
  outColor = vec4(clamp(uTone * color.rgb + uShift * color.a, 0.0, color.a), color.a) * uAlpha;
}`,Us=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform sampler2D uOther;
uniform float uAlpha;
out vec4 outColor;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  outColor = mix(texelFetch(uSource, at, 0), texelFetch(uOther, at, 0), uAlpha);
}`,qs=`#version 300 es
precision highp float;
uniform sampler2D uSource;
out vec4 outColor;
void main() {
  ivec2 size = textureSize(uSource, 0);
  vec4 most = vec4(0.0);
  float least = 1.0;
  for (int y = 0; y < size.y; y++) {
    for (int x = 0; x < size.x; x++) {
      vec4 color = texelFetch(uSource, ivec2(x, y), 0);
      most = max(most, color);
      least = min(least, color.a);
    }
  }
  bool blank = most.a < 0.001 || (most.r + most.g + most.b < 0.001 && least > 0.5);
  outColor = vec4(blank ? 0.0 : 1.0);
}`,Hs=`#version 300 es
precision highp float;
uniform sampler2D uPlate;
uniform vec4 uSpot[${mt}];
uniform float uLod;
out vec4 outColor;
void main() {
  vec4 spot = uSpot[int(gl_FragCoord.x)];
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    vec2 at = (vec2(i % 4, i / 4) + 0.5) / 4.0;
    sum += pow(textureLod(uPlate, spot.xy + spot.zw * at, uLod).rgb, vec3(2.2));
  }
  outColor = vec4(pow(sum / 16.0, vec3(1.0 / 2.2)), 1.0);
}`,go=`
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float swell(float s) {
  float up = clamp((s + 0.615) / 0.708, 0.0, 1.0);
  float down = clamp((s - 0.093) / 0.635, 0.0, 1.0);
  float fall = 1.0 - down * down;
  return up * up * fall * fall * fall * fall;
}

vec3 roundBox(vec2 p, vec2 halfSize, float radius) {
  float limit = min(halfSize.x, halfSize.y);
  float r = min(radius, limit);
  vec2 side = vec2(p.x < 0.0 ? -1.0 : 1.0, p.y < 0.0 ? -1.0 : 1.0);
  vec2 q = abs(p) - halfSize + r;
  vec2 room = clamp((halfSize - r) / max(r * 0.528, 0.001), 0.0, 1.0);
  float dent = r * 0.018;
  if (q.x > 0.0 && q.y > 0.0) {
    float l = length(q);
    vec2 g = q / l;
    vec2 s = g * (1.0 + g * g / 6.0);
    return vec3(l - r + dent * (swell(s.x) * room.x + swell(s.y) * room.y), g * side);
  }
  float a = max(q.x, q.y);
  float k = clamp(-a, 0.001, limit * 0.6);
  float t = max(k - abs(q.x - q.y), 0.0) / k;
  float w = 0.5 * t * t;
  vec2 g = q.x > q.y ? vec2(1.0 - w, w) : vec2(w, 1.0 - w);
  float bulge = q.x > q.y ? swell(q.y / max(r, 0.001)) * room.y : swell(q.x / max(r, 0.001)) * room.x;
  return vec3(a + t * t * t * k / 6.0 - r + dent * bulge, normalize(g) * side);
}

float bendAt(float inside, float bevel, float amount) {
  float u = 1.0 - clamp(inside / bevel, 0.0, 1.0);
  return amount * (1.0 - sqrt(max(1.0 - u * u, 0.0)));
}

vec3 vivid(vec3 color, float amount) {
  return mix(vec3(dot(color, LUMA)), color, amount);
}

float below(float x) {
  return 1.0 / (1.0 + exp(-1.7 * x));
}

vec3 glint(vec3 color, float clear) {
  return clamp(mix(vivid(color, 1.176) * 0.9116 + 0.1471, vivid(color, 1.052) * 1.2665 + 0.2, clear), 0.0, 1.0);
}

float gleam(float depth, float along, float scale) {
  float a = degrees(acos(min(abs(along), 1.0)));
  float near = max(1.0 - a / 80.0, 0.0);
  float far = max(1.0 - a / 52.0, 0.0);
  float sharp = 1.57 * exp(-1.35 * depth) * clamp((1.0 - depth) * scale + 0.5, 0.0, 1.0);
  float soft = 0.4 * pow(max(1.0 - depth / 8.0, 0.0), 2.6);
  return sharp * near * (0.82 + 0.18 * near * near * near) + soft * far;
}

vec3 lamp(vec3 color, float wash, float spot) {
  return mix(mix(color, vivid(color, 1.2) + 0.05, wash), vec3(1.0), spot);
}
`,Gs=`
vec4 spline(sampler2D map, vec2 uv, float lod) {
  vec2 size = vec2(textureSize(map, int(lod)));
  vec2 p = uv * size - 0.5;
  vec2 f = fract(p);
  p -= f;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 a = w0 + w1;
  vec2 b = w2 + w3;
  vec2 u = (p - 0.5 + w1 / a) / size;
  vec2 v = (p + 1.5 + w3 / b) / size;
  return (textureLod(map, vec2(u.x, u.y), lod) * a.x + textureLod(map, vec2(v.x, u.y), lod) * b.x) * a.y +
    (textureLod(map, vec2(u.x, v.y), lod) * a.x + textureLod(map, vec2(v.x, v.y), lod) * b.x) * b.y;
}
`,Xs=`#version 300 es
precision highp float;
in vec2 vPos;
uniform vec2 uSize;
uniform float uScale;
uniform float uLive;
uniform sampler2D uPlate;
uniform sampler2D uFrosted;
uniform sampler2D uHalf;
uniform sampler2D uFill;
uniform sampler2D uShape;
uniform vec4 uPlateRect;
uniform mat2 uPage;
uniform vec2 uPageOrigin;
uniform vec4 uShapeRect;
uniform int uCount;
uniform int uNear[${mt}];
uniform float uPlain;
uniform vec4 uBox[${mt}];
uniform vec4 uFlex[${mt}];
uniform vec4 uForm[${mt}];
uniform vec4 uMood[${mt}];
uniform vec4 uTint[${mt}];
uniform vec4 uDeep[${mt}];
uniform vec4 uTouch[${mt}];
uniform vec4 uEcho[${mt}];
uniform vec4 uLamp[${mt}];
uniform float uMerge;
uniform float uDensity;
uniform float uZoom;
uniform float uDispersion;
uniform float uHaze;
uniform vec2 uFrost;
uniform float uSaturation;
uniform float uBrightness;
uniform float uShine;
uniform float uShadow;
uniform vec2 uLight;
out vec4 outColor;
${go}${Gs}
float traced(vec2 q, vec2 halfSize) {
  return spline(uShape, q / (2.0 * halfSize * uShapeRect.xy) + 0.5, 0.0).r * 2.0 * halfSize.x;
}

vec3 pieceField(int i, vec2 p) {
  vec4 box = uBox[i];
  vec4 flex = uFlex[i];
  vec2 d = p - box.xy;
  vec2 q = vec2(flex.x * d.x + flex.z * d.y, flex.y * d.x + flex.w * d.y);
  if (uShapeRect.z > 0.0) {
    vec2 e = vec2(1.0, 0.0);
    vec2 g = vec2(traced(q + e.xy, box.zw) - traced(q - e.xy, box.zw), traced(q + e.yx, box.zw) - traced(q - e.yx, box.zw)) * -0.5;
    return vec3(-traced(q, box.zw), flex.x * g.x + flex.y * g.y, flex.z * g.x + flex.w * g.y) / sqrt(max(abs(flex.x * flex.w - flex.y * flex.z), 0.0001));
  }
  vec3 f = roundBox(q, box.zw, uForm[i].x);
  vec2 g = vec2(flex.x * f.y + flex.y * f.z, flex.z * f.y + flex.w * f.z);
  float k = max(length(g), 0.001);
  return vec3(f.x / k, g / k);
}

float spotAt(vec2 at, vec4 touch) {
  vec2 away = at - touch.xy;
  return touch.w * exp(-dot(away, away) / (2.5 * touch.z * touch.z));
}

vec2 localAt(int i, vec2 p) {
  vec4 flex = uFlex[i];
  vec2 d = p - uBox[i].xy;
  return vec2(flex.x * d.x + flex.z * d.y, flex.y * d.x + flex.w * d.y);
}

float outside(vec2 q, vec2 halfSize) {
  vec2 off = abs(q) - halfSize;
  return max(off.x, off.y);
}

float fallAt(vec2 p) {
  float fall = 1e4;
  for (int n = 0; n < uCount; n++) {
    int i = uNear[n];
    vec2 halfSize = uBox[i].zw;
    vec2 q = localAt(i, p);
    if (outside(q, halfSize) > 72.0) continue;
    float gap = roundBox(q, halfSize, uForm[i].x).x;
    if (uShapeRect.z > 0.0) {
      gap = 0.0;
      for (int k = 0; k < 12; k++) {
        vec2 at = q + vec2(cos(float(k) * 2.4), sin(float(k) * 2.4)) * sqrt(float(k) + 0.5) * 3.2;
        gap -= textureLod(uShape, at / (2.0 * halfSize * uShapeRect.xy) + 0.5, 0.0).r * halfSize.x / 6.0;
      }
    }
    fall = min(fall, gap);
  }
  return fall;
}

vec2 toPlate(vec2 p) {
  return (uPage * p + uPageOrigin - uPlateRect.xy) / uPlateRect.zw;
}

vec3 haloAt(vec2 p, float radius) {
  float lod = clamp(floor(log2(max(radius * uDensity, 1.0))), 0.0, 7.0);
  return spline(uPlate, clamp(toPlate(p), 0.0, 1.0), lod).rgb;
}

vec3 stain(vec3 color, vec3 light, vec4 deep) {
  return clamp(mix(deep.rgb, light, mix(vec3(dot(color, LUMA)), color, deep.a)), 0.0, 1.0);
}

float grain(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec2 p = vec2(vPos.x, uSize.y - vPos.y);
  vec3 field = vec3(1e4, 0.0, 0.0);
  vec2 center = vec2(0.0);
  vec4 tint = vec4(0.0);
  vec4 deep = vec4(0.0);
  vec3 form = vec3(0.0);
  vec4 mood = vec4(0.0);
  float wash = 0.0;
  float spot = 0.0;
  float mass = 0.0;
  float reach = max(uMerge * 3.0, 0.001);
  float beyond = 1e4;
  int nearest = uNear[0];
  for (int n = 0; n < uCount; n++) {
    int i = uNear[n];
    float apart = outside(localAt(i, p), uBox[i].zw);
    if (apart > max(uMerge * 6.0, 16.0)) {
      if (apart < beyond) nearest = i;
      beyond = min(beyond, apart);
      continue;
    }
    vec3 f = pieceField(i, p);
    float gap = max(reach - abs(field.x - f.x), 0.0) / reach;
    float w = 0.5 * gap * gap;
    bool first = f.x < field.x;
    float d = min(f.x, field.x) - gap * gap * gap * reach / 6.0;
    vec2 g = first ? mix(f.yz, field.yz, w) : mix(field.yz, f.yz, w);
    field = vec3(d, g);
    float share = exp(-max(f.x, 0.0) / max(uMerge * 0.5, 1.0)) * smoothstep(0.0, 0.05, uForm[i].y) + 1e-5;
    if (uLamp[i].x + uTouch[i].w + uEcho[i].w > 0.0) {
      vec2 d = p - uBox[i].xy;
      vec2 at = vec2(uFlex[i].x * d.x + uFlex[i].z * d.y, uFlex[i].y * d.x + uFlex[i].w * d.y);
      float own = clamp(1.0 - f.x * uScale, 0.0, 1.0);
      if (uLamp[i].z > 0.0) {
        vec2 lit = vec2(uLamp[i].y, uBox[i].w);
        float past = roundBox(at + vec2(uBox[i].z - lit.x, 0.0), lit, uForm[i].x).x;
        own *= 1.0 - smoothstep(-0.5, 0.5, past / uLamp[i].z);
      }
      wash = max(wash, uLamp[i].x * own);
      spot = max(spot, min(spotAt(at, uTouch[i]) + spotAt(at, uEcho[i]), 1.0) * own);
    }
    center += uBox[i].xy * share;
    tint += vec4(uTint[i].rgb * uTint[i].a, uTint[i].a) * share;
    deep += uDeep[i] * uTint[i].a * share;
    form += uForm[i].yzw * share;
    mood += uMood[i] * share;
    mass += share;
  }
  if (mass == 0.0) {
    mass = 1.0;
    form = uForm[nearest].yzw;
    mood = uMood[nearest];
  }
  center /= mass;
  tint /= mass;
  deep /= mass;
  form /= mass;
  mood /= mass;
  if (tint.a > 0.0) {
    tint.rgb /= tint.a;
    deep /= tint.a;
  }

  float presence = form.x;
  float veil = mood.x * presence;
  float shade = mood.y;
  float bulk = clamp((mood.z - 64.0) / 96.0, 0.0, 1.0);
  float edge = field.x * uScale;
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  float side = field.y * uLight.y - field.z * uLight.x;
  side *= side;

  vec4 ground = vec4(0.0);
  if (cover < 1.0) {
    if (uShadow > 0.0) {
      float weight = 0.6 * uShadow * veil * mix(0.04, mix(0.4, 0.6, shade), bulk);
      float dropped = max(uShadow * 2.0 - 1.0, 0.0) * mix(0.3, 0.45, shade) * presence;
      float fall = fallAt(p - vec2(0.0, 8.0));
      ground.a = weight * (1.0 - below(fall / mix(2.83, 17.0, bulk))) + dropped * (1.0 - below(fall / mix(9.0, 17.0, bulk)));
      ground.a = min(ground.a, 1.0);
    }
    float rim = clamp(0.5 - edge + 0.5333 * uScale, 0.0, 1.0);
    if (rim > 0.0) {
      float dark = side * smoothstep(0.04, 0.22, side);
      float light = 0.312 + 0.688 * side * (1.1 - 0.1 * side);
      float weight = 0.9 * mix(light, dark, max(shade, 1.0 - mood.x)) * min(uShine, 1.0);
      vec3 page = uLive > 0.5 ? textureLod(uPlate, toPlate(p), 0.0).rgb : vec3(0.5);
      vec3 line = page * (0.0943 + 0.6077 * page) * (1.0 - ground.a);
      float soak = tint.a * (1.0 - shade);
      line = mix(line, stain(mix(page, line, weight), tint.rgb, deep), soak);
      weight = rim * mix(weight, 1.0, soak) * presence;
      ground = vec4(line, 1.0) * weight + ground * (1.0 - weight);
    }
  }

  if (cover <= 0.0) {
    outColor = ground;
    return;
  }

  float inside = max(-field.x, 0.0);
  float lip = clamp(1.0 - inside, 0.0, 1.0);
  float zoom = mix(1.0, uZoom, presence);
  float amount = form.z * presence;
  float shifted = bendAt(inside, form.y, amount);
  float change = bendAt(inside + 1.0 / uScale, form.y, amount) - shifted;
  vec2 shift = -field.yz * shifted;
  vec2 from = center + (p - center) / zoom;
  vec2 uv = toPlate(from);
  vec2 bend = uPage * shift / zoom / uPlateRect.zw;
  float mist = 4.75 * uFrost.x;
  float blur = 1.0 + lip * mist * 0.6 * uScale;
  vec2 dx = uPage * (vec2(1.0 / uScale, 0.0) + field.yz * field.y * change) * blur / zoom / uPlateRect.zw;
  vec2 dy = uPage * (vec2(0.0, -1.0 / uScale) - field.yz * field.z * change) * blur / zoom / uPlateRect.zw;
  vec4 glass = vec4(mix(vec3(0.94), vec3(0.1), shade), 0.0);

  if (uLive > 0.5) {
    vec3 body = vec3(0.0);
    float haze = 0.0;
    if (uHaze > 0.0) {
      float deep = clamp((inside - 1.0) / max(mood.z * 0.5 - 1.0, 1.0), 0.0, 1.0);
      float level = mix(1.43, 7.6 * bulk, veil) * uFrost.x * mix(0.5, 1.0, deep);
      haze = clamp((level * level + uFrost.y * uFrost.y) / (uHaze * uHaze), 0.0, 1.0) * presence;
    }
    if (haze < 0.25 && uPlain > 0.5 && shifted == 0.0 && change == 0.0 && lip == 0.0) {
      body = textureLod(uPlate, uv, 0.0).rgb;
    } else if (haze < 0.25) {
      int taps = uDispersion > 0.0 ? 7 : 1;
      vec3 total = vec3(0.0);
      for (int i = 0; i < taps; i++) {
        float k = taps > 1 ? float(i) - 3.0 : 0.0;
        vec3 weight = taps > 1 ? vec3(max(-k, 0.0) / 6.0, (3.0 - abs(k)) / 9.0, max(k, 0.0) / 6.0) : vec3(1.0);
        body += textureGrad(uPlate, uv + bend * (1.0 + k * 0.08 * uDispersion), dx, dy).rgb * weight;
        total += weight;
      }
      body /= total;
    }
    if (haze > 0.0) {
      float split = 0.24 * uDispersion;
      vec3 mild = vec3(0.0);
      if (haze < 1.0) mild = spline(uHalf, uv + bend, 0.0).rgb;
      if (split > 0.0 && haze < 1.0) {
        mild.r = spline(uHalf, uv + bend * (1.0 - split), 0.0).r;
        mild.b = spline(uHalf, uv + bend * (1.0 + split), 0.0).b;
      }
      if (haze < 0.25) body = mix(body, mild, haze * 4.0);
      else body = mix(mild, spline(uFrosted, uv + bend, 0.0).rgb, (haze - 0.25) / 0.75);
    }
    if (lip > 0.0 && veil > 0.0) {
      float far = bendAt(inside, 16.0 + 16.0 * bulk, 16.0 + 24.0 * bulk);
      body = mix(body, haloAt(p + field.yz * far, mist), 0.6 * lip * veil);
    }
    float fog = uFrost.x * veil;
    if (fog > 0.0) {
      vec3 fill = spline(uFill, uv, 0.0).rgb;
      body = mix(body, fill, 0.5 * fog);
      body = mix(body, mix(max(body, fill), min(body, fill), shade), 0.9 * fog);
    }
    float luma = dot(body, LUMA);
    float cap = mix(1.0, mix(0.94, mix(0.6, 0.35, clamp(bulk * 2.4, 0.0, 1.0)), shade), veil);
    float dim = 1.0 - (1.0 - cap) * luma;
    body = vec3(dim * luma) + pow(dim, 0.77) * (body - luma);
    luma *= dim;
    float white = mix(1.08, mix(1.03, 1.125, shade), veil);
    float black = mix(0.125, mix(0.4, 0.125, shade), veil);
    float keen = mix(1.06, mix(1.2, 1.3, shade), veil) * uSaturation;
    body = clamp(vec3(mix(black, white, luma)) + keen * (body - luma), 0.0, 1.0);
    body = mix(body, vec3(1.0), 0.2 * veil * (1.0 - shade));
    if (bulk > 0.0 && veil > 0.0) {
      float spread = 0.35 * mood.z;
      vec3 wide = haloAt(p + field.yz * bendAt(inside, spread, spread), 1.95 * spread);
      float glow = dot(wide, LUMA);
      vec3 bleed = vec3(mix(mix(0.9, 0.125, shade), mix(1.0, 0.5, shade), glow)) + mix(1.2, 1.0, shade) * (wide - glow);
      float drift = mix(dot(body, LUMA), 1.0 - dot(body, LUMA), shade);
      drift *= drift;
      body = mix(body, bleed, mix(0.5, 0.8, shade) * bulk * veil * drift * drift);
    }
    glass = vec4(body * uBrightness, 1.0);
  } else glass = vec4(glass.rgb, 1.0) * mix(0.16, 0.5, veil);

  float dip = inside + 8.0 * field.z;
  if (dip < 30.0) glass.rgb *= 1.0 - 0.06 * veil * (below(dip / 5.0) - below((dip - 4.0) / 5.0));
  if (tint.a > 0.0) glass = mix(glass, vec4(stain(glass.rgb, tint.rgb, deep), 1.0), tint.a * presence);
  glass = mix(glass, vec4(mix(vec3(0.97), vec3(0.11), shade), 1.0), mood.w * presence);
  glass.rgb = min(glass.rgb, 1.0);
  if (inside < 8.0) {
    float lit = gleam(inside, dot(field.yz, uLight), uScale) * uShine * presence;
    glass.rgb = clamp(glass.rgb + lit * (glint(glass.rgb, 1.0 - veil) - glass.rgb), 0.0, 1.0);
  }
  if (wash + spot > 0.0) glass.rgb = clamp(lamp(glass.rgb, wash, spot), 0.0, 1.0);
  glass.rgb += (grain(gl_FragCoord.xy) - 0.5) / 255.0 * glass.a;

  glass = vec4(clamp(glass.rgb, 0.0, 1.0), glass.a) * cover * smoothstep(0.0, 0.35, presence);
  outColor = glass + ground * (1.0 - glass.a);
}`,Ws=`#version 300 es
precision highp float;
in vec2 vPos;
uniform vec2 uSize;
uniform float uScale;
uniform float uLive;
uniform vec2 uOrigin;
uniform sampler2D uPlate;
uniform sampler2D uPrint;
uniform sampler2D uInk;
uniform vec4 uPlateRect;
uniform mat2 uPage;
uniform vec2 uPageOrigin;
uniform vec4 uPrintRect;
uniform vec4 uInkRect;
uniform vec2 uHalf;
uniform vec2 uCenter;
uniform vec4 uBack;
uniform vec2 uHome;
uniform vec4 uTurn;
uniform vec4 uGrid;
uniform vec4 uItems[${Qe}];
uniform int uCount;
uniform vec4 uWarp;
uniform vec4 uBody;
uniform vec4 uReach;
uniform vec2 uSlant;
uniform vec4 uShell;
uniform vec4 uPill;
uniform vec4 uRest;
uniform vec4 uDrop;
uniform float uInkRow;
uniform float uFine;
uniform float uShine;
uniform vec2 uRim;
uniform vec2 uLight;
out vec4 outColor;
${go}
vec2 turn(vec4 m, vec2 v) {
  return vec2(m.x * v.x + m.z * v.y, m.y * v.x + m.w * v.y);
}

vec4 printAt(vec2 h) {
  vec2 uv = (h - uPrintRect.xy) / uPrintRect.zw;
  vec2 gap = abs(uv - 0.5);
  if (max(gap.x, gap.y) > 0.5) return vec4(0.0);
  return textureLod(uPrint, vec2(uv.x, 1.0 - uv.y), 0.0);
}

vec4 inkAt(vec2 b, float row) {
  vec2 uv = (b - uInkRect.xy) / uInkRect.zw;
  vec2 gap = abs(uv - 0.5);
  if (max(gap.x, gap.y) > 0.5) return vec4(0.0);
  return textureLod(uInk, vec2(uv.x, (uv.y + row) * uInkRow), 0.0);
}

vec3 behind(vec2 q, float bare) {
  vec2 h = uHome + turn(uTurn, q);
  vec4 glass = printAt(h);
  vec3 page = vec3(0.0);
  if (glass.a < 0.999 && uLive > 0.5) {
    vec2 uv = (uPage * h + uPageOrigin - uPlateRect.xy) / uPlateRect.zw;
    page = textureLod(uPlate, uv, 0.0).rgb;
  }
  vec3 color = glass.rgb + page * (1.0 - glass.a);
  if (bare <= 0.0) return color;
  vec4 ink = inkAt(uGrid.xy + uGrid.zw * q, uReach.w) * bare;
  return ink.rgb + color * (1.0 - ink.a);
}

vec4 copyAt(vec2 q) {
  vec2 b = uGrid.xy + uGrid.zw * q;
  vec4 item = vec4(b, 1e4, 1e4);
  float least = 1e9;
  for (int i = 0; i < uCount; i++) {
    float gap = distance(b, uItems[i].xy);
    if (gap >= least) continue;
    least = gap;
    item = uItems[i];
  }
  vec2 off = (b - item.xy) / uWarp.w;
  if (abs(off.x) > item.z || abs(off.y) > item.w) return vec4(0.0);
  return inkAt(item.xy + off, 0.0);
}

vec3 pillOf(vec3 color) {
  vec3 light = vec3(
    dot(color, vec3(1.185, -0.0502, -0.005)),
    dot(color, vec3(-0.0149, 1.15, -0.0051)),
    dot(color, vec3(-0.0149, -0.05, 1.195))
  ) - 0.2;
  vec3 dark = vec3(
    dot(color, vec3(1.13, -0.2361, -0.0237)),
    dot(color, vec3(-0.0701, 0.964, -0.0238)),
    dot(color, vec3(-0.0702, -0.236, 1.176))
  ) - 0.07;
  return clamp(mix(light, dark, uShell.w), 0.0, 1.0);
}

vec3 restAt(vec2 q) {
  if (uRest.y < 0.5) return uPill.rgb;
  vec3 sum = behind(q, uShell.z) * 0.2;
  for (int i = 0; i < 12; i++) {
    float reach = sqrt((float(i) + 0.5) / 12.0);
    float a = float(i) * 2.39996;
    vec2 at = q + vec2(cos(a), sin(a)) * reach * uRest.z * 2.0;
    sum += behind(clamp(at, -uHalf, uHalf), uShell.z) * 0.8 / 12.0;
  }
  return pillOf(sum);
}

vec3 alive(vec3 tone, vec3 under) {
  float high = max(max(tone.r, tone.g), max(tone.b, 0.001));
  float low = min(min(tone.r, tone.g), tone.b);
  float range = high - low;
  float middle = dot(tone, vec3(1.0)) - high - low;
  float turnOf = range > 0.001 ? (middle - low) / range : 0.0;
  float own = 0.5 * low / high;
  vec3 gone = 1.0 - under;
  vec3 rest = 1.0 - tone;
  float still = 1.0 - turnOf;
  float dim = (0.188 - 0.036 * still * still) * dot(gone, rest) / max(dot(rest, vec3(1.0)), 0.001);
  float lift = (0.682 - 0.16 * turnOf) * range / (high * high) * dot(under, tone) / max(dot(tone, vec3(1.0)), 0.001);
  return clamp(mix(tone - dim * (1.0 + tone) - own * gone, tone + lift + own * under, uShell.w), 0.0, 1.0);
}

vec2 leaning(vec3 f, vec2 q) {
  vec2 out2 = q / uHalf;
  return normalize(mix(f.yz, out2 / max(length(out2), 0.001), 0.5));
}

float ringAt(vec2 q) {
  float lift = uBody.w;
  float blur = 1.0 + 2.0 * lift;
  float dip = -roundBox(q - vec2(0.0, 8.0 * lift), uHalf, uHalf.y).x;
  return uShell.x * lift * (below(dip / blur) - below((dip - 4.0 * lift) / blur));
}

float fallAt(vec2 q) {
  float lift = uBody.w;
  if (lift <= 0.0) return 0.0;
  float dip = -roundBox(q - vec2(0.0, 7.0 * lift), uHalf, uHalf.y).x;
  return 0.06 * lift * (1.0 - below(dip / (3.0 * lift)));
}

float outline(float edge) {
  float gap = uRim.x * uBody.w - edge;
  float band = clamp(0.5 + edge * uFine, 0.0, 1.0) - clamp(0.5 - gap * uFine, 0.0, 1.0);
  return band * (1.0 - uRim.y * clamp(gap / max(uBody.w, 0.01), 0.0, 1.0));
}

vec3 shade(vec3 color, vec2 n) {
  float side = sqrt(max(1.0 - pow(dot(n, uLight), 2.0), 0.0));
  float weight = min(uShine, 1.0) * (0.8 + 0.2 * uBody.w) * (1.0 + 1.06 * max(side - 0.5, 0.0));
  return color * (1.0 - weight * (0.6 - 0.4 * color));
}

vec3 whole(vec2 q, vec3 rest) {
  vec3 f = roundBox(q, uHalf, uHalf.y);
  float inside = max(-f.x, 0.0);
  float within = clamp(0.5 - f.x * uFine, 0.0, 1.0);
  vec3 color = rest;
  if (within > 0.0) {
    vec2 a = q - f.yz * bendAt(inside, uBody.y, uBody.x);
    vec3 g = roundBox(a, uHalf, uHalf.y);
    vec2 b = a + leaning(g, a) * bendAt(max(-g.x, 0.0), uWarp.y, uWarp.x);
    color = behind(b, max(uShell.z, clamp(0.5 + roundBox(b, uHalf, uHalf.y).x * uFine, 0.0, 1.0)));
    if (uRest.y > 0.5) color = mix(color, pillOf(color), uRest.x);
    color = mix(color, rest, uRest.x * mix(uPill.a, 1.0, uRest.y));
    color = mix(color, vec3(1.0), uShell.y);
  }
  float solid = max(within, uRest.x * uPill.a * (1.0 - uRest.y));
  if (solid < 1.0) color = mix(behind(q, 1.0), color, solid);
  color *= 1.0 - ringAt(q);
  color = mix(color, shade(color, f.yz), outline(f.x));
  if (within <= 0.0) return color;
  vec2 b = q - f.yz * bendAt(inside, uReach.y, uReach.x);
  float fall = fallAt(b) * within;
  if (uShell.z > 0.5) return color * (1.0 - fall);
  vec3 h = roundBox(b, uHalf, uHalf.y);
  vec4 ink = copyAt(b - leaning(h, b) * bendAt(max(-h.x, 0.0), uReach.z, uWarp.z)) * within;
  if (ink.a > 0.0) {
    if (uRest.w > 0.5) ink.rgb = alive(min(ink.rgb / ink.a, 1.0), color) * ink.a;
    color = ink.rgb + color * (1.0 - ink.a);
  }
  return color * (1.0 - fall);
}

void main() {
  vec2 p = uOrigin + vec2(vPos.x, uSize.y - vPos.y);
  vec2 q = turn(uBack, p - uCenter);
  vec3 f = roundBox(q, uHalf, uHalf.y);
  float cover = clamp(0.5 - f.x * uFine, 0.0, 1.0);
  float lift = uBody.w;
  vec4 ground = vec4(0.0);
  if (cover < 1.0 && uDrop.x > 0.0) {
    ground.a = uDrop.x * below(-roundBox(q - vec2(0.0, uDrop.z), uHalf, uHalf.y).x / uDrop.y);
  }
  if (cover < 1.0 && lift > 0.0) {
    ground.a = max(ground.a, ringAt(q));
    float weight = outline(f.x);
    if (weight > 0.0) {
      ground = vec4(shade(behind(q, 1.0) * (1.0 - ground.a), f.yz), 1.0) * weight + ground * (1.0 - weight);
    }
  }
  if (cover <= 0.0) {
    outColor = ground;
    return;
  }

  float inside = max(-f.x, 0.0);
  vec3 rest = uRest.x > 0.0 ? restAt(q) : vec3(0.0);
  vec3 color = whole(q, rest);
  float split = lift * clamp(1.0 - inside / (uReach.x + 0.45), 0.0, 1.0);
  if (split > 0.0 && uBody.z > 0.0) {
    vec2 slide = vec2(1.1415 * dot(f.zy, uSlant), dot(f.yz, vec2(uSlant.x, -uSlant.y)) / 1.1415) * uBody.z;
    vec3 fan = vec3(0.0, color.g / 3.0, 0.0);
    for (int i = -3; i <= 3; i++) {
      if (i == 0) continue;
      float k = float(i);
      fan += whole(q + slide * k / 3.0, rest) * vec3(max(k, 0.0) / 6.0, (3.0 - abs(k)) / 9.0, max(-k, 0.0) / 6.0);
    }
    color = mix(color, fan, split);
  }

  float shine = gleam(inside, dot(f.yz, uLight), uFine) * uShine * lift * lift;
  color = min(color, 1.0);
  color = clamp(color + shine * (glint(color, 0.0) - color), 0.0, 1.0);
  outColor = vec4(color, 1.0) * cover + ground * (1.0 - cover);
}`,Gn=/^-?[\d.]+px$/,xo=["Top","Right","Bottom","Left"],Ys=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"],Ks=["color","fill","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","fill-opacity","stroke-opacity","fill-rule","stop-color","stop-opacity","display"],Vs={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"},X=t=>parseFloat(t||"")||0,pt=(t,e)=>{if(!t.startsWith("calc"))return t.endsWith("%")?X(t)/100*e:X(t);let n=0;for(const[,s,o,a]of t.matchAll(/([-+]?)\s*([\d.]+)(px|%)/g))n+=Number(s+o)*(a==="%"?e/100:1);return n},zt=t=>!t||t==="transparent"||/^rgba\(.*, 0\)$/.test(t)||/\/ 0\)$/.test(t),me=(t,e)=>t.getPropertyValue(e)||t.getPropertyValue(`-webkit-${e}`),wn=t=>(t.webkitBackgroundClip||t.backgroundClip)==="text",Rt=(t,e=",")=>{const n=[];let s=0,o=0;for(let a=0;a<t.length;a++){const r=t[a];if(r==='"'){do a=t.indexOf('"',a+1);while(t[a-1]==="\\");if(a<0)break}else r==="("?s++:r===")"?s--:r===e&&!s&&(n.push(t.slice(o,a).trim()),o=a+1)}return n.push(t.slice(o).trim()),n.filter(Boolean)},an=t=>{const e=Rt(t," ");for(;e.length<2;)e.push("50%");return(/top|bottom/.test(e[0])||/left|right/.test(e[1]))&&e.reverse(),e.map(n=>Vs[n]||n)},ye=new Map,vo=t=>{try{return new URL(t,location.href).origin===location.origin}catch{return!0}},bo=(t,e)=>{const n={image:new Image,ready:!1,failed:!1},{image:s}=n,o=a=>()=>{n[a]=!0,Xt.loads++,v.pages.forEach(r=>(!e||r.root.contains(e))&&pe(r,[e||r.root]))};return/^https?:/.test(t)&&!vo(t)&&(s.crossOrigin="anonymous"),s.onload=o("ready"),s.onerror=o("failed"),s.src=t,n},Tn=t=>{const e=ye.get(t)||bo(t);return ye.delete(t),ye.set(t,e),ye.size>80&&ye.delete(ye.keys().next().value),e},Ze=t=>{const e=t.currentSrc||t.src;return!e||/^(data|blob):/.test(e)||t.crossOrigin!==null||vo(e)},Je=new WeakMap,Xn=new Map,wo=(t,e)=>{const n=Xn.get(e)||Ft(128,128).getContext("2d",{willReadFrequently:e});return Xn.set(e,n),n.globalCompositeOperation="copy",n.imageSmoothingQuality="medium",n.drawImage(t,0,0,128,128),n},Wn=t=>{const{data:e}=wo(t,!0).getImageData(0,0,128,128),n=(o,a)=>a%4<3&&o>0,s=(o,a)=>a%4===3&&o<128;return e.some(n)||e.some(s)&&e.some(o=>o>0)},Qs=()=>"mozInnerScreenX"in window,Zs=t=>{var n;if(t.getContext("2d"))return!0;const e=t.getContext("webgl2")||t.getContext("webgl");return!!((n=e==null?void 0:e.getContextAttributes())!=null&&n.preserveDrawingBuffer)},Js=()=>{const[t,e]=[0,1].map(()=>Ft().getContext("2d"));return{kept:t,fresh:e,known:!1,lasting:!1,turn:0,due:0}},yo=(t,e)=>{const n=Je.get(t)||Js();if(Je.set(t,n),n.lasting||n.turn===v.turn)return;n.turn=v.turn;const s=Math.min(1,Math.sqrt(Rn/(t.width*t.height))),o=Math.max(1,Math.round(t.width*s)),a=Math.max(1,Math.round(t.height*s)),r=()=>Object.assign(n,{kept:n.fresh,fresh:n.kept});Ot(n.fresh.canvas,o,a)&&(n.fresh.drawImage(n.kept.canvas,0,0,o,a),r(),Ot(n.fresh.canvas,o,a));try{if(Object.assign(n.fresh,{globalCompositeOperation:"copy",imageSmoothingEnabled:!0}),n.fresh.drawImage(t,0,0,o,a),e&&!Qs()?e.develop(n,wo(n.fresh.canvas,!1).canvas):Wn(n.fresh.canvas)&&r(),n.known||performance.now()<n.due||(n.due=performance.now()+250,!Wn(n.kept.canvas)))return;Object.assign(n,{known:!0,lasting:Zs(t)})}catch{n.lasting=!0}n.lasting&&[n.kept,n.fresh].forEach(({canvas:i})=>Ot(i,1,1))},ta=t=>{if(!t.width||!t.height)return null;cn(t)||yo(t,v.stage);const e=Je.get(t);return e&&!e.lasting?e.kept.canvas:t},Xt={count:0,loads:0,lost:0},ea=["backgroundColor","backgroundImage","backgroundPosition","backgroundSize","borderColor","borderRadius","borderWidth","boxShadow","clipPath","color","filter","mixBlendMode","objectFit","objectPosition","outline","visibility"],Yn=new WeakMap,he=new Map,na=t=>{const e=he.get(t)||fetch(t,{cache:"force-cache"}).then(n=>n.blob()).then(n=>createImageBitmap(n));return he.delete(t),he.set(t,e),he.size>4&&he.delete(he.keys().next().value),e},oa=(t,e)=>{const{naturalWidth:n,naturalHeight:s}=t,o=t.currentSrc||t.src,a=Yn.get(t);if((a==null?void 0:a.url)===o)return a.source||(e<.25?null:t);if(e>.1&&!he.has(o)||n*s<25e4)return t;const r={url:o,source:null},i=c=>{r.source=c,v.pages.forEach(u=>u.root.contains(t)&&pe(u,[t]))};return Yn.set(t,r),na(o).then(c=>i(c.width===n&&c.height===s?c:t),()=>i(t)),null},sa=(t,e=1)=>{if(t instanceof HTMLImageElement){if(!t.complete||!t.naturalWidth)return null;if(Ze(t))return oa(t,e);const n=Tn(t.currentSrc||t.src);return n.ready?n.image:null}return t instanceof HTMLVideoElement?t.readyState>1&&Ze(t)?t:null:t instanceof HTMLCanvasElement?ta(t):null},aa=t=>t instanceof HTMLImageElement?[t.naturalWidth,t.naturalHeight]:t instanceof HTMLVideoElement?[t.videoWidth,t.videoHeight]:[t.width,t.height],ra=(t,e,n,{x:s,y:o,w:a,h:r})=>{const[i,c]=aa(e),u=n.objectFit||"fill";if(u==="fill"||!i||!c){t.drawImage(e,s,o,a,r);return}const l=Math.min(a/i,r/c);let f=l;u==="cover"?f=Math.max(a/i,r/c):u!=="contain"&&(f=u==="none"?1:Math.min(1,l));const[d,h]=an(n.objectPosition),m=pt(d,a-i*f),p=pt(h,r-c*f),b=Math.max(0,-m/f),g=Math.max(0,-p/f),x=Math.min(i-b,a/f),y=Math.min(c-g,r/f);t.drawImage(e,b,g,x,y,s+Math.max(0,m),o+Math.max(0,p),x*f,y*f)},Pn=(t,e)=>{var o;const n=[];for(const a of t){const[r,...i]=Rt(a," ");if(!/^[\d.-]+(%|px|deg)?$/.test(r)){i.length||n.push({color:r,at:NaN});for(const c of i)n.push({color:r,at:c.endsWith("deg")?X(c)/360:pt(c,e)/e})}}if(!n.length)return n;(o=n[0]).at||(o.at=0);const s=n[n.length-1];Number.isNaN(s.at)&&(s.at=1);for(let a=1,r=0;a<n.length;a++){const i=n[a].at;if(Number.isNaN(i))continue;const c=n[r].at;for(let u=r+1;u<a;u++)n[u].at=c+(i-c)*(u-r)/(a-r);r=a}return n},Mo=t=>{const e=t[0].at,n=t[t.length-1].at,s=n-e;if(s<.002)return t;const o=Math.floor(-e/s);return Array.from({length:Math.ceil((1-n)/s)-o+1},(r,i)=>(o+i)*s).flatMap(r=>t.map(({color:i,at:c})=>({color:i,at:c+r})))},tn=(t,e,n)=>{let s=0;return e.forEach(({color:o,at:a},r)=>{var u;const i=Math.max(s,V(a));for(let l=1;l<8&&n&&r;l++){const f=`color-mix(in ${n}, ${e[r-1].color} ${100-l*12.5}%, ${o})`;t.addColorStop(J(s,i,l/8),f)}let c=o;if(zt(o)){const l=[e[r-1],e[r+1]].find(d=>d&&!zt(d.color)),f=(u=l==null?void 0:l.color.match(/^rgba?\(([^)]+)\)/))==null?void 0:u[1].split(",").slice(0,3);f&&(c=`rgba(${f.join(",")},0)`)}t.addColorStop(i,c),s=i}),t},ia=(t,e,{x:n,y:s,w:o,h:a},r,i)=>{const[c]=e;let u=0,l=1;if(/^(to |[\d.-]+(deg|rad|turn))/.test(c))if(e.shift(),c.startsWith("to ")){const L=Number(c.includes("right"))-Number(c.includes("left")),j=Number(c.includes("bottom"))-Number(c.includes("top"));u=L&&j?L*a:L,l=L&&j?j*o:j}else{let L=X(c)*Math.PI/180;c.endsWith("turn")?L=X(c)*Math.PI*2:c.endsWith("rad")&&(L=X(c)),u=Math.sin(L),l=-Math.cos(L)}const f=Math.hypot(u,l)||1;u/=f,l/=f;const d=(Math.abs(o*u)+Math.abs(a*l))/2,h=n+o/2,m=s+a/2,p=Pn(e,d*2),b={x:h-u*d,y:m-l*d};if(!i){const L=t.createLinearGradient(b.x,b.y,h+u*d,m+l*d);return{paint:tn(L,p,r)}}const g=p[0].at,x=Math.max(p[p.length-1].at-g,1e-4),y=Math.ceil(V(x*d*2*i,1,4096)),C=Ft(y,1).getContext("2d"),N=p.map(({color:L,at:j})=>({color:L,at:(j-g)/x}));C.fillStyle=tn(C.createLinearGradient(0,0,y,0),N,r),C.fillRect(0,0,y,1);const _=t.createPattern(C.canvas,"repeat"),Z=x*d*2/y,O=g*d*2;return _.setTransform(new DOMMatrix([u*Z,l*Z,-l*Z,u*Z,b.x+u*O,b.y+l*O])),{paint:_}},ca=(t,e,n,{x:s,y:o,w:a,h:r},i,c)=>{const u=/^(circle|ellipse|closest|farthest|at |[\d.]+(px|%))/.test(e[0])&&e.shift()||"",l=u.replace(/at .*$/,"").replace(/circle|ellipse/g,"").trim(),d=l.startsWith("closest")?Math.min:Math.max;let h=d(Math.abs(n.x-s),Math.abs(s+a-n.x)),m=d(Math.abs(n.y-o),Math.abs(o+r-n.y));if(/^[\d.]/.test(l)){const[g,x=g]=l.split(" ");h=pt(g,a),m=pt(x,r)}else u.startsWith("circle")?h=m=l.endsWith("side")?d(h,m):Math.hypot(h,m):l.endsWith("side")||(h*=Math.SQRT2,m*=Math.SQRT2);h=Math.max(h,.01);const p=Math.max(m,.01)/h;let b=Pn(e,h);if(c){const g=Math.max(h,Math.hypot(a,r/p));b=Mo(b.map(({color:x,at:y})=>({color:x,at:y*h/g}))),h=g}return{paint:tn(t.createRadialGradient(0,0,0,0,0,h),b,i),center:n,squash:p}},la=(t,e,n,s)=>{var x,y;const o=e.slice(0,e.indexOf("(")),a=e.slice(e.indexOf("(")+1,-1),[r="",,i]=a.match(/^([^,(]*?)\bin ([\w-]+( \w+ hue)?)/)||[],c=i||(/\b(ok)?(lab|lch)\(|\bcolor\(/.test(a)?"oklab":""),u=Rt(a.slice(r.length));r&&u.unshift(...[r.replace(/\bin [\w-]+( \w+ hue)?/,"").trim()].filter(Boolean));const[l]=u,f=o.includes("repeating");if(o.endsWith("linear-gradient"))return ia(t,u,n,c,f?s:0);const[d,h]=an(((x=l.match(/at ([^,]+)$/))==null?void 0:x[1])||""),m={x:n.x+pt(d,n.w),y:n.y+pt(h,n.h)};if(!o.endsWith("conic-gradient"))return ca(t,u,m,n,c,f);/^(from|at) /.test(l)&&u.shift();const p=X((y=l.match(/from ([\d.-]+)deg/))==null?void 0:y[1]),b=t.createConicGradient((p-90)*Math.PI/180,m.x,m.y),g=Pn(u,1);return{paint:tn(b,f?Mo(g):g,c)}},So=(t,e,n,s)=>{try{return la(t,e,n,s)}catch{return null}},ua=(t,e,n,s)=>{const o=So(t,e,n,s);if(!o)return;const{paint:a,center:r={x:0,y:0},squash:i=1}=o,{x:c,y:u,w:l,h:f}=n;t.save(),t.beginPath(),t.rect(c,u,l,f),t.clip(),t.translate(r.x,r.y),t.scale(1,i),t.fillStyle=a,t.fillRect(c-r.x,(u-r.y)/i,l,f/i),t.restore()},fa=(t,e,n,s)=>{const{naturalWidth:o=0,naturalHeight:a=0}=(e==null?void 0:e.image)||{},r=o&&a?o/a:n/s;if(t==="cover"||t==="contain"){if(!e)return[n,s];const f=n/s>r==(t==="cover")?n:s*r;return[f,f/r]}const[i,c="auto"]=Rt(t," "),u=i==="auto"?n:pt(i,n),l=c==="auto"?s:pt(c,s);return!e||i!=="auto"&&c!=="auto"?[u,l]:i==="auto"&&c==="auto"?[o||n,a||s]:i==="auto"?[l*r,l]:[u,u/r]},On=(t,e,n,s,o,a)=>{var c;const r=Rt(e.backgroundImage),i=(u,l)=>{const f=Rt(u||"");return f[l%f.length]||""};for(let u=r.length-1;u>=0;u--){const l=r[u],f=(c=l.match(/^url\("?([\s\S]*?)"?\)$/))==null?void 0:c[1].replace(/\\(.)/g,"$1");if(!f&&!l.includes("gradient("))continue;const d=f?Tn(f):null;if(d&&!d.ready)continue;const h=a&&i(e.backgroundAttachment,u)==="fixed"?a:n,[m,p]=fa(i(e.backgroundSize,u),d,h.w,h.h);if(m<.5||p<.5)continue;const[b,g]=an(i(e.backgroundPosition,u)),x=h.x+pt(b,h.w-m),y=h.y+pt(g,h.h-p),C=(Y,P,U)=>{d?Y.drawImage(d.image,P,U,m,p):ua(Y,l,{x:P,y:U,w:m,h:p},o)},N=i(e.backgroundRepeat,u);if(N==="no-repeat"||je({x,y,w:m,h:p},s)){C(t,x,y);continue}const _=N==="repeat-x",Z=N==="repeat-y",O=Ft(Math.max(1,Math.round(m*o)),Math.max(1,Math.round(p*o))),L=O.getContext("2d");L.scale(O.width/m,O.height/p),C(L,0,0);const j=t.createPattern(O,"repeat");j.setTransform(new DOMMatrix([m/O.width,0,0,p/O.height,x,y])),t.fillStyle=j,t.fillRect(Z?x:s.x,_?y:s.y,Z?m:s.w,_?p:s.h)}},Ee=(t,e,n,s=0)=>Ys.map(o=>{const[a,r=a]=(t[o]||"0px").split(" ");return{x:Math.max(0,pt(a,e)-s),y:Math.max(0,pt(r,n)-s)}}),Ut=(t,e,n,s,o,a)=>{"roundRect"in t&&a.some(r=>r.x>0)?t.roundRect(e,n,s,o,a):t.rect(e,n,s,o)},Ue=t=>xo.map(e=>t[`border${e}Style`]==="none"?0:X(t[`border${e}Width`])),Eo=(t,e,n)=>{const[s,o,a,r]=Ue(t),i=new Path2D;return Ut(i,r,s,e-r-o,n-s-a,Ee(t,e,n,Math.max(s,r))),i},da=(t,e,n)=>{const[s,o,a,r]=xo.map(c=>X(t[`border${c}Width`])+X(t[`padding${c}`])),i=new Path2D;return i.rect(0,0,e,n),Ut(i,r,s,e-r-o,n-s-a,Ee(t,e,n,Math.max(s,r))),i},ha=(t,e,n)=>{const s=t.slice(0,t.indexOf("(")),o=t.slice(t.indexOf("(")+1,t.lastIndexOf(")")),a=/^\s*evenodd/.test(o)?"evenodd":"nonzero";if(s==="path")return{path:new Path2D(o.slice(o.indexOf('"')+1,o.lastIndexOf('"'))),rule:a};const r=new Path2D;if(s==="polygon"){for(const i of Rt(o)){const[c,u]=Rt(i," ");u&&r.lineTo(pt(c,e),pt(u,n))}r.closePath()}else if(s==="inset"){const[i,c="0px"]=o.split(" round "),[u,l=u,f=u,d=l]=Rt(i," "),h=pt(d,e),m=pt(u,n),p=pt(Rt(c," ")[0],Math.min(e,n)),b=Math.max(0,e-h-pt(l,e)),g=Math.max(0,n-m-pt(f,n));Ut(r,h,m,b,g,Array(4).fill({x:p,y:p}))}else{const[i,c=""]=o.split("at "),[u,l]=an(c),f=pt(u,e),d=pt(l,n),h=[Math.min(f,e-f),Math.min(d,n-d)],m=Rt(i," "),[p,b=p]=(m.length?m:[""]).map((g,x)=>{const y=/^(calc|[\d.])/.test(g);return s==="circle"?y?pt(g,Math.hypot(e,n)/Math.SQRT2):Math.min(...h):y?pt(g,x?n:e):h[x]});r.ellipse(f,d,Math.max(0,p),Math.max(0,b),0,0,Math.PI*2)}return{path:r,rule:a}},ce=[1,0,0,0,1,0,0,0,1],pn=[.2126,.7152,.0722,.2126,.7152,.0722,.2126,.7152,.0722],ma=[.393,.769,.189,.349,.686,.168,.272,.534,.131],pa=[-.213,-.715,.928,.143,.14,-.283,-.787,.715,.072],gn={brightness:t=>[ce.map(e=>e*t)],contrast:t=>[ce.map(e=>e*t),(1-t)/2],invert:t=>[ce.map(e=>e*(1-2*t)),t],saturate:t=>[ce.map((e,n)=>J(pn[n],e,t))],grayscale:t=>[ce.map((e,n)=>J(e,pn[n],t))],sepia:t=>[ce.map((e,n)=>J(e,ma[n],t))],"hue-rotate":t=>{const e=t*Math.PI/180;return[pn.map((n,s)=>n+Math.cos(e)*(ce[s]-n)+Math.sin(e)*pa[s])]}},ko=t=>{var n;const e={blur:0,matrix:ce,shift:0,alpha:1,shadows:[]};for(const s of Rt(t," ")){const o=s.slice(0,s.indexOf("(")),a=s.slice(s.indexOf("(")+1,-1),r=pt(a,1);o==="blur"?e.blur=Math.hypot(e.blur,r):o==="drop-shadow"?e.shadows.push(a):o==="opacity"&&(e.alpha*=r);const[i,c=0]=((n=gn[o])==null?void 0:n.call(gn,r))||[];if(!i)continue;const u=e.matrix;e.matrix=i.map((l,f)=>{const d=f-f%3;return i[d]*u[f%3]+i[d+1]*u[f%3+3]+i[d+2]*u[f%3+6]}),e.shift=e.shift*(i[0]+i[1]+i[2])+c}return e},Ae=t=>Rt(t).map(e=>{const n=Rt(e," "),[s=0,o=0,a=0,r=0]=n.filter(c=>Gn.test(c)).map(X),i=n.find(c=>!Gn.test(c)&&c!=="inset");return{x:s,y:o,blur:a,spread:r,color:i||"",inset:n.includes("inset")}}),Ke=t=>t.boxShadow==="none"?1:Math.max(1,...Ae(t.boxShadow).map(({x:e,y:n,blur:s,spread:o})=>Math.abs(e)+Math.abs(n)+s+Math.abs(o))),rn=(t,e,n,s,o)=>{const{a,b:r,c:i,d:c}=t.getTransform();t.shadowColor=e,t.shadowBlur=n*Math.sqrt(Math.abs(a*c-r*i)),t.shadowOffsetX=a*s+i*o,t.shadowOffsetY=r*s+c*o},Kn=(t,e,n,s,o)=>{for(const{x:a,y:r,blur:i,spread:c,color:u,inset:l}of Ae(e.boxShadow).reverse()){if(l||zt(u)||!i&&!c&&!a&&!r)continue;t.save(),t.beginPath(),t.rect(-4e3,-4e3,n+8e3,s+8e3),Ut(t,0,0,n,s,o),t.clip("evenodd"),rn(t,u,i,a+12e3,r);const f=o.map(d=>({x:d.x&&Math.max(0,d.x+c),y:d.y&&Math.max(0,d.y+c)}));t.beginPath(),Ut(t,-12e3-c,-c,n+c*2,s+c*2,f),t.fill(),t.restore()}},ga=(t,e,n,s)=>{const[o,a,r,i]=Ue(e),c=Ee(e,n,s,Math.max(o,i));for(const{x:u,y:l,blur:f,spread:d,color:h,inset:m}of Ae(e.boxShadow).reverse()){if(!m||zt(h))continue;const p=c.map(x=>({x:Math.max(0,x.x-d),y:Math.max(0,x.y-d)})),[b,g]=[n-i-a-d*2,s-o-r-d*2];t.save(),t.clip(Eo(e,n,s)),rn(t,h,f,u+12e3,l),t.beginPath(),t.rect(-16e3,-4e3,n+8e3,s+8e3),b>0&&g>0&&Ut(t,i+d-12e3,o+d,b,g,p),t.fill("evenodd"),t.restore()}},Me=new Map,xa=(t,e,n,s,o)=>{const a=Me.get(t),r=Math.ceil(e*s),i=Math.ceil(n*s);if(a===void 0&&r*i<6e5&&Me.set(t,null),Me.size>16&&Me.delete(Me.keys().next().value),a!==null)return a;const c=Ft(r,i).getContext("2d");return c.scale(s,s),o(c),Me.set(t,c.canvas),c.canvas},va=(t,e,n,s,o)=>{if(Ae(e.boxShadow).every(({inset:m,color:p})=>m||zt(p)))return;const{a,b:r,c:i,d:c}=t.getTransform(),u=Math.sqrt(Math.abs(a*c-r*i)),l=Math.ceil(Ke(e)),f=o.map(({x:m,y:p})=>`${m} ${p}`).join(),d=[e.boxShadow,f,n.toFixed(2),s.toFixed(2),u.toFixed(3)].join("|"),h=xa(d,n+l*2,s+l*2,u,m=>{m.translate(l,l),Kn(m,e,n,s,o)});h?t.drawImage(h,-l,-l,h.width/u,h.height/u):Kn(t,e,n,s,o)},ba=(t,e,n,s,o)=>{const[a,r,i,c]=Ue(e);if(!(a||r||i||c))return;if(a===r&&a===i&&a===c&&e.borderTopColor===e.borderBottomColor){if(zt(e.borderTopColor))return;if(t.beginPath(),/dashed|dotted/.test(e.borderTopStyle)){const l=e.borderTopStyle==="dotted";t.save(),Object.assign(t,{lineWidth:a,lineCap:l?"round":"butt",strokeStyle:e.borderTopColor}),t.setLineDash(l?[.01,a*2]:[a*2,a*2]),Ut(t,a/2,a/2,n-a,s-a,Ee(e,n,s,a/2)),t.stroke(),t.restore();return}Ut(t,0,0,n,s,o),Ut(t,a,a,n-a*2,s-a*2,Ee(e,n,s,a)),t.fillStyle=e.borderTopColor,t.fill("evenodd");return}const u=(l,f,d,h,m)=>{!h||!m||zt(l)||(t.fillStyle=l,t.fillRect(f,d,h,m))};u(e.borderTopColor,0,0,n,a),u(e.borderBottomColor,0,s-i,n,i),u(e.borderLeftColor,0,0,c,s),u(e.borderRightColor,n-r,0,r,s)},Ro=({outlineStyle:t,outlineWidth:e})=>/^(none|auto)?$/.test(t||"")?0:X(e),wa=(t,e,n,s,o)=>{const a=Ro(e);if(!a||zt(e.outlineColor))return;const r=X(e.outlineOffset),i=c=>{const u=o.map(({x:l,y:f})=>({x:l&&Math.max(0,l+c),y:f&&Math.max(0,f+c)}));Ut(t,-c,-c,n+c*2,s+c*2,u)};t.beginPath(),i(r+a),i(r),t.fillStyle=e.outlineColor,t.fill("evenodd")},Xe=(t,e,n,s,o,{source:a=null,view:r=void 0,bare:i=wn(e)}={})=>{const c=Ee(e,n,s),u=e.backgroundImage!=="none"&&!i;if(e.boxShadow!=="none"&&va(t,e,n,s,c),!zt(e.backgroundColor)&&!i&&(t.beginPath(),Ut(t,0,0,n,s,c),t.fillStyle=e.backgroundColor,t.fill()),u||a){const[l,f,d,h]=Ue(e);if(t.save(),t.beginPath(),Ut(t,0,0,n,s,c),t.clip(),u){const m={x:h,y:l,w:n-h-f,h:s-l-d};On(t,e,m,{x:0,y:0,w:n,h:s},o,r)}if(a){const m=h+X(e.paddingLeft),p=l+X(e.paddingTop),b=n-m-f-X(e.paddingRight),g=s-p-d-X(e.paddingBottom);ra(t,a,e,{x:m,y:p,w:b,h:g})}t.restore()}e.boxShadow.includes("inset")&&ga(t,e,n,s),ba(t,e,n,s,c),wa(t,e,n,s,c)},Ao=(t,e,n)=>{if(!e.blur&&e.alpha===1&&e.matrix===ce)return;const{width:s,height:o}=t.canvas,a=v.stage.tone(t.canvas,e,e.blur*n);t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="copy",t.drawImage(a,0,0,s,o,0,0,s,o),t.restore()},Vn=(t,e,n,s,o,a)=>{const{a:r,b:i,c,d:u,e:l,f}=t.getTransform(),{width:d,height:h}=t.canvas,m=ko(e),p=Math.abs(r)*s+Math.abs(c)*o,b=Math.abs(i)*s+Math.abs(u)*o,g={x:l+(r*s+c*o-p)/2,y:f+(i*s+u*o-b)/2,w:p,h:b},x=le(Ct(g,m.blur*3*a),{x:0,y:0,w:d,h});if(x.w<1||x.h<1)return;const y=Math.floor(x.x),C=Math.floor(x.y),N=Ft(Math.ceil(x.x+x.w)-y,Math.ceil(x.y+x.h)-C).getContext("2d");N.drawImage(t.canvas,-y,-C),Ao(N,m,a),t.save(),t.beginPath(),Ut(t,0,0,s,o,Ee(n,s,o)),t.clip(),t.setTransform(1,0,0,1,0,0),t.drawImage(N.canvas,y,C),t.restore(),Ot(N.canvas,0,0)},ya=(t,e,n,s)=>{const o=[],a=t.data;e.selectNodeContents(t);const r=[...e.getClientRects()];if(!r.some(s))return o;if(r.length===1)return[{text:/pre|break-spaces/.test(n)?a:a.replace(/\s+/g," "),rect:r[0]}];const i=(u,l,f)=>{e.setStart(t,u),e.setEnd(t,l);const[d,h]=e.getClientRects();if(!d)return;if(h&&l-u>1){for(let p=u;p<l;p++)i(p,p+1,p===u?f:"");return}const m=o[o.length-1];if(m&&Math.abs(m.rect.top-d.top)<d.height*.4){const p=Math.min(m.rect.left,d.left);m.text+=f+a.slice(u,l),m.rect=new DOMRect(p,m.rect.top,Math.max(m.rect.right,d.right)-p,m.rect.height)}else o.push({text:a.slice(u,l),rect:d})},c=[...a.matchAll(/\S+/g)].map(({index:u,0:l})=>[u,u+l.length]);for(let u=0;u<c.length;u+=40){const l=c.slice(u,u+40);if(e.setStart(t,l[0][0]),e.setEnd(t,l[l.length-1][1]),c.length<40||[...e.getClientRects()].some(s))for(const[f,d]of l)i(f,d," ")}return o},Ma=(t,e)=>e==="uppercase"?t.toUpperCase():e==="lowercase"?t.toLowerCase():e==="capitalize"?t.replace(/(^|\s)\S/g,n=>n.toUpperCase()):t,yn=new Map,zn=({fontStyle:t,fontWeight:e,fontSize:n,fontFamily:s})=>{const o=/^(-apple-system|system-ui|blinkmac)/i.test(s)&&Number(e)>=550;return`${t} ${o?Math.max(Number(e),600):e} ${n} ${s}`},Sa=t=>{const e=document.createElement("div"),n=document.createElement("span"),s=document.createTextNode("x");e.style.cssText="position:absolute;left:0;top:0;white-space:nowrap",n.style.cssText="display:inline-block;width:0;height:0",Object.assign(e.style,{fontStyle:t.fontStyle,fontWeight:t.fontWeight,fontSize:t.fontSize,fontFamily:t.fontFamily}),e.append(s,n),v.desk.append(e);const o=document.createRange();o.selectNodeContents(s);const{top:a,height:r}=o.getBoundingClientRect(),i=n.getBoundingClientRect().bottom-a;return e.remove(),{rise:i,tall:r}},Ea=(t,e)=>{const n=`${zn(t)} ${window.devicePixelRatio}`,s=yn.get(n)||Sa(t);return yn.set(n,s),(e-s.tall)/2+s.rise},We=(t,e,n,s,o,{fill:a=null,room:r=0}={})=>{const i=n.webkitTextFillColor||n.color,c=X(n.webkitTextStrokeWidth);if(!a&&!c&&zt(i))return;const u=X(n.letterSpacing),l="letterSpacing"in t,f=Ea(n,o);t.font=zn(n),t.textBaseline="alphabetic",t.textAlign="left",t.direction=n.direction==="rtl"?"rtl":"ltr",l&&(t.letterSpacing=`${u}px`),"fontVariantCaps"in t&&(t.fontVariantCaps=n.fontVariantCaps||"normal");const d=P=>t.measureText(P).width+(l?0:u*P.length),h=P=>s?Math.abs(d(P)-s):-P.length;let m=[e,e.trimStart(),e.trimEnd(),e.trim()].reduce((P,U)=>h(U)<h(P)?U:P);if(r){let P=m.length;for(;P>1&&d(`${m.slice(0,P)}…`)>r;)P--;m=`${m.slice(0,P)}…`,s=0}const p=(P,U,K)=>{(a||!zt(i))&&t.fillText(P,U,K),c&&(Object.assign(t,{lineWidth:c,lineJoin:"miter",strokeStyle:n.webkitTextStrokeColor}),t.strokeText(P,U,K))},{b,c:g,d:x,f:y}=t.getTransform(),C=P=>b||g?P:(Math.round(x*P+y)-y)/x,N=C(f);if(t.fillStyle=a||i,n.textShadow!=="none"){const[P]=Ae(n.textShadow);rn(t,P.color,P.blur,P.x,P.y)}const _=d(m),Z=s&&(n.textAlign==="justify"||X(n.wordSpacing))&&m.includes(" ");if(Z||u&&!l){const P=Z?m.split(new RegExp("(?<= )")):[...m],U=Z?(s-_)/(P.length-1):0;let K=0;for(const ct of P)p(ct,K,N),K+=d(ct)+U}else if(_>0){const P=s?s/_:1,U=Math.abs(P-1);t.save(),U>.002&&U<.2&&t.scale(P,1),p(m,0,N),t.restore()}const O=X(n.fontSize),L=X(n.textDecorationThickness)||Math.max(1,O/10),j=X(n.textUnderlineOffset)||Math.max(1,Math.ceil(L/2)),Y=P=>{const U=C(N+P);t.fillStyle=zt(n.textDecorationColor)?i:n.textDecorationColor,t.fillRect(0,U,s||_,C(U+L)-U)};n.textDecorationLine.includes("underline")&&Y(j),n.textDecorationLine.includes("line-through")&&Y(O*-.3)},Ve=new WeakMap,we=new Map,ka=t=>{const{color:e,fill:n,stroke:s,strokeWidth:o,opacity:a,display:r}=getComputedStyle(t);return[e,n,s,o,a,r].join()},Ra=({attributes:t})=>[...t].flatMap(({name:e,value:n})=>/href$/.test(e)?[n]:[...n.matchAll(/url\(["']?(#[^"')]+)["']?\)/g)].map(([,s])=>s)),Aa=(t,e)=>{const n=document.createElementNS("http://www.w3.org/2000/svg","defs");let s=!1;const o=a=>{var r;for(const i of[a,...a.querySelectorAll("*")].flatMap(Ra)){i[0]!=="#"&&(s||(s=!i.startsWith("data:")));const c=i.slice(1);if(i[0]!=="#"||[t,n].some(l=>l.querySelector(`[id="${CSS.escape(c)}"]`)))continue;const u=(r=e.getElementById(c))==null?void 0:r.cloneNode(!0);s||(s=!u),u&&(n.append(u),o(u))}};return o(t),n.childElementCount&&t.prepend(n),s},Ta=t=>{const e=Ve.get(t);return!e||e.torn||e.photo.failed},Pa=(t,e,n,s)=>{const o=[...t.querySelectorAll("*")].slice(0,24).map(ka),a=[t.outerHTML,e.color,e.fill,e.stroke,...o,Math.round(n),Math.round(s)].join("|"),r=Ve.get(t),i=r!=null&&r.photo.ready?r.photo.image:(r==null?void 0:r.last)||null;if((r==null?void 0:r.key)===a)return i;const c=we.get(a);if(c!=null&&c.photo.ready)return we.delete(a),we.set(a,c),Ve.set(t,c),c.photo.image;const u=t.cloneNode(!0),l=[t,...t.querySelectorAll("*")],f=[u,...u.querySelectorAll("*")];l.length<240&&l.forEach((p,b)=>{const g=getComputedStyle(p);f[b].removeAttribute("class"),f[b].removeAttribute("style");for(const x of Ks){const y=g.getPropertyValue(x).replace(/url\(["']?[^"')#]*#/g,"url(#").replace(/["']\)/g,")");y&&(b||x!=="opacity")&&f[b].setAttribute(x,y)}}),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(n)),u.setAttribute("height",String(s)),u.getAttribute("viewBox")||u.setAttribute("viewBox",`0 0 ${n} ${s}`);const d=Aa(u,t.getRootNode()),h=encodeURIComponent(new XMLSerializer().serializeToString(u)),m={key:a,photo:bo(`data:image/svg+xml;charset=utf-8,${h}`,t),last:i,torn:d};return Ve.set(t,m),we.set(a,m),we.size>80&&we.delete(we.keys().next().value),i},Oa=/^(SCRIPT|STYLE|LINK|META|TITLE|HEAD|NOSCRIPT|TEMPLATE|AUDIO|BR|WBR)$/,za=/^(IFRAME|OBJECT|EMBED)$/,La={normal:"source-over","plus-lighter":"lighter"},Ca=["transform","translate","rotate","scale","filter","perspective"],Ia=()=>"currentCSSZoom"in document.documentElement,Mn=t=>{let e=null;const n=i=>{e=e?ge(e,i):i},{rotate:s,scale:o,transform:a,zoom:r}=t;if(r&&r!=="1"&&Number(r)>0&&Ia()&&n([Number(r),0,0,Number(r)]),s&&s!=="none"&&n(Bs(X(s.split(" ").pop())*Math.PI/180)),o&&o!=="none"){const[i,c=i]=o.split(" ").map(Number);n([i,0,0,c])}if(a&&a!=="none"){const{a:i,b:c,c:u,d:l}=new DOMMatrixReadOnly(a);n([i,c,u,l])}return e},Qn=(t,e,n)=>{const[s,o,a,r]=t.map(Math.abs),i=s*r-o*a;return Math.abs(i)<.05?[e/(s+a),n/(o+r)]:[Math.max(1,(r*e-a*n)/i),Math.max(1,(s*n-o*e)/i)]},To=t=>Ca.some(e=>(t[e]||"none")!=="none"),Fa=(t,e)=>t.opacity!=="1"||To(t)||t.mixBlendMode!=="normal"||t.isolation==="isolate"||e!=="none"||(t.clipPath||"none")!=="none"||(me(t,"backdrop-filter")||"none")!=="none"||/transform|opacity|filter|perspective/.test(t.willChange)||/layout|paint|strict|content/.test(t.contain),xn=t=>[!zt(t.backgroundColor),t.backgroundImage!=="none",t.boxShadow!=="none",Ue(t).some(Boolean)].filter(Boolean).length,vn=t=>me(t,"mask-image")||"none",cn=t=>t.closest("[data-glass-stage]")!==null,Po=t=>t===document.fullscreenElement||(t.tagName==="DIALOG"||t.hasAttribute("popover"))&&[":modal",":popover-open"].some(e=>CSS.supports(`selector(${e})`)&&t.matches(e)),Oo=()=>{const{documentElement:t,body:e}=document,{backgroundColor:n,backgroundImage:s}=getComputedStyle(t);return zt(n)&&s==="none"?e:t},zo=(t,e,n)=>{const{root:s,reaches:o,bald:a,movers:r}=t,i=s.getBoundingClientRect(),c=window.devicePixelRatio||1,u=M=>Math.round(M*c)/c,l=document.createRange(),f=document.documentElement,d=s===f,h=!CSS.supports("-webkit-touch-callout","none"),m={x:-i.left,y:-i.top,w:f.clientWidth,h:f.clientHeight},p=d?[s,getComputedStyle(s).overflowX==="visible"?document.body:s]:[],b=d?Oo():null,g=[...e.keys()].every(({host:M})=>s.contains(M)||M.contains(s)),x=[],y={m:$e(un(s)),style:getComputedStyle(s),alpha:1,spill:0,ink:!0,aligned:!1,pinned:!1,clips:[],effects:[],owner:null,anchor:(M,z)=>({x:M,y:z}),textFill:null};let C=null,N=0,_=!1;const Z=M=>[...e.values()].some(z=>Ne(M,z)),O=({left:M,top:z,width:A,height:B})=>{const k={x:M-i.left,y:z-i.top,w:A,h:B},S=Z(k);return S?N++:C=C?ze(C,k):k,S},L=(M,{left:z,top:A,width:B,height:k},S)=>{const G={x:z-i.left,y:A-i.top,w:B,h:k},W=o.get(M),q=W&&Ds(W.home,G)?W.span:null,$=C,et=N;if(_){S();return}if(q&&!Z(Ct(q,80))){C=$?ze($,q):q;return}C=null,S(),C&&N===et?o.set(M,{home:G,span:C}):o.delete(M),C=$&&C?ze($,C):$||C},j=(M,z,A,B)=>{const k=z===dt,S=(k?u(M.left):M.left)-i.left,G=(k?u(M.top):M.top)-i.top,W=(k?u(M.right):M.right)-i.left,q=(k?u(M.bottom):M.bottom)-i.top,$=k?{w:W-S,h:q-G}:{w:A,h:B};return{x:S,y:G,right:W,bottom:q,cx:(S+W)/2,cy:(G+q)/2,m:z,...$}},Y=({cx:M,cy:z,w:A,h:B,m:k},S)=>(G,W)=>{const q=G+X(S.borderLeftWidth)-A/2,$=W+X(S.borderTopWidth)-B/2;return{x:M+k[0]*q+k[2]*$,y:z+k[1]*q+k[3]*$}},P=(M,z,A,B,k=!1)=>{const S=k?1:Number(z.opacity),G=k?"normal":z.mixBlendMode,W=La[G]||G,q=k||z.filter==="none"?null:ko(z.filter),$=z.clipPath||"none",et=A!=="none",xt=et&&/exclude|subtract|xor|source-out/.test(me(z,"mask-composite")),at=[...M.clips];/^(path|polygon|inset|circle|ellipse)\(/.test($)&&at.push({box:B,...ha($,B.w,B.h)}),xt&&at.push({box:B,path:da(z,B.w,B.h),rule:"evenodd"});const kt={alpha:S,blend:W,tone:q,mask:et&&!xt?{box:B,image:A,style:z}:null,clips:q?at:[],active:S<1||W!=="source-over"||et&&!xt||!!q,isolates:!1},w=M.effects.length;w>1&&W!=="source-over"&&(M.effects[w-1].isolates=!0);const E=((q==null?void 0:q.shadows.map(T=>Ae(T)[0]))||[]).reduce((T,{x:F,y:I,blur:D})=>Math.max(T,Math.abs(F)+Math.abs(I)+D),0);return{...M,alpha:M.alpha*S,spill:M.spill+((q==null?void 0:q.blur)||0)*3+E,clips:q?[]:at,effects:[...M.effects,kt]}},U=(M,z,A,B,k,{pad:S=1,live:G=!1,sealed:W=!1,plain:q=!1,murky:$=!1}={})=>{const et=Ct({x:B.x,y:B.y,w:B.right-B.x,h:B.bottom-B.y},S+A.spill);M.push({node:A.owner||z,state:A,box:B,draw:k,live:G,sealed:W,plain:q,murky:$,reach:et})},K=(M,z,A)=>{const{m:B,style:k,textFill:S}=z,W=B===dt&&k.textOverflow==="ellipsis"&&k.overflowX!=="visible"?M.parentElement.getBoundingClientRect().right-X(k.paddingRight)-X(k.borderRightWidth):1/0;for(const{text:q,rect:$}of ya(M,l,k.whiteSpace,O)){if(!$.width||!O($))continue;const[et,xt]=Qn(B,$.width,$.height),at=j($,B,et,xt);if(B===dt){const E=$.left-i.left+$.width/2,T=$.top-i.top+$.height/2;Object.assign(at,{cx:E,cy:T,w:$.width,h:$.height})}const kt=Ma(q,k.textTransform),w=$.right>W+.5?Math.max(1,W-$.left):0,R=E=>We(E,kt,k,at.w,at.h,{fill:S==null?void 0:S(E,at),room:w});U(A,M.parentElement,z,at,R,{plain:!0})}},ct=(M,z,A,B)=>{var xt;const{style:k}=z,{type:S,value:G,placeholder:W=""}=M,q=M instanceof HTMLSelectElement?((xt=M.selectedOptions[0])==null?void 0:xt.label)||"":G;if(/checkbox|radio|range|color|file/.test(S)){me(k,"appearance")!=="none"&&U(B,M,z,A,()=>Xt.lost++);return}if(!(q||W)||S==="hidden")return;const $=X(k.lineHeight)||X(k.fontSize)*1.2,et=M.tagName==="TEXTAREA"?X(k.paddingTop):(A.h-$)/2;U(B,M,z,A,at=>{at.beginPath(),at.rect(0,0,A.w,A.h),at.clip(),at.translate(X(k.paddingLeft)+X(k.borderLeftWidth),et),at.globalAlpha*=q?1:.55,We(at,(S==="password"?"•".repeat(q.length):q)||W,k,0,$)})},yt=(M,z,A,B)=>{const{style:k}=z,S=M.tagName,G=S==="svg",W=S==="IMG"||S==="VIDEO"||S==="CANVAS",q=M instanceof HTMLVideoElement&&!Ze(M)||M instanceof HTMLImageElement&&!Ze(M)&&Tn(M.currentSrc||M.src).failed,$=za.test(S)||q,et=me(k,"backdrop-filter")||"none",xt=et!=="none"&&!n.has(M),at=wn(k)||d&&(M===s||M===b),kt=Ro(k),w=xn(k)+Number(W||G)+ +(kt>0);if(w||$||xt){const R=h&&k.backgroundAttachment.includes("fixed"),E=R?{...m,x:m.x-A.x,y:m.y-A.y}:void 0,T=(D,Q)=>{const H=G?Pa(M,k,A.w,A.h):sa(M,z.alpha);W&&!H&&Xt.count++,G&&Ta(M)&&Xt.lost++,!(G&&!H)&&(xt&&Vn(D,et,k,A.w,A.h,Q),Xe(D,k,A.w,A.h,Q,{source:H,view:E,bare:at}))},F=S==="VIDEO"?!M.paused:S==="CANVAS"&&!cn(M),I=w<2&&!xt;U(B,M,R?{...z,pinned:!0}:z,A,T,{pad:Math.max(Ke(k),kt+X(k.outlineOffset)),live:F,sealed:$,plain:I,murky:xt})}return/^(INPUT|TEXTAREA|SELECT)$/.test(S)&&ct(M,z,A,B),W||G},Et=(M,z,A,B,k)=>{var Q;const S=((Q=A.content.match(/^"([\s\S]+)"$/))==null?void 0:Q[1])||"";if(B.m!==dt||A.visibility==="hidden"||!(S.trim()||xn(A)))return;const G=M==="::before";l.selectNodeContents(z);const W=[...l.getClientRects()].filter(H=>H.width>0),q=W[G?0:W.length-1],$=z.getBoundingClientRect();ee??(ee=Ft().getContext("2d",{willReadFrequently:!0})),ee.font=zn(A);const et=X(A.width)||ee.measureText(S).width,xt=$.left+X(B.style.paddingLeft)+X(B.style.borderLeftWidth),at=$.top+X(B.style.paddingTop)+X(B.style.borderTopWidth),kt=$.height-(at-$.top)-X(B.style.paddingBottom)-X(B.style.borderBottomWidth),w=X(A.height)||(q==null?void 0:q.height)||kt,R=B.aligned?X(B.style.columnGap):0,E=q?G?q.left-X(A.marginRight)-R-et:q.right+X(A.marginLeft)+R:xt,T=q?q.top+(q.height-w)/2:at+(kt-w)/2,F=new DOMRect(E,T,et,w);if(!et||!w||!O(F))return;const I=j(F,dt,et,w),D={...B,style:A};xn(A)&&U(k,z,D,I,(H,st)=>Xe(H,A,et,w,st),{pad:Ke(A)}),S.trim()&&U(k,z,D,I,H=>We(H,S,A,0,w),{plain:!0})},At=(M,z,A,B,k)=>{var Dt;const S=getComputedStyle(z,M);if(!S.content||/^(none|normal)$/.test(S.content)||S.display==="none")return!1;const G=S.position==="fixed";if(S.opacity==="0")return!0;if(!G&&S.position!=="absolute")return Et(M,z,S,A,B),!0;const W=(Mt,Gt)=>X(Mt)+(S.boxSizing==="border-box"?0:Gt.reduce((de,_t)=>de+X(_t),0)),q=W(S.width,[S.paddingLeft,S.paddingRight,S.borderLeftWidth,S.borderRightWidth]),$=W(S.height,[S.paddingTop,S.paddingBottom,S.borderTopWidth,S.borderBottomWidth]);if(!q||!$)return!0;const et=Mn(S),xt=G?dt:A.m,at=et?ge(xt,et):xt,[kt,w]=S.transformOrigin.split(" ").map(X),[R,E,T,F]=et||dt,I=S.transform==="none"?{e:0,f:0}:new DOMMatrixReadOnly(S.transform),[D="0",Q="0"]=S.translate&&S.translate!=="none"?Rt(S.translate," "):[],H=X(S.left)+X(S.marginLeft)+kt+R*(q/2-kt)+T*($/2-w),st=X(S.top)+X(S.marginTop)+w+E*(q/2-kt)+F*($/2-w),it={x:H+I.e+pt(D,q),y:st+I.f+pt(Q,$)},ht=G?{x:m.x+it.x,y:m.y+it.y}:A.anchor(it.x,it.y),tt=Math.abs(at[0])*q+Math.abs(at[2])*$,ut=Math.abs(at[1])*q+Math.abs(at[3])*$,nt=new DOMRect(ht.x-tt/2+i.left,ht.y-ut/2+i.top,tt,ut);if(!O(nt))return!0;const lt=j(nt,at,q,$),rt=P({...A,m:at,style:S,pinned:A.pinned||G},S,vn(S),lt),vt=(Dt=S.content.match(/^"(.+)"$/))==null?void 0:Dt[1],wt=[];return U(wt,z,rt,lt,(Mt,Gt)=>Xe(Mt,S,lt.w,lt.h,Gt),{pad:Ke(S)}),vt&&U(wt,z,rt,lt,Mt=>{Mt.translate(X(S.paddingLeft)+X(S.borderLeftWidth),X(S.paddingTop)+X(S.borderTopWidth)),We(Mt,vt,S,0,X(S.lineHeight)||X(S.fontSize)*1.2)}),k.push({z:Number(S.zIndex)||0,entries:wt}),!0},Tt=(M,z)=>{const A=getComputedStyle(M,"::backdrop"),B=me(A,"backdrop-filter")||"none";if(B==="none"&&zt(A.backgroundColor)&&(A.backgroundImage||"none")==="none")return;const k=j(new DOMRect(0,0,m.w,m.h),dt,m.w,m.h);U(z,M,{...y,style:A,pinned:!0},k,(S,G)=>{S.globalAlpha*=Number(A.opacity),B!=="none"&&Vn(S,B,A,k.w,k.h,G),Xe(S,A,k.w,k.h,G)})},qt=(M,z,A,B)=>{if(M instanceof Text){z.ink&&/\S/.test(M.data)&&K(M,z,A);return}if(!(M instanceof Element)||Oa.test(M.tagName)||M.hasAttribute("data-glass-fps"))return;const k=M,S=getComputedStyle(k);if(S.display==="none"||S.opacity==="0")return;const G=vn(S),W=S.display==="contents",q=W?i:k.getBoundingClientRect(),$=!W&&q.width>0&&q.height>0,et=!W&&(S.overflowX!=="visible"||S.overflowY!=="visible")&&!p.includes(k),xt={node:k,style:S,mask:G,rect:q,loose:W,solid:$,cuts:et},at=_;_||(_=/fixed|sticky/.test(S.position)||r.has(k)),_&&N++,Kt(xt,z,A,B),_=at},Kt=(M,z,A,B)=>{const{node:k,style:S,rect:G,solid:W,cuts:q}=M;if(/fixed|absolute/.test(S.position)&&Po(k)){const $=[];x.push($),Tt(k,$),Vt(M,{...y,m:dt,owner:z.owner},$);return}if(W&&!O(G)){const $=k.childElementCount;if(q||!$)return;const{scrollWidth:et,scrollHeight:xt}=k;if($>24&&!O(new DOMRect(G.left,G.top,et,xt)))return;L(k,G,()=>Bt(M,z,A,B));return}Bt(M,z,A,B)},Bt=(M,z,A,B)=>{const{style:k,mask:S,loose:G}=M,W=k.position!=="static"||k.zIndex!=="auto"&&z.aligned,q=W&&k.zIndex!=="auto",$=q||/fixed|sticky/.test(k.position)||Fa(k,S);if(G||!(W||$)){ue(M,z,A,A,B);return}const et=[];B.push({z:q?Number(k.zIndex):0,entries:et}),$?Vt(M,z,et):ue(M,z,et,et,B)},Vt=(M,z,A)=>{const B=[],k=[];ue(M,z,A,B,k,!0),k.sort((S,G)=>S.z-G.z);for(const S of k)S.z<0&&A.push(...S.entries);A.push(...B);for(const S of k)S.z>=0&&A.push(...S.entries)},ue=(M,z,A,B,k,S=!1)=>{const{node:G,style:W,mask:q,rect:$,loose:et,solid:xt,cuts:at}=M,kt=et?null:Mn(W),w=kt?ge(z.m,kt):z.m,R=G.offsetWidth?[G.offsetWidth,G.offsetHeight]:Qn(w,$.width,$.height),E=j($,w,R[0],R[1]),T=W.visibility!=="hidden",F=z.pinned||/fixed|sticky/.test(W.position),I={...z,m:w,style:W,ink:T,pinned:F},D=S?P(I,W,q,E,g&&G===s):I,Q=n.get(G);if(Q&&A.push({sheet:Q,effects:D.effects}),xt&&T&&yt(G,D,E,A))return;const H={...D};if(et||(H.aligned=/flex|grid/.test(W.display),(W.position!=="static"||To(W))&&(H.anchor=Y(E,W)),at&&(H.clips=[...D.clips,{box:E,path:Eo(W,E.w,E.h)}])),wn(W)&&W.backgroundImage.includes("gradient(")){const[ht]=Rt(W.backgroundImage);H.textFill=(tt,ut)=>{var nt;return((nt=So(tt,ht,{x:E.x-ut.x,y:E.y-ut.y,w:E.w,h:E.h},c))==null?void 0:nt.paint)||null}}const st=et||a.has(G),it=st||!At("::before",G,H,B,k);G.shadowRoot&&(H.owner=z.owner||G);for(const ht of(G.shadowRoot||G).childNodes)if(ht instanceof HTMLSlotElement)for(const tt of ht.assignedNodes())qt(tt,H,B,k);else qt(ht,H,B,k);!st&&!At("::after",G,H,B,k)&&it&&a.add(G)},Ht=[],{style:fe}=y,Qt=b&&getComputedStyle(b);if(Qt&&Qt.backgroundImage!=="none"){const M=h&&Qt.backgroundAttachment.includes("fixed"),z=j(i,dt,i.width,i.height),A={x:0,y:0,w:Math.max(z.w,s.scrollWidth),h:Math.max(z.h,s.scrollHeight)},B=(k,S)=>On(k,Qt,{...A,w:z.w,h:z.h},A,S,M?m:void 0);U(Ht,s,{...y,pinned:M},z,B,{pad:1e6})}const gt={node:s,style:fe,mask:vn(fe),rect:i,loose:!1,solid:!0,cuts:!1};Vt(gt,y,Ht),Ht.push(...x.flat());const se=new Map;Ht.forEach((M,z)=>{"sheet"in M&&se.set(M.sheet,z)});const Pt=[...e].some(([M,z])=>Ht.slice(0,se.get(M)??Ht.length).some(A=>"node"in A&&A.state.pinned&&Ne(A.reach,z)));return{entries:Ht,marks:se,pinned:Pt}},Ln=(t,{cx:e,cy:n,w:s,h:o,m:a})=>{t.translate(e,n),t.transform(...a,0,0),t.translate(-s/2,-o/2)},Ba=(t,{cx:e,cy:n,w:s,h:o,m:a})=>{t.translate(s/2,o/2),t.transform(...ne(a),0,0),t.translate(-e,-n)},Zn=(t,e)=>{for(const{box:n,path:s,rule:o="nonzero"}of e)Ln(t,n),t.clip(s,o),Ba(t,n)},Da=(t,{box:e,image:n,style:s},o)=>{const a=(f,d)=>me(s,f)||d,r={backgroundImage:n,backgroundSize:a("mask-size","auto"),backgroundPosition:a("mask-position","0% 0%"),backgroundRepeat:a("mask-repeat","repeat")},i=(f,d)=>{const h=Rt(f);return h[d%h.length]},u=/intersect|source-in/.test(me(s,"mask-composite"))?Rt(n).map((f,d)=>({backgroundImage:f,backgroundSize:i(r.backgroundSize,d),backgroundPosition:i(r.backgroundPosition,d),backgroundRepeat:i(r.backgroundRepeat,d)})):[r],l={x:0,y:0,w:e.w,h:e.h};for(const f of u){const d=Ft(t.canvas.width,t.canvas.height).getContext("2d");d.setTransform(t.getTransform()),Ln(d,e),On(d,f,l,l,o),t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="destination-in",t.drawImage(d.canvas,0,0),t.restore(),Ot(d.canvas,0,0)}},Lo={alpha:1,blend:"source-over",tone:null,mask:null,clips:[],active:!1,isolates:!1},Co=(t,e,n,s,o,a=[],r=dt,i=n)=>{const c=[{ctx:t,area:n,scale:s,effect:null}],u=()=>c[c.length-1],l=new Map,f=e.map(({state:x,reach:y})=>{const C=x.effects.filter(N=>N.isolates||N.active&&!a.includes(N));for(const N of C){const _=l.get(N);l.set(N,{box:_?ze(_.box,y):y,count:((_==null?void 0:_.count)||0)+1})}return C}),d=x=>{var U;const{area:y,scale:C}=u(),N=((U=x.tone)==null?void 0:U.blur)||0,_=C/Math.max(1,N*C/8),Z=le(l.get(x).box,Ct(y,N*3)),O=y.x+Math.floor((Z.x-y.x)*_)/_,L=y.y+Math.floor((Z.y-y.y)*_)/_,j=Math.max(1,Math.ceil((Z.x+Z.w-O)*_)),Y=Math.max(1,Math.ceil((Z.y+Z.h-L)*_)),P=Ft(j,Y).getContext("2d");P.setTransform(_,0,0,_,-O*_,-L*_),c.push({ctx:P,area:{x:O,y:L,w:j/_,h:Y/_},scale:_,effect:x})},h=()=>{const{ctx:x,area:y,scale:C,effect:N}=c.pop(),{alpha:_,blend:Z,tone:O,mask:L,clips:j}=a.includes(N)?Lo:N,Y=u().ctx,P=U=>Y.drawImage(x.canvas,y.x-U,y.y,y.w,y.h);O&&Ao(x,O,C),L&&Da(x,L,C),Y.save(),Y.imageSmoothingQuality="medium",Zn(Y,j),Y.globalAlpha=_,Y.globalCompositeOperation=Z;for(const U of(O==null?void 0:O.shadows)||[]){const[{x:K,y:ct,blur:yt,color:Et}]=Ae(U);Y.save(),rn(Y,Et,yt,K+12e3,ct),P(12e3),Y.restore()}P(0),Y.restore(),Ot(x.canvas,0,0)},[m,p,b,g]=r.map(x=>x*s);for(t.setTransform(m,p,b,g,-i.x*s,-i.y*s),o&&(t.fillStyle=o,t.fillRect(n.x,n.y,n.w,n.h)),e.forEach((x,y)=>{var j,Y;const C=P=>x.plain&&!(P.tone||P.mask||P.isolates)&&l.get(P).count===1,N=f[y].filter(C),_=f[y].filter(P=>!C(P));let Z=0;for(;Z<_.length&&((j=c[Z+1])==null?void 0:j.effect)===_[Z];)Z++;for(;c.length>Z+1;)h();_.slice(Z).forEach(d);const{ctx:O,scale:L}=u();O.save(),O.imageSmoothingQuality="medium",Zn(O,x.state.clips),O.globalAlpha=N.reduce((P,U)=>P*U.alpha,1),O.globalCompositeOperation=((Y=N.find(({blend:P})=>P!=="source-over"))==null?void 0:Y.blend)||"source-over",Ln(O,x.box),x.draw(O,L),O.restore()});c.length>1;)h();return e.some(x=>x.live)},_a=t=>{const e=t===document.documentElement?Oo():t;for(let n=e;n;n=n.parentElement){const{backgroundColor:s}=getComputedStyle(n);if(!zt(s))return s}return getComputedStyle(document.documentElement).colorScheme==="dark"?"#121212":"#ffffff"},Jn=(t,e,n,s)=>{const o=(a,r,i,c,u)=>{const l=new Float32Array(a.length);for(let f=0;f<c;f++){const d=f*u;for(let h=0;h<i;h++){let m=a[d+h*r]*s[0];for(let p=1;p<s.length;p++){const b=a[d+Math.max(0,h-p)*r],g=a[d+Math.min(i-1,h+p)*r];m+=(b+g)*s[p]}l[d+h*r]=m}}return l};return o(o(t,1,e,n,e),e,n,e,1)},to=t=>{const e=Array.from({length:Math.ceil(t*3)+1},(s,o)=>Math.exp(-o*o/(2*t*t))),n=e.reduce((s,o)=>s+o*2,-1);return e.map(s=>s/n)},Na=(t,e)=>{const n=V(t*2-1,-.9995,.9995),s=Math.log(1-n*n),o=4.3307+s/2;return Math.sign(n)*Math.sqrt(Math.max(0,Math.sqrt(o*o-s/.147)-o))*e*Math.SQRT2},ja=(t,e,n)=>{const s=new Int32Array(e*n).fill(-1);for(let c=0;c<e;c++){let u=-1;for(let l=0;l<n;l++)t[l*e+c]&&(u=l),s[l*e+c]=u;u=-1;for(let l=n-1;l>=0;l--){const f=l*e+c;t[f]&&(u=l),u>=0&&(s[f]<0||u-l<l-s[f])&&(s[f]=u)}}const o=new Int32Array(e*n).fill(-1),a=new Int32Array(e),r=new Float64Array(e+1),i=new Float64Array(e);for(let c=0;c<n;c++){let u=-1;for(let l=0;l<e;l++){const f=s[c*e+l];if(f<0)continue;const d=(c-f)**2+l*l;let h=-1/0;for(;u>=0&&(h=(d-i[u])/(2*(l-a[u])),!(h>r[u]));)u--,h=-1/0;u++,a[u]=l,r[u]=h,i[u]=d}if(!(u<0)){r[u+1]=1/0;for(let l=0,f=0;l<e;l++){for(;r[f+1]<l;)f++;o[c*e+l]=s[c*e+a[f]]*e+a[f]}}}return o},$a=(t,e,n,s)=>{const o=e+s*2,a=n+s*2,r=Ft(o,a).getContext("2d",{willReadFrequently:!0}),i=t.naturalWidth||e,c=t.naturalHeight||n,u=Math.min(e/i,n/c);r.imageSmoothingQuality="high",r.drawImage(t,s+(e-i*u)/2,s+(n-c*u)/2,i*u,c*u);const{data:l}=r.getImageData(0,0,o,a);let f=0;for(let m=3;m<l.length;m+=4)l[m]<8&&f++;const d=f<o*a-i*u*c*u*.98,h=new Float32Array(o*a);for(let m=0;m<h.length;m++){const p=l[m*4+3]/255,b=.2126*l[m*4]+.7152*l[m*4+1]+.0722*l[m*4+2];h[m]=d?p*(1-b/255):p}return{values:h,w:o,h:a}},Ua=(t,e,n,s)=>{const o=Math.min(2,1100/Math.max(e,n)),a=O=>Math.max(2,Math.round(O*o/2)*2),r=a(e),i=a(n),{values:c,w:u,h:l}=$a(t,r,i,a(38)),f=Jn(c,u,l,to(1.2)),d=u*l,h=new Uint8Array(d),m=new Float32Array(d),p=new Float32Array(d),b=new Float32Array(d);for(let O=0;O<d;O++){if(b[O]=Na(f[O],1.234),Math.abs(b[O])>.8)continue;const L=O%u,j=O/u|0,Y=f[O+(L<u-1?1:0)]-f[O-(L?1:0)],P=f[O+(j<l-1?u:0)]-f[O-(j?u:0)],U=Math.hypot(Y,P);U<.02||(h[O]=1,m[O]=L-b[O]*Y/U,p[O]=j-b[O]*P/U)}const g=ja(h,u,l),x=new Float32Array(d/4);let y=0,C=0;for(let O=0;O<d;O++){const L=O%u,j=O/u|0,Y=g[O],P=Y<0?1e3:Math.hypot(L-m[Y],j-p[Y]),U=J(b[O],f[O]>.5?P:-P,V((Math.abs(b[O])-1)/1.4));x[(j>>1)*(u/2)+(L>>1)]+=U/4,!(U<=0)&&(C+=U,y++)}const N=y?C/y*2:1,_=Jn(x,u/2,l/2,to(V(N*.16,1,9)));return{values:x.map((O,L)=>{const j=V((O-1.5)/(N*.6));return J(O,_[L],j*j*(3-2*j))/r}),w:u/2,h:l/2,x:u/r,y:l/i,thick:N/r,url:s}},qa=()=>{const t=Ft(),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!e)return null;const n=e.getExtension("KHR_parallel_shader_compile"),s=e.getExtension("EXT_texture_filter_anisotropic"),o=w=>{const R=e.createProgram(),E=(T,F)=>{const I=e.createShader(T);e.shaderSource(I,F),e.compileShader(I),e.attachShader(R,I)};return E(e.VERTEX_SHADER,Ns),E(e.FRAGMENT_SHADER,w),e.bindAttribLocation(R,0,"aPosition"),e.linkProgram(R),{program:R,slots:new Map,ready:!1}},a=o(js),r=o(Hs),i=o(qs),c=o($s),u=o(Us),l=o(Xs),f=o(Ws),d=new Set;let h=null;const m=w=>{for(const E of[a,r,i,c,u,l,f]){if(E.ready)continue;const{program:T,slots:F}=E;if(n&&!e.getProgramParameter(T,n.COMPLETION_STATUS_KHR))return!1;if(!e.getProgramParameter(T,e.LINK_STATUS))return e.isContextLost()?!1:"failed";const I=e.getProgramParameter(T,e.ACTIVE_UNIFORMS);for(let D=0;D<I;D++){const{name:Q}=e.getActiveUniform(T,D);F.set(Q.replace("[0]",""),e.getUniformLocation(T,Q))}E.ready=!0}if(h&&e.getSyncParameter(h,e.SYNC_STATUS)!==e.SIGNALED)return!1;h&&e.deleteSync(h),h=null;const R=[l,...w?[f]:[]].find(E=>!d.has(E));return R?(p(R,{uSize:[1,1]}),j(null,0,0,1,1),d.add(R),h=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),!1):!0},p=({program:w,slots:R},E)=>{e.useProgram(w);for(const[T,F]of Object.entries(E)){const I=R.get(T)||null;typeof F=="number"?e.uniform1f(I,F):F.length===2?e.uniform2fv(I,F):F.length===9?e.uniformMatrix3fv(I,!0,F):e.uniform4fv(I,F)}};e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.disable(e.BLEND);const b=(w=e.LINEAR,R=e.CLAMP_TO_EDGE)=>{const E=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,E),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,R),s&&w!==e.LINEAR&&e.texParameterf(e.TEXTURE_2D,s.TEXTURE_MAX_ANISOTROPY_EXT,8),E},g=w=>({texture:b(e.LINEAR,w),frame:e.createFramebuffer(),w:0,h:0}),x=(w,R,E)=>{w.w===R&&w.h===E||(Object.assign(w,{w:R,h:E}),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,R,E,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,w.frame),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,w.texture,0))},y=b();e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));const C={half:g(),soft:g(),fill:g()},N=g(),_=b(),Z=e.createBuffer(),O=e.createFramebuffer(),L=(w,R,E,T)=>{e.activeTexture(e.TEXTURE0+E),e.bindTexture(e.TEXTURE_2D,T||y),e.uniform1i(w.slots.get(R)||null,E)},j=(w,R,E,T,F)=>{e.bindFramebuffer(e.FRAMEBUFFER,w),e.viewport(R,E,T,F),e.drawArrays(e.TRIANGLES,0,3)},Y=(w,R)=>{w.sharp??(w.sharp=b(e.LINEAR_MIPMAP_LINEAR,e.MIRRORED_REPEAT)),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w.sharp),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,R),e.generateMipmap(e.TEXTURE_2D)},P=w=>{const R=b();return e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,w),R},U=(w,{low:R,high:E},T)=>{const{width:F,height:I}=w.canvas;w.sharp||(w.sharp=b(e.LINEAR_MIPMAP_LINEAR,e.MIRRORED_REPEAT),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,F,I,0,e.RGBA,e.UNSIGNED_BYTE,null)),e.bindFramebuffer(e.FRAMEBUFFER,O),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,w.sharp,0),p(u,{uSize:[1,1],uAlpha:T}),L(u,"uSource",0,R),L(u,"uOther",1,E),j(O,0,0,F,I),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w.sharp),e.generateMipmap(e.TEXTURE_2D)},K=w=>{w.fade&&(e.deleteTexture(w.fade.low),e.deleteTexture(w.fade.high),w.fade=null)},ct=({values:w,w:R,h:E})=>{const T=b();return e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.R16F,R,E,0,e.RED,e.FLOAT,w),T},yt=(w,R,E)=>{const T=C[E],{width:F,height:I}=w.canvas,D=Math.max(0,Math.floor(Math.log2(Math.max(R,1)/1.9))),Q=Math.max(0,D-1),H=Math.ceil(F/2**D),st=w[E]??(w[E]=g(e.MIRRORED_REPEAT));x(T,H,Math.ceil(I/2**Q)),x(st,H,Math.ceil(I/2**D));const it=(ht,tt,ut,nt)=>{p(a,{uSize:[1,1],uSigma:R/2**Q,uAxis:ut,uLod:nt}),L(a,"uSource",0,ht),j(tt.frame,0,0,tt.w,tt.h)};it(w.sharp,T,[1,0],Q),it(T.texture,st,[0,1],0)},Et=new Float32Array(mt*4),At=new Float32Array(mt*4),Tt=new Float32Array(mt*4),qt=new Float32Array(mt*4),Kt=new Float32Array(mt*4),Bt=new Float32Array(mt*4),Vt=new Float32Array(mt*4),ue=new Float32Array(mt*4),Ht=new Float32Array(mt*4),fe=new Float32Array(mt*4),Qt=new Float32Array(Qe*4),gt={x:0,y:0,row:0,wide:0,jobs:[]},se=Ft().getContext("2d"),Pt=()=>{const{jobs:w}=gt;let R=t;if(w.length>1){R=se.canvas,Ot(R,t.width,t.height);const E=gt.y+gt.row;se.globalCompositeOperation="copy";const{wide:T}=gt;se.drawImage(t,0,0,T,E,0,0,T,E)}for(const{sheet:E,x:T,y:F,w:I,h:D,at:Q}of w){const{canvas:H,ctx:st}=E,it=E.view;if(E.drawn++,Q){st.clearRect(Q.x,Q.y,I,D),st.drawImage(R,T,F,I,D,Q.x,Q.y,I,D);continue}Ot(H,I,D)||st.clearRect(0,0,I,D),st.drawImage(R,T,F,I,D,0,0,I,D),Object.assign(H.style,{width:`${it.w}px`,height:`${it.h}px`,transform:`translate(${it.x}px,${it.y}px)`})}Object.assign(gt,{x:0,y:0,row:0,wide:0,jobs:[]})},M={canvas:null,sharp:null,half:null,soft:null,fill:null},z=(w,{matrix:R,shift:E,alpha:T},F)=>{const{width:I,height:D}=w;return Pt(),Ot(t,Math.max(t.width,I),Math.max(t.height,D)),M.canvas=w,Y(M,w),F>.2&&yt(M,F,"soft"),p(c,{uSize:[1,1],uTone:R,uShift:E,uAlpha:T}),L(c,"uSource",0,F>.2?M.soft.texture:M.sharp),j(null,0,t.height-D,I,D),M.canvas=null,t},A=w=>{const R=I=>Math.ceil(I/64)*64,E=I=>{let[D,Q,H]=[0,0,0];for(const[st,it]of w)D+st>I&&([D,Q,H]=[0,Q+H,0]),D+=st,H=Math.max(H,it);return Q+H},T=R(Math.max(0,...w.map(([I])=>I)));if(T<=t.width&&E(t.width)<=t.height)return;let F=[Math.max(T,t.width),1/0];for(let I=T;I<=4096;I+=64){const D=R(E(I));D<=4096&&I*D<F[0]*F[1]&&(F=[I,D])}F[1]<1/0&&Ot(t,...F)},B=w=>gt.jobs.some(({sheet:R})=>w.some(E=>E===R||_e(E).includes(R))),k=(w,R,E,T=null)=>{if(gt.x+R>t.width&&Object.assign(gt,{x:0,y:gt.y+gt.row,row:0}),R>t.width||gt.y+E>t.height){const I=gt.jobs.length>0,D=I?Math.min(4096,gt.y+E):0;Pt();const Q=H=>Math.ceil(H/64)*64;Ot(t,Math.max(t.width,Q(R),I?2048:0),Math.max(t.height,Q(E),Q(D)))}const F={sheet:w,x:gt.x,y:gt.y,w:R,h:E,at:T};return gt.jobs.push(F),gt.x+=R,gt.wide=Math.max(gt.wide,gt.x),gt.row=Math.max(gt.row,E),F},S=(w,R,E,T)=>{const{canvas:F,print:I,printed:D}=w,{x:Q,y:H,w:st,h:it}=w.view;if(!R||F.width!==E||F.height!==T||_e(w).length&&(!D||I.w!==E||I.h!==T))return null;const[ht,tt]=[E/st,T/it],ut=Math.max(0,Math.floor((R.x-Q)*ht)),nt=Math.max(0,Math.floor((R.y-H)*tt)),lt=Math.min(E,Math.ceil((R.x+R.w-Q)*ht))-ut,rt=Math.min(T,Math.ceil((R.y+R.h-H)*tt))-nt;if(lt<1||rt<1||lt*rt>E*T*.8)return null;const vt={x:Q+ut/ht,y:H+nt/tt,w:lt/ht,h:rt/tt};return{at:{x:ut,y:nt},wide:lt,tall:rt,near:vt}},G=(w,R,E)=>{var ae,xe,re;const{look:T,plate:F,map:I,outline:D,light:Q,haze:H}=w,st=Ie(w),{area:it}=F,{m:ht}=I,tt=st.length?[w.view.w,w.view.h].map(ft=>Math.max(1,Math.round(ft*R))):[1,1],ut=S(w,E,tt[0],tt[1]),{wide:nt,tall:lt,near:rt}=ut||{wide:tt[0],tall:tt[1],near:w.view},vt=_e(w).length?w.print??(w.print=g()):null;if(vt&&x(vt,tt[0],tt[1]),!st.length){e.bindFramebuffer(e.FRAMEBUFFER,(vt==null?void 0:vt.frame)||null),vt&&e.clear(e.COLOR_BUFFER_BIT),Ot(w.canvas,1,1),w.printed={...rt};return}const{x:wt,y:Dt}=k(w,nt,lt,ut==null?void 0:ut.at);st.forEach((ft,Nt)=>{const{coat:jt,press:ie,pull:ve}=ft,{veil:Zt,shade:Fe,solid:Jt}=jt,hn=ft.x-rt.x,Te=ft.y-rt.y,{own:Pe,flex:be}=ft,He=bn(be),[Ps,Os]=[Pe[0]*ve.x+Pe[2]*ve.y,Pe[1]*ve.x+Pe[3]*ve.y];Et.set([hn+Ps,Te+Os,ft.w/2,ft.h/2],Nt*4),At.set(ne(be),Nt*4),Tt.set([jt.r,jt.g,jt.b,jt.a],Nt*4),qt.set([jt.deepR,jt.deepG,jt.deepB,jt.even],Nt*4),[Kt,Bt].forEach((Cs,Is)=>{const Be=ie.spots[Is],Hn=Be&&[Be.x.value-ft.w/2,Be.y.value-ft.h/2,Be.size.value/2];Cs.set(Hn?[...Hn,Be.lamp.value*.393]:[0,0,1,0],Nt*4)});const qn=kr(ft);fe.set([ie.wash.value,qn/2,qn<ft.w?1+6*(1-ie.wash.value):0,0],Nt*4);const mn=D?D.thick*ft.w*2:Math.min(ft.w,ft.h),zs=Math.max(.5,Math.min(T.depth,mn*(D?.5:J(.36,.25,Zt)))),Ls=T.refraction*Math.min(mn*J(.65,.5,Zt),T.depth*3);Ht.set([ft.radius,ft.presence,zs*He,Ls*He],Nt*4),Vt.set([Zt,Fe,mn,Jt],Nt*4)}),p(l,{uSize:[rt.w,rt.h],uScale:R,uLive:F.sharp?1:0,uPlateRect:it?[it.x,it.y,it.w,it.h]:[0,0,1,1],uPageOrigin:[I.x+ht[0]*rt.x+ht[2]*rt.y,I.y+ht[1]*rt.x+ht[3]*rt.y],uShapeRect:D?[D.x,D.y,1,0]:[1,1,0,0],uBox:Et,uFlex:At,uTint:Tt,uDeep:qt,uTouch:Kt,uEcho:Bt,uLamp:fe,uForm:Ht,uMood:Vt,uMerge:st.length>1?T.merge:0,uPlain:T.zoom===1&&Math.abs(F.scale/R-1)<1e-4&&Fs(ht)?1:0,uDensity:F.scale,uZoom:T.zoom,uDispersion:T.dispersion,uHaze:H,uFrost:[Math.min(T.frost/10,1),Math.max(T.frost-10,0)],uSaturation:T.saturation,uBrightness:T.brightness,uShine:T.shine,uShadow:T.shadow,uLight:[Math.cos(Q.value),Math.sin(Q.value)]}),e.uniformMatrix2fv(l.slots.get("uPage")||null,!1,ht),L(l,"uPlate",0,F.sharp),L(l,"uFrosted",1,(ae=F.soft)==null?void 0:ae.texture),L(l,"uHalf",2,(xe=F.half)==null?void 0:xe.texture),L(l,"uFill",3,(re=F.fill)==null?void 0:re.texture),L(l,"uShape",4,D==null?void 0:D.texture);const Mt=t.height-Dt-lt;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(wt,Mt,nt,lt),e.enable(e.SCISSOR_TEST),e.scissor(wt,Mt,nt,lt),e.clear(e.COLOR_BUFFER_BIT);for(const ft of W(st,T,rt,nt,lt)){const Nt=st.flatMap((jt,ie)=>ft.mask&1<<ie?[ie]:[]);e.uniform1i(l.slots.get("uCount")||null,Nt.length),e.uniform1iv(l.slots.get("uNear")||null,Nt),e.scissor(wt+ft.x,t.height-Dt-ft.y-ft.h,ft.w,ft.h),e.drawArrays(e.TRIANGLES,0,3)}if(e.disable(e.SCISSOR_TEST),!vt)return;e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,vt.frame);const[Gt,de]=ut?[ut.at.x,tt[1]-ut.at.y-lt]:[0,0],_t=[Gt,de,Gt+nt,de+lt];e.blitFramebuffer(wt,Mt,wt+nt,Mt+lt,..._t,e.COLOR_BUFFER_BIT,e.NEAREST),w.printed={...w.view}},W=(w,R,E,T,F)=>{const I=Math.max(R.merge*6,16,R.shadow>0?80:0),D=48,[Q,H]=[D/T*E.w,D/F*E.h],st=w.map(({w:tt,h:ut,flex:nt},lt)=>{const rt=ne(nt),vt=Math.max(1,Math.abs(rt[0])+Math.abs(rt[2]),Math.abs(rt[1])+Math.abs(rt[3])),wt=tt/2+I*vt+(Math.abs(rt[0])*Q+Math.abs(rt[2])*H)/2,Dt=ut/2+I*vt+(Math.abs(rt[1])*Q+Math.abs(rt[3])*H)/2;return{back:rt,outX:wt,outY:Dt,x:Et[lt*4],y:Et[lt*4+1]}}),it=[];let ht=[];for(let tt=0;tt<F;tt+=D){const ut=[];for(let nt=0;nt<T;nt+=D){const lt=(nt/D+.5)*Q,rt=(tt/D+.5)*H;let vt=0;st.forEach(({back:Mt,outX:Gt,outY:de,x:_t,y:ae},xe)=>{const[re,ft]=[lt-_t,rt-ae];Math.abs(Mt[0]*re+Mt[2]*ft)<Gt&&Math.abs(Mt[1]*re+Mt[3]*ft)<de&&(vt|=1<<xe)});const wt=ut[ut.length-1],Dt=Math.min(D,T-nt);(wt==null?void 0:wt.mask)===vt?wt.w+=Dt:ut.push({x:nt,y:tt,w:Dt,h:Math.min(D,F-tt),mask:vt})}ht=ut.map(nt=>{const lt=ht.find(({x:rt,w:vt,mask:wt})=>rt===nt.x&&vt===nt.w&&wt===nt.mask);return lt?(lt.h+=nt.h,lt):(nt.mask&&it.push(nt),nt)})}return it},q=(w,R,E,T)=>{const{look:F,plate:I,map:D,light:Q}=w,{body:H,copy:st,full:it}=E,ht=V(H.rest),tt=Math.max(1-H.rest,0),ut=J(Math.PI/2,-Math.PI/12,V(tt)),{w:nt,h:lt,pull:rt,bend:vt,own:wt,coat:Dt}=R,{tint:Mt,filled:Gt,vibrant:de}=E.settings(),_t=E.view,ae=I.area||_t,xe=Math.max(1,Math.round(_t.w*T)),re=Math.max(1,Math.round(_t.h*T)),{x:ft,y:Nt}=k(E,xe,re),jt=H.x-nt/2,ie=ge(vt,[H.sx,0,0,H.sy]),ve=ge(wt,ie),Zt={x:vt[0]*jt+rt.x,y:vt[1]*jt+rt.y},{control:Fe}=E.settings(),Jt=Fe==="slider"||Fe==="switch",hn=Jt&&!Gt,Te=qe(Mt==="auto"?"#ffffff":Mt),{m:Pe}=D;st.items.forEach((be,He)=>Qt.set([be.x,be.y,be.w,be.h],He*4)),p(f,{uSize:[_t.w,_t.h],uScale:T,uLive:I.sharp?1:0,uOrigin:[_t.x,_t.y],uPlateRect:[ae.x,ae.y,ae.w,ae.h],uPageOrigin:[D.x,D.y],uPrintRect:Object.values(w.printed),uInkRect:st.area?Object.values(st.area):[0,0,.001,.001],uHalf:[H.w/2,H.h/2],uCenter:[nt/2+Zt.x,lt/2+Zt.y],uBack:ne(ie),uHome:[R.x+wt[0]*Zt.x+wt[2]*Zt.y,R.y+wt[1]*Zt.x+wt[3]*Zt.y],uTurn:ve,uGrid:[H.x,lt/2,H.sx,H.sy],uItems:Qt,uWarp:[H.out,36,H.face,H.magnify],uBody:[it*(Jt?.3:.15)*F.refraction*tt,Math.max(it*(Jt?.18:.1)*tt,.01),Jt?0:it/19*tt,tt],uReach:[Jt?0:it*.2*tt,Math.max(it*.16*tt,.01),it*.16,Gt?1:0],uSlant:[Math.cos(ut),Math.sin(ut)],uShell:[Jt?J(.15,.4,Dt.shade):.1,Jt?.1*tt:0,hn?1:0,Dt.shade],uPill:[Te.r,Te.g,Te.b,Te.a],uRest:[ht,Mt==="auto"&&!Jt?1:0,2.2,de?1:0],uDrop:Fe==="slider"?[.14*ht,5,1,0]:[0,1,0,0],uInkRow:Gt?.5:1,uFine:T*bn(ve),uShine:F.shine,uRim:[V(2/v.dpr,2/3,1),.7*V(v.dpr-2,0,1)],uLight:[Math.cos(Q.value),Math.sin(Q.value)]}),e.uniformMatrix2fv(f.slots.get("uPage")||null,!1,Pe),e.uniform1i(f.slots.get("uCount")||null,st.items.length),L(f,"uPlate",0,I.sharp),L(f,"uPrint",1,w.print.texture),L(f,"uInk",2,st.texture),j(null,ft,t.height-Nt-re,xe,re)},$=w=>{w.texture??(w.texture=b()),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w.texture),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,w.canvas)},et=(w,R)=>{const E=w.area;let T=1;R.forEach(({x:I,y:D,w:Q,h:H},st)=>{ue.set([(I-E.x)/E.w,(D-E.y)/E.h,Q/E.w,H/E.h],st*4),T=Math.max(T,Q,H)}),x(N,mt,1),p(r,{uSize:[1,1],uSpot:ue,uLod:Math.max(0,Math.log2(T*w.scale/5))}),L(r,"uPlate",0,w.sharp),j(N.frame,0,0,mt,1),e.bindBuffer(e.PIXEL_PACK_BUFFER,Z),e.bufferData(e.PIXEL_PACK_BUFFER,mt*4,e.STREAM_READ),e.readPixels(0,0,mt,1,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);const F=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),()=>{if(e.getSyncParameter(F,e.SYNC_STATUS)!==e.SIGNALED)return null;const I=new Uint8Array(mt*4);return e.deleteSync(F),e.bindBuffer(e.PIXEL_PACK_BUFFER,Z),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,I),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),I}},xt=({kept:w,fresh:R},E)=>{Pt(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,_),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,E),p(i,{}),L(i,"uSource",0,_),j(null,0,0,1,1);const T=(F,I)=>{F.globalCompositeOperation=I,F.imageSmoothingEnabled=!1,F.drawImage(t,0,t.height-1,1,1,0,0,F.canvas.width,F.canvas.height)};T(w,"destination-out"),T(R,"destination-in"),w.globalCompositeOperation="source-over",w.drawImage(R.canvas,0,0)},at=w=>{var R;K(w),(R=w.canvas)==null||R.remove(),e.deleteTexture(w.sharp),[w.half,w.soft,w.fill].forEach(kt),Object.assign(w,{sharp:null,half:null,soft:null,fill:null,canvas:null,list:null})},kt=w=>{w&&(e.deleteTexture(w.texture),e.deleteFramebuffer(w.frame))};return{canvas:t,gl:e,ready:m,upload:Y,uploadEnd:P,uploadShape:ct,blend:U,endFade:K,soften:yt,tone:z,draw:G,drawLens:q,stamp:$,flush:Pt,plan:A,isWaiting:B,sample:et,develop:xt,release:at,discard:kt}},Wt=1/60,Io=["x","y"],Se=(t,e,[n,s],o)=>{const a=2*Math.PI/n,r=t.value-e,i=Math.exp(-a*s*o);if(t.target=e,s>=1){const h=t.speed+a*r,m=i*(r+h*o);t.value=e+m,t.speed=i*h-a*m;return}const c=a*Math.sqrt(1-s*s),u=(t.speed+s*a*r)/c,l=Math.cos(c*o),f=Math.sin(c*o),d=i*(r*l+u*f);t.value=e+d,t.speed=i*c*(u*l-r*f)-s*a*d},Ce=(t,e)=>Object.assign(t,{value:e,target:e,speed:0}),Oe=(t,[e,n],s)=>{Math.hypot(t.value-t.target,n*t.speed*e/Math.PI)<s&&Ce(t,t.target)},Ha=({value:t,target:e,speed:n})=>t===e&&!n,Ga=t=>1-.7**(t/Wt),Xa=(t,e,n,s)=>{let o=e;for(;o>1e-6;){const a=Math.max(Wt-t,0),r=a<o+Wt*.2,i=r?Math.min(a,o):o;if(n(i),t+=i,o-=i,!r)break;s(t),t=0}return t},ln=(t,e)=>{const n=Math.max(t,e,1),s=Math.max(Math.min(t,e),1),o=n>=120,a=o?V((s-44)/116):0,r=o?V((n-44)/116):0,i=[J(.262,.314,r),.625],c=[J(.4,.36,r),J(.375,.6,r)];return{hold:i,free:c,swell:J(16,4,a)/n,give:o?J(6e3,24e3,a):2e3,wash:1-a,lamp:o?J(.3,.2,a):1,size:Math.min(s*1.5,160)}},Fo=(t=0,e=0,n=0)=>({held:!1,roams:!1,from:{x:t,y:e},at:{x:t,y:e},moved:0,lamp:Yt(),size:Yt(n),x:Yt(t),y:Yt(e)}),ke=(t=0)=>({at:t,speed:0,slow:0,pace:0,surge:0}),Wa=()=>({since:0,size:null,trip:{x:0,y:0},sx:Yt(1),sy:Yt(1),x:Yt(),y:Yt(),flows:[ke(),ke()],wash:Yt(),spots:[Fo()]}),Bo=({spots:t,x:e,y:n,sx:s,sy:o,trip:a})=>t[0].held?{x:e.value*s.value+a.x,y:n.value*o.value+a.y}:{...a},Ya=(t,e,n,s,o)=>{const a=Fo(V(e,0,s),V(n,0,o),ln(s,o).size),r=t.spots.find(({lamp:c})=>c.value>0);r&&(r.held=!1),Object.assign(a,{held:!0,from:{x:e,y:n},at:{x:e,y:n}}),t.spots=r?[a,r]:[a],t.size={w:s,h:o},t.since=0;const i=Bo(t);t.flows=[ke(i.x),ke(i.y)]},Ka=({spots:[t]},e,n)=>{const{from:s,at:o}=t;Math.abs(e-o.x)+Math.abs(n-o.y)<.01||(t.at={x:e,y:n},t.moved=Math.max(t.moved,1e-6),t.roams||(t.roams=Math.hypot(e-s.x,n-s.y)>50))},Va=t=>{t.spots[0].held=!1,t.since=0,t.flows=[ke(t.trip.x),ke(t.trip.y)]},eo=(t,e,n,s)=>{const o=V(e,0,n)-V(t,0,n),a=Math.max(0,Math.abs(e-t)-.75*Math.abs(o));return Math.sign(e-t)*Math.min(32/n,a/s)},Qa=(t,e,n)=>{const s=Ga(n),o=Math.abs(t.pace);t.slow=J(t.slow,t.speed,s),t.pace=J(t.pace,t.slow,s),t.surge=J(t.surge,(Math.abs(t.pace)-o)/n,s),t.speed=(e-t.at)/n,t.at=e,Math.max(Math.abs(t.speed),Math.abs(t.slow),Math.abs(t.pace))<.05&&Math.abs(t.surge)<.1&&Object.assign(t,ke(e))},no=(t,e,n,s)=>{const{flows:o,spots:a,sx:r,sy:i,x:c,y:u}=t,[{held:l,from:f,at:d}]=a,{swell:h,give:m}=ln(e,n),[p,b]=l?[eo(f.x,d.x,e,m),eo(f.y,d.y,n,m)]:[0,0],g=Math.abs(p)-Math.abs(b),[x,y]=o.map(({surge:Z})=>V(Z*1e-5,-.25,.25)),[C,N]=[Math.min(1,100/e),Math.min(1,100/n)],_=l?h:0;r.target=1+s*(_+g+(x-y)*C),i.target=1+s*(_-g-(x-y)*N),c.target=s*e*(p-x*C*Math.sign(o[0].pace)/2),u.target=s*n*(b-y*N*Math.sign(o[1].pace)/2)},Za=({size:t,spots:e},n)=>!e[0].held&&t!==null&&Math.abs(n-t.w)>t.w*.005,Ja=(t,e,n,s,o)=>{const{held:a,roams:r,at:i,lamp:c,size:u}=t,l=ln(e,n);t.moved&&(t.moved+=s);const f=2*Math.PI*t.moved,d=[J(.0015,.15,(1+f)*Math.exp(-f)),1],h=a?l.lamp*(r?.5:1):0;return Se(c,h,[a&&!r?.1:o,1],s),Se(u,l.size*(a?r?2:1:4),[.5,1],s),Se(t.x,V(i.x,0,e),d,s),Se(t.y,V(i.y,0,n),d,s),()=>{Oe(c,[.5,1],.01),Oe(u,[.5,1],l.size*(a?.005:.001)),Oe(t.x,d,.645),Oe(t.y,d,.645)}},tr=(t,e,n,s,o)=>{const{sx:a,sy:r,x:i,y:c,wash:u,flows:l}=t,f=ln(e,n),{held:d}=t.spots[0],[h,m]=Za(t,e)?[[.3,.8],.18]:[f.free,.5],p=d?f.hold:h,b=[d?.1:m,1];let g=[];no(t,e,n,s);const x=Math.min(o,.25);t.since=Xa(t.since,x,L=>{for(const j of[a,r,i,c])Se(j,j.target,p,L);Se(u,d?f.wash:0,b,L),g=t.spots.map(j=>Ja(j,e,n,L,m))},L=>{for(const Y of[a,r,i,c])Oe(Y,p,.001);Oe(u,b,.01),g.forEach(Y=>Y());const j=Bo(t);Io.forEach((Y,P)=>Qa(l[P],j[Y],L)),no(t,e,n,s)}),t.spots=t.spots.filter(({lamp:L},j)=>!j||L.value>0);const[{lamp:y,size:C,x:N,y:_}]=t.spots,Z=y.value>0||d?[y,C,N,_]:[];return l.some(({speed:L,slow:j,pace:Y,surge:P})=>L||j||Y||P)||t.spots.length>1||![a,r,i,c,u,...Z].every(Ha)},v={stage:null,sheets:new Map,pages:new Map,probe:null,desk:null,pointer:null,frame:0,turn:0,time:0,awake:0,dpr:1,running:!1,failed:!1,calm:!1,solid:!1,stark:!1,beforePaint:null,stop:null,retire:void 0,resting:!1,spent:0,pace:{gaps:[],level:0,start:0,hold:0,retry:0,wait:1500,stuck:0,rising:!1},steady:!1,due:0,turns:new Map},bt=(t=260)=>{const e=performance.now();v.awake=Math.max(v.awake,e+t),!(v.frame||!v.sheets.size)&&(e-v.time>100&&(v.time=e-16),v.frame=requestAnimationFrame(_n))},oo=new Map;let ee=null;const qe=t=>{var u;const e=oo.get(t);if(e)return e;ee??(ee=Ft().getContext("2d",{willReadFrequently:!0})),ee.fillStyle="#ffffff",ee.fillStyle=t;const n=/^#(..)(..)(..)$|^rgba\((.+)\)$/.exec(ee.fillStyle);let s=((u=n==null?void 0:n[4])==null?void 0:u.split(",").map(Number))??(n==null?void 0:n.slice(1,4).map(l=>parseInt(l,16)));if(!s){ee.clearRect(0,0,1,1),ee.fillRect(0,0,1,1);const[l,f,d,h]=ee.getImageData(0,0,1,1).data;s=[l,f,d,h/255]}const[o,a,r,i=1]=s,c={r:o/255,g:a/255,b:r/255,a:i};return oo.set(t,c),c},Do=({r:t,g:e,b:n})=>.2126*t**2.2+.7152*e**2.2+.0722*n**2.2,un=t=>t.parentElement||t.getRootNode().host||null,_o=({host:t})=>Do(qe(getComputedStyle(un(t)||t).color))>.4,No=t=>t.ink&&t.settings().adaptive?t.ink==="light":_o(t),jo=t=>{const{tint:e,tintOpacity:n}=t.settings(),s=v.stark?.96:v.solid?.88:0,o=e==="auto"||s>0&&n<.3,a=No(t),r=qe(o?a?"#1a1a1b":"#ffffff":e);return{auto:o,dim:a,color:r,cover:Math.max(n,s)*r.a}},Ie=({bodies:t})=>t.filter(({settings:e})=>!e().bare),$o=t=>V((t-64)/96),er=({r:t,g:e,b:n},s)=>{const o=[t,e,n],a=Math.max(t,e,n),r=Math.min(t,e,n),i=(a+r)/2;if(a-r<.004){const g=i*1.1875-.25;return{deepR:g,deepG:g,deepB:g,r:g+.3125,g:g+.3125,b:g+.3125,even:1}}const c=i*(s?1.0877:.6),u=(s?.955:1.2)*(1-Math.abs(2*c-1))/(1-Math.abs(2*i-1)),l=o.map(g=>V(c+(g-i)*u,0,s?1.2:1)),[f,d,h]=o.map((g,x)=>J(g,l[x],s?-.286:1.1765)),[m,p,b]=o.map((g,x)=>J(g,l[x],s?1.597:0));return{deepR:f,deepG:d,deepB:h,r:m,g:p,b,even:0}},nr=t=>{const{auto:e,dim:n,color:s,cover:o}=jo(t);return{...t.coat,...!e&&er(s,n),a:e?0:o,veil:V(o/.7),shade:n?1:0,solid:e?V((o-.7)/.3):0}},Uo=t=>t.hasAttribute("data-glass")||t.childElementCount>0&&[...t.children].every(Uo),De=({map:t,body:e})=>{if(!e)return{x:0,y:0,w:0,h:0};const{m:n}=t,s=e.x+e.w/2,o=e.y+e.h/2,a=Math.abs(n[0])*e.w+Math.abs(n[2])*e.h,r=Math.abs(n[1])*e.w+Math.abs(n[3])*e.h;return{x:t.x+n[0]*s+n[2]*o-a/2,y:t.y+n[1]*s+n[3]*o-r/2,w:a,h:r}},Cn=({root:t,sheets:e},n)=>{const s=[...e];if(s.some(({plate:f})=>{var d;return(d=f.list)==null?void 0:d.some(h=>n.contains(h.node))}))return!0;if(Uo(n))return!1;const o=s.filter(f=>f.visible&&f.body&&!f.host.contains(n));if(!o.length)return!1;const{left:a,top:r,width:i,height:c}=n.getBoundingClientRect(),u=t.getBoundingClientRect(),l={x:a-u.left,y:r-u.top,w:i,h:c};return!i||o.some(f=>Ne(l,Ct(De(f),70)))},en=({reaches:t},e)=>{for(const n of e)for(const s of t.keys())(n.contains(s)||s.contains(n))&&t.delete(s)},or=({type:t,attributeName:e,addedNodes:n,removedNodes:s})=>t==="attributes"?/^(style|aria-value)/.test(e):t==="characterData"||[...n,...s].every(o=>o instanceof Text),qo=(t,e=()=>!0,n=!1)=>{var s;for(const{pieces:o}of t)for(const a of o)if(!(!a.lenses.size||!e(a)))for(const r of a.lenses)r.stale=!0,(s=r.copy).due||(s.due=n)},Ho=(t=!1)=>{t&&yn.clear();for(const e of v.pages.values())e.shifted=!0,e.bald.clear(),t&&pe(e,[e.root]);qo(v.sheets.values(),void 0,t),bt()},pe=(t,e,{hover:n=!1,light:s=!1}={})=>{const o=new Set;for(const r of e){const i=r instanceof Element?r:r instanceof Node?r.parentElement:null;i&&!cn(i)&&o.add(i)}if(!o.size)return;const a=[...o];if(qo(t.sheets,({host:r})=>a.some(i=>i!==r&&i.contains(r))),o.size>60)t.shifted=!0,t.bald.clear();else if(n||s)en(t,o);else{const r=new Set([...o].map(i=>i.parentElement||i));en(t,r);for(const i of r)for(const c of t.bald)i.contains(c)&&t.bald.delete(c)}if(o.size>60)t.touched.add(t.root);else for(const r of o)Cn(t,r)?t.touched.add(r):t.doubt=!0;t.stale||(t.stale=t.touched.size>0),bt()},Go=({root:t})=>{var e;return((e=t.getAnimations)==null?void 0:e.call(t,{subtree:!0}))||[]},Xo=t=>Go(t).flatMap(({playState:e,effect:n,timeline:s})=>{const o=n instanceof KeyframeEffect?n.target:null;return e==="running"&&o&&s===document.timeline?[o]:[]}),sr=t=>{const e=v.pages.get(t);if(e)return e;const n={root:t,reaches:new Map,bald:new Set,shifted:!0,linked:!1,sheets:new Set,order:[],entries:[],marks:new Map,pinned:!1,backing:"#ffffff",scanned:[],touched:new Set([t]),changed:new Set,movers:new Set,version:0,stale:!0,doubt:!1,moving:!0,next:0,seen:0,close:()=>{c.disconnect(),u.disconnect(),i.forEach(([l,f])=>t.removeEventListener(l,f,!0)),v.pages.delete(t)}},s=()=>pe(n,[t]),o=l=>pe(n,[l.target]),a=()=>{n.shifted=!0,n.moving=!0,bt()},r=({target:l,relatedTarget:f})=>{const d=f,h=l,m=(p,b)=>{let g=p;for(;g!==t&&g.parentElement&&!g.parentElement.contains(b);)g=g.parentElement;return g};h.contains(d)||pe(n,[m(h,d),d&&t.contains(d)?m(d,h):null],{hover:!0})},i=[...["transitionrun","animationstart"].map(l=>[l,a]),...["load","loadeddata","play","pause","seeked","input","focusin","focusout","toggle","fullscreenchange"].map(l=>[l,o]),["pointerover",r]];i.forEach(([l,f])=>t.addEventListener(l,f,{capture:!0,passive:!0}));const c=new MutationObserver(l=>pe(n,new Set(l.map(f=>f.target)),{light:l.every(or)}));c.observe(t,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const u=new ResizeObserver(s);return u.observe(t),v.pages.set(t,n),n},ar=({host:t},{root:e})=>{const n=e.getBoundingClientRect();let s=null,{position:o}=getComputedStyle(t);for(let a=t.parentElement;a&&a!==e&&a!==document.body&&o!=="fixed";a=a.parentElement){const r=getComputedStyle(a),i=r.position!=="static";if(o==="absolute"&&!i||(o=r.position,r.overflowX==="visible"||r.overflowY==="visible"))continue;const{left:c,top:u,width:l,height:f}=a.getBoundingClientRect(),d={x:c-n.left,y:u-n.top,w:l,h:f};s=s?le(s,d):d}return s},rr=(t,e,n)=>{const s=ar(t,e),o=Ct(n,200);return s?ze(Ct(n,30),le(o,s)):o},Wo=()=>v.turn%An[v.pace.level]>0,ir=(t,e)=>{const{root:n}=t,s=[...t.sheets].filter(c=>c.visible&&c.body);if(!s.length)return;if(t.moving){const c=new Set(Xo(t)),u=l=>l.matches("[data-glass]")||l.querySelector("[data-glass]");t.moving=!1;for(const l of new Set([...c,...t.movers])){const f=Cn(t,l);f&&t.touched.add(l),t.moving||(t.moving=c.has(l)&&!!(f||u(l)))}en(t,c),t.movers=c,t.stale||(t.stale=t.touched.size>0),t.moving&&bt()}const o=s.map(c=>le(Ct(De(c),60),c.root));if(o.every(c=>t.scanned.some(u=>je(u,c)))){if(!t.stale&&!(t.doubt&&e>t.seen+400))return;if(e<t.next||Wo()){bt();return}}const a=performance.now(),r=new Map(s.map((c,u)=>[c,rr(c,t,o[u])]));if((t.shifted||t.linked)&&t.reaches.clear(),t.shifted=!1,Object.assign(t,zo(t,r,v.sheets),{scanned:[...r.values()],backing:_a(n),changed:t.touched,touched:new Set,version:t.version+1,stale:!1,doubt:!1,moving:!0,seen:e}),t.version%50===0)for(const c of[t.reaches,t.bald])for(const u of c.keys())u.isConnected||c.delete(u);t.linked=Go(t).some(({timeline:c})=>c!==document.timeline),t.pinned||(t.pinned=t.linked),t.next=e+(performance.now()-a)*4;const i=c=>t.marks.get(c)??t.entries.length;t.order=[...t.sheets].sort((c,u)=>i(c)-i(u))},$e=t=>{if(!t)return dt;const e=v.turns.get(t);if(e)return e;const n=Po(t)?dt:$e(un(t)),s=Mn(getComputedStyle(t)),o=s?ge(n,s):n;return v.turns.set(t,o),o},In=t=>{const{left:e,top:n,width:s,height:o}=t.getBoundingClientRect(),a=$e(t),r=a.every((c,u)=>Math.abs(c-dt[u])<1e-5),i=t.clientLeft;return{x:e+s/2,y:n+o/2,w:Math.max(0,(r?s:t.offsetWidth)-i*2),h:Math.max(0,(r?o:t.offsetHeight)-t.clientTop*2),m:r?dt:a,edge:i}},cr=(t,e,n)=>{const{spot:s,seen:o}=t,a=i=>{if(!o||n<.001)return 0;const c=(s[i]-o[i])/n,u=c-e[i]/n;return Math.abs(c)<Math.abs(u)?c:u},r={x:a("x"),y:a("y")};return t.seen={...s},r},Yo=({spot:t,turn:e,w:n,h:s},{x:o,y:a})=>{const r=ne(e),[i,c]=[o-t.x,a-t.y];return[r[0]*i+r[2]*c+n/2,r[1]*i+r[3]*c+s/2]},lr=(t,e,n,s)=>{const{w:o,h:a,press:r}=t,i=v.calm||e.bare?0:e.elasticity,c=cr(t,n,s);r.trip={x:r.trip.x+c.x*s,y:r.trip.y+c.y*s},t.held&&Ka(r,...Yo(t,t.held));const u=tr(r,o,a,i,s),[l,f]=[r.sx.value,r.sy.value],d={x:r.x.value*l,y:r.y.value*f},h=Math.max(Math.abs(l-1),Math.abs(f-1))<.001&&Math.hypot(d.x,d.y)<.05;t.bend=h?dt:[l,0,0,f],t.pull=h?{x:0,y:0}:d;const{x:m,y:p}=t.pull,b=h?"":`matrix(${l.toFixed(6)},0,0,${f.toFixed(6)},${m.toFixed(4)},${p.toFixed(4)})`;b!==t.css&&Object.assign(t.content.style,{transform:b,willChange:b&&"transform"});const g=Math.round(r.wash.value*(1-t.coat.shade)*100)/100;return g!==t.glow&&t.content.style.setProperty("--glass-press",`${g}`),Object.assign(t,{css:b,glow:g}),t.flex=h?t.own:ge(t.own,t.bend),u},ur=(t,e,n)=>{if(t.presence===1)return!1;e&&(t.age+=n);const s=V((t.age-t.delay)/.8);return t.presence=1-(1-s)**3,t.content.style.opacity=s===1?"":V(s*1.9-.35).toFixed(3),!0},fr=(t,{x:e,y:n,w:s,h:o,m:a})=>{const{root:r}=t.page,{left:i,top:c,width:u,height:l}=r.getBoundingClientRect(),f=r===document.documentElement,d=t.corner?{x:i-t.corner.x,y:c-t.corner.y}:{x:0,y:0};return t.root={x:0,y:0,w:f?Math.max(u,r.scrollWidth):u,h:f?Math.max(l,r.scrollHeight):l},t.corner={x:i,y:c},t.map={m:a,x:e-(a[0]*s+a[2]*o)/2-i,y:n-(a[1]*s+a[3]*o)/2-c},t.gain=bn(a),d},Ko=(t,e)=>{const s=e?as(e,t):{background:"",boxShadow:"",backdropFilter:"",webkitBackdropFilter:""},o=e?JSON.stringify(s):"";t.plain!==o&&(t.plain=o,t.content.style.opacity="",Object.assign(t.host.style,s))},dr=(t,e,n,s)=>{const o=ne(e.m);let a=!1,[r,i,c,u]=[1/0,1/0,-1/0,-1/0];t.bodies=[];for(const l of t.pieces){const f=l.host===t.host?e:In(l.host),{w:d,h}=f,m=t.bodies.length===mt;if((m||l.plain)&&Ko(l,m&&!l.settings().bare?t.look:null),!d||!h||m)continue;t.bodies.push(l);const p=l.settings(),b=f.x-e.x,g=f.y-e.y;l.x=o[0]*b+o[2]*g+e.w/2,l.y=o[1]*b+o[3]*g+e.h/2,l.w=d,l.h=h,l.spot={x:f.x,y:f.y},l.turn=f.m,l.own=f===e?dt:ge(o,f.m),l.radius=V(p.borderRadius-f.edge,0,Math.min(d,h)/2),a=ho(l.coat,nr(l),s)||a,a=lr(l,p,n,s)||a;for(const _ of l.lenses)a=ks(l,_,s)||a;a=ur(l,t.shown,s)||a;const{flex:x,pull:y}=l,C=(Math.abs(x[0])*d+Math.abs(x[2])*h)/2,N=(Math.abs(x[1])*d+Math.abs(x[3])*h)/2;r=Math.min(r,l.x+y.x-C),i=Math.min(i,l.y+y.y-N),c=Math.max(c,l.x+y.x+C),u=Math.max(u,l.y+y.y+N)}return t.body=t.bodies.length?{x:r,y:i,w:c-r,h:u-i}:null,a},Vo=({shadow:t},e)=>t>.5?J(44,64,e):t>0?J(17,54,e):3,hr=(t,e)=>{const{look:n,map:s,corner:o,bulk:a}=t,r=Ct(e,Vo(n,a)),i=t.frame;if(!i||!je(i,r)||i.w>r.w+90||i.h>r.h+90){const{x:h,y:m,w:p,h:b}=Ct(r,i?16:2);t.frame={x:Math.floor(h),y:Math.floor(m),w:Math.ceil(p)+1,h:Math.ceil(b)+1}}const{x:c,y:u,w:l,h:f}=t.frame,d=h=>s.m===dt?(Math.round(h*v.dpr)-h*v.dpr)/v.dpr:0;t.view={x:c+d(s.x+o.x+c),y:u+d(s.y+o.y+u),w:l,h:f}},Qo=({lightAngle:t})=>(t-90)*Math.PI/180,mr=(t,e,n,s)=>{const{light:o,gain:a}=t,r=Qo(e);let i=0;if(e.followPointer&&v.pointer&&!v.calm){const c=v.pointer.x-n.x,u=v.pointer.y-n.y,l=Math.max(0,Math.abs(c)-n.w*a/2),f=Math.max(0,Math.abs(u)-n.h*a/2),d=V(1-Math.hypot(l,f)/260)*V(Math.hypot(c,u)/60),h=Math.atan2(u,c)-r;i=V(Math.atan2(Math.sin(h),Math.cos(h))*.7,-1.3,1.3)*d*d*(3-2*d)}return o.target=r+i,_s(o,40,11,s)},pr=t=>{const{outline:e,look:n}=t,s=Math.min(n.frost/10,1);t.bulk=0,t.haze=0;for(const{w:o,h:a,coat:r}of Ie(t)){const i=$o(e?e.thick*o*2:Math.min(o,a));t.bulk=Math.max(t.bulk,i),t.haze=Math.max(t.haze,J(1.43,7.6*i,r.veil)*s)}t.haze=Math.round(Math.hypot(t.haze,Math.max(n.frost-10,0))*8)/8},gr=(t,e)=>{const n=t.material(),s=v.solid?Math.max(n.frost,14):n.frost,o=In(t.host),a=fr(t,o);t.look.merge=n.merge;let r=ho(t.look,{...n,frost:s},e);return r=dr(t,o,a,e)||r,t.body?(pr(t),hr(t,t.body),mr(t,n,o,e)||r):r},Zo=t=>{var e,n,s;(e=v.stage)==null||e.release(t.plate),(n=v.stage)==null||n.discard(t.print),Object.assign(t,{print:null,printed:null}),((s=v.probe)==null?void 0:s.sheet)===t&&(v.probe=null),t.panes.splice(0).forEach(o=>o.remove())},Fn=t=>{Zo(t),Ot(t.canvas,1,1),Object.assign(t,{sign:[],frame:null})},Bn=({changed:t},e,n,s)=>(e==null?void 0:e.length)===n.length&&n.every(({node:o,box:a,state:r},i)=>{const c=e[i],{x:u,y:l,right:f,bottom:d}=c.box;return a.x===u&&a.y===l&&a.right===f&&a.bottom===d&&o===c.node&&r.alpha===c.state.alpha})&&![...t].some(o=>o!==s&&n.some(a=>o.contains(a.node))),Jo=t=>{const{page:e}=t,n=e.entries[e.marks.get(t)??-1];return n&&"effects"in n?n.effects:[]},Sn=(t,e,n,s)=>{const{plate:o,page:a}=t;o.canvas??(o.canvas=po(t.canvas.parentElement)),Ot(o.canvas,Math.max(1,Math.round(n.w*s)),Math.max(1,Math.round(n.h*s)));const r=o.canvas.getContext("2d",{alpha:!1});return o.live=Co(r,e,n,s,a.backing,Jo(t)),o.canvas},xr=(t,e,n,s)=>{const o=v.stage;try{return o.endFade(t.plate),o.upload(t.plate,Sn(t,e,n,s)),!0}catch{return!1}},ts=({node:t,box:e,state:{style:n}})=>{const s=t instanceof HTMLImageElement?t.currentSrc:"",o=[e.x,e.y,e.right,e.bottom,...e.m];return[s,...o,...ea.map(a=>n[a])].join("|")},vr=(t,e,n)=>{const{effects:s,style:o}=n.state,a=s[s.length-1],r=e.filter(i=>i!==n);return Number(o.opacity)<1&&(a==null?void 0:a.alpha)===Number(o.opacity)&&!Jo(t).includes(a)&&!r.some(i=>n.node.contains(i.node))&&!s.some(({tone:i})=>i)&&e.every(({live:i,murky:c,state:u})=>!i&&!c&&u.effects.every(({blend:l})=>l==="source-over"))},br=(t,e,n,s)=>{const{plate:o,page:a}=t,{area:r,scale:i}=o,c=o.list,u=n.filter(b=>b!==s),l=!c.some(({node:b})=>b===s.node),f=c.filter(({node:b})=>b!==s.node);if(!Bn(a,f,u,s.node)||!vr(t,n,s))return null;const d=s.state.effects[s.state.effects.length-1],{alpha:h}=d,m=Xt.count;let p=null;try{d.alpha=1;const b=e.uploadEnd(Sn(t,n,r,i));return d.alpha=h,Xt.count>m?(e.gl.deleteTexture(b),null):(l?(p=o.sharp,o.sharp=null):p=e.uploadEnd(Sn(t,u,r,i)),{node:s.node,look:ts(s),low:p,high:b})}catch{return d.alpha=h,null}},wr=(t,e,n)=>{const{plate:s,page:o}=t,{fade:a}=s,r=a&&n.find(({node:f})=>f===a.node),[i,c]=[n,s.list].map(f=>f.filter(({node:d})=>d!==(a==null?void 0:a.node)));if(!(a&&Bn(o,c,i,a.node)&&(!r||ts(r)===a.look))){const f=n.filter(({node:h})=>o.changed.has(h));if(f.length!==1)return!1;const d=br(t,e,n,f[0]);if(!d)return!1;e.endFade(s),s.fade=d}const l=n.find(({node:f})=>f===s.fade.node);return e.blend(s,s.fade,l?Number(l.state.style.opacity):0),Object.assign(s,{list:n,version:o.version,haze:-1,misty:!1}),En(t,e),!0},En=({plate:t,haze:e,bodies:n,look:s},o)=>{const a=t.misty||s.frost>0&&Ie({bodies:n}).some(({coat:r})=>r.veil>0);return t.haze===e&&t.misty===a?!1:(e>0&&t.haze!==e&&(o.soften(t,e*t.scale,"soft"),o.soften(t,e*t.scale*.5,"half")),a&&!t.misty&&o.soften(t,15.5*t.scale,"fill"),Object.assign(t,{haze:e,misty:a}),!0)},yr=(t,e)=>{const{pace:n}=v;if(e<=0||e>1e3){n.gaps=[];return}n.gaps.push(e);const s=n.gaps.reduce((i,c)=>i+c,0);if(n.gaps.length<(s>400?4:10))return;const o=s/n.gaps.length,a=n.gaps.filter(i=>i>20).length>1,r=An.length-1;if(n.gaps=[],a){if(t<n.hold)return;if(n.level===r){if(o<n.start*.97||++n.stuck<4)return;n.stuck=0,n.level=0,n.hold=t+15e3}else n.level||(n.start=o),n.wait=n.rising?Math.min(n.wait*2,3e4):1500,n.level=Math.min(r,n.level+(o>30?2:1)),n.rising=!1,n.stuck=0,n.retry=t+n.wait}else{if(!n.level||t<n.retry)return;n.level--,n.rising=!0,n.retry=t+n.wait}},Mr=()=>v.resting||Wo(),Sr=(t,e)=>{const{state:n}=t,s={...Lo,alpha:e,active:!0};return{...t,state:{...n,alpha:n.alpha*e,effects:[s,...n.effects]}}},Er=(t,e)=>{const{page:n,plate:s}=t,o=t.corner,a=De(t),r=Math.max(1/Math.min(t.look.zoom,t.material().zoom,1)-1,0)*Math.max(a.w,a.h),i=Math.max(J(44,68,t.bulk),t.haze*2.5+8)+r/2,c=le(Ct(a,i),t.root);if(!(c.w>=1&&c.h>=1))return!1;const u=n.marks.get(t)??n.entries.length,{cutout:l}=t.look,f=n.order.filter(K=>K!==t&&!(l&&K.host.contains(t.host))),d=new Set(l?n.order.filter(K=>!f.includes(K)).map(({canvas:K})=>K):[]),h=f.filter(K=>K.body&&(n.marks.get(K)??1/0)<u),m=h.filter(K=>Ne(De(K),a)),p=h.map(K=>{const ct=le(De(K),a);return{host:K.host,alpha:V(Math.min(ct.w,ct.h)/18)}}),b=K=>n.entries.slice(0,u).flatMap(ct=>{if(!("node"in ct)||d.has(ct.node)||!Ne(ct.reach,K))return[];const yt=p.find(({host:Et,alpha:At})=>At<1&&Et.contains(ct.node));return yt?yt.alpha?[Sr(ct,yt.alpha)]:[]:[ct]});e.isWaiting(m)&&e.flush();const g=V(t.material().zoom,1,1.6),x=m.every(K=>s.lower.get(K)===K.drawn),y=s.zoom===g&&s.dpr===v.dpr&&s.cut===l,C=s.sharp&&y&&(!s.live||Mr())&&s.area&&je(s.area,c);if(C&&(s.version===n.version||Bn(n,s.list,b(s.area)))&&(s.version=n.version,x))return s.churn=0,En(t,e);if(C&&x&&s.list&&wr(t,e,b(s.area)))return!0;s.churn++;const N=K=>Math.floor(K*v.dpr)/v.dpr,_=K=>{const ct=le(Ct(c,K),t.root),yt=N(ct.x+o.x)-o.x,Et=N(ct.y+o.y)-o.y;return{x:yt,y:Et,w:Math.ceil(ct.x+ct.w-yt),h:Math.ceil(ct.y+ct.h-Et)}},Z=s.area&&!je(s.area,c),O=_(120),L=Z&&s.churn<3&&!b(O).some(K=>K.sealed)?O:_(8),j=b(L),Y=Math.min(v.dpr*g,Math.sqrt(Rn/(L.w*L.h))),P=performance.now();if(t.blind=j.some(K=>K.sealed)||!xr(t,j,L,Y),s.live&&(v.spent+=performance.now()-P),s.version=n.version,t.blind)return e.release(s),Object.assign(s,{area:null,live:!1}),!0;const U=new Map(h.map(K=>[K,K.drawn]));return Object.assign(s,{area:L,scale:Y,list:j,zoom:g,cut:l,lower:U,dpr:v.dpr,haze:-1,misty:!1}),En(t,e),!0},kr=({w:t,h:e,press:{size:n}})=>n&&t>n.w*1.02?Math.min(t,n.w*e/n.h):t,es=({wash:t,spots:e})=>[t.value,...e.flatMap(({lamp:n,x:s,y:o,size:a})=>n.value?[n,s,o,a].map(({value:r},i)=>i?r/50:r):0)],Rr=({view:t,map:e,look:n,light:s,gain:o,outline:a,bodies:r,haze:i})=>{const c=[...Object.values(t),e.x,e.y,...e.m,s.value*.05,o,i,(a==null?void 0:a.id)||0];c.push(...Object.values(n).map(Number),r.reduce((f,{lenses:d})=>f+d.size,0));const u=r.map(({radius:f,presence:d,coat:{veil:h,shade:m,solid:p},settings:b})=>[f,d,Number(b().bare),h,m,p]),l=r.map(({x:f,y:d,w:h,h:m,flex:p,coat:b,pull:g,press:x})=>[f,d,h,m,...p,g.x,g.y,...Object.values(b),...es(x)]);return[c,...u,...l].map(f=>f.map(d=>Math.round(d*2e3)).join())},ns=({x:t,y:e,w:n,h:s,flex:o,pull:a})=>{const r=Math.abs(o[0])*n+Math.abs(o[2])*s,i=Math.abs(o[1])*n+Math.abs(o[3])*s;return{x:t+a.x-r/2,y:e+a.y-i/2,w:r,h:i}},Ar=(t,e)=>Ct(ns(t),Math.max(Vo(e,$o(Math.min(t.w,t.h))),e.merge*6,16)),Tr=(t,e)=>Math.max(...[t.x-e.x,t.y-e.y,t.x+t.w-e.x-e.w,t.y+t.h-e.y-e.h].map(Math.abs))>.2,Pr=(t,e,n,s)=>{const o=t.sign;if(t.outline||o.length!==e.length||o[0]!==e[0])return null;const{bodies:a,look:r}=t,i=a.flatMap((c,u)=>{const l=t.covers[u];if(o[u+1]!==e[u+1]||Tr(n[u],l))return[n[u],l];n[u]=l;const f=o[u+1+a.length]!==e[u+1+a.length];return!f&&(!s||c.settings().bare)?[]:[Ct(ns(c),r.merge*(f?6:2)+3)]});return i.length?le(i.reduce(ze),t.view):null},Or=(t,e,n)=>{const{plate:s,map:o,look:a,bodies:r}=t,{probe:i}=v;if((i==null?void 0:i.sheet)===t){const l=i.read();if(!l)return!0;v.probe=null;const f=i.bodies.map(({w:m,h:p})=>m*p),d=f.reduce((m,p)=>m+p,0),h=[0,1,2].map(m=>{const p=f.reduce((b,g,x)=>b+l[x*4+m]*g,0);return V(p/d/255*a.brightness)});for(const m of i.bodies){const{a:p,veil:b}=m.coat,{tint:g,adaptive:x}=m.settings();if(!x)continue;const y=g==="auto",{r:C,g:N,b:_}=qe(y?"#ffffff":g),[Z,O,L]=y?h:[C,N,_].map((U,K)=>J(h[K],U,p)),j=y?J(.4,_o(m)?.42:.12,b):.3,P=Do({r:Z,g:O,b:L})>j*(m.ink==="dark"?.8:1.2)?"dark":"light";P!==m.ink&&m.onInk(P),m.ink=P}}if(!t.inkDue||!s.sharp||!r.some(l=>l.settings().adaptive)||!mo())return!1;if(v.probe||n<t.inkAt)return!0;t.inkDue=!1,t.inkAt=n+140;const{m:c}=o,u=r.map(({x:l,y:f,w:d,h})=>({x:o.x+c[0]*l+c[2]*f-d*.4,y:o.y+c[1]*l+c[3]*f-h*.35,w:d*.8,h:h*.7}));return v.probe={sheet:t,bodies:r,read:e.sample(s,u)},!0},os=({saturation:t,brightness:e},n,s)=>`blur(${n}px) saturate(${t*(1+1.6*s)}) brightness(${e})`,ss=t=>{const e=t?`url("${t.replace(/["\\\n]/g,encodeURIComponent)}") center / contain no-repeat`:"";return{mask:e,webkitMask:e}},as=(t,e,n)=>{const{color:s,cover:o}=jo(e),[a,r,i]=[s.r,s.g,s.b].map(l=>l*255),c=os(t,Math.max(t.frost,6),o),u=(l,f)=>`inset ${l}px ${l}px 0 0.5px rgb(255 255 255 / ${f*t.shine})`;return{borderRadius:n?"":`${e.settings().borderRadius}px`,background:`rgb(${a} ${r} ${i} / ${Math.max(o,s.a*.16)})`,boxShadow:`${u(.5,.4)}, ${u(-.5,.25)}, 0 8px 28px rgb(0 0 0 / ${.26*t.shadow})`,backdropFilter:c,webkitBackdropFilter:c,...ss(n)}},zr=t=>{const{look:e,canvas:n,outline:s,panes:o,blind:a,haze:r}=t,i=Ie(t);for(;o.length>(a?i.length:0);)o.pop().remove();a&&i.forEach(({x:c,y:u,w:l,h:f,radius:d,pull:h,flex:m,presence:p,coat:b},g)=>{const x=os(e,Math.max(r,3),b.veil*.7);o[g]||(o[g]=document.createElement("div"),n.before(o[g]));const y=c+h.x-l/2,C=u+h.y-f/2;Object.assign(o[g].style,{position:"absolute",left:"0",top:"0",width:`${l}px`,height:`${f}px`,borderRadius:`${d}px`,transform:`translate(${y}px,${C}px) matrix(${m.join()},0,0)`,opacity:String(p),pointerEvents:"none",backdropFilter:x,webkitBackdropFilter:x,...ss(s==null?void 0:s.url)})})},Lr=({host:t,page:e})=>{for(let n=t;n&&n!==e.root;n=un(n))if(getComputedStyle(n).opacity==="0")return!0;return!1},Cr=t=>!Ie(t).length&&_e(t).every(({body:e,settings:n})=>e.rest===1&&qe(fs(n())).a===1),rs=({visible:t,view:e,body:n,shaped:s,outline:o,flat:a})=>t&&e&&n&&!a&&(!s||o),is=({view:t,gain:e})=>{const{w:n,h:s}=t;return Math.min(v.dpr*Math.max(e,.5),Math.sqrt(Rn/(n*s)),4032/Math.max(n,s))},Ir=t=>{if(!rs(t))return[];const e=Ie(t).length?[Ct(t.view,16)]:[];for(const s of t.bodies)for(const o of s.lenses)hs(s,o),e.push(o.view);const n=is(t);return e.map(({w:s,h:o})=>[Math.round(s*n),Math.round(o*n)])},Fr=(t,e,n)=>{if(!rs(t))return t.sign.length&&Fn(t),!1;if(Lr(t))return t.sign.length&&t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),t.sign=[],!1;const s=Cr(t),o=!s&&Er(t,e),a=!s&&t.plate.live,r=Rr(t);let i=!1,c=!1;const u=is(t),l=r.join()!==t.sign.join()||t.scale!==u,f=a&&An[v.pace.level]>1;if(o&&f&&!l)t.owed=!0;else if(o||l||t.owed){const d=t.bodies.map(m=>Ar(m,t.look)),h=o||t.owed;e.draw(t,u,t.scale===u?Pr(t,r,d,h):null),zr(t),i=!t.shown,c=!0,Object.assign(t,{sign:r,scale:u,covers:d,owed:!1,inkDue:!0,shown:!0})}for(const d of t.bodies)for(const h of d.lenses)Qr(t,d,h,e,t.scale,c);return Or(t,e,n)||a||i},cs=t=>{var e;v.turn++;for(const{root:n}of v.pages.values())for(const s of n.getElementsByTagName("canvas"))!((e=Je.get(s))!=null&&e.known)&&!cn(s)&&s.width&&s.height&&yo(s,t)},Br=(t,e)=>{const n=V((e-v.time)/1e3,0,.05);let s=!1;v.steady&&yr(e,e-v.time),v.time=e,v.dpr=Math.min(window.devicePixelRatio||1,3),v.turns.clear(),v.resting=performance.now()<v.due,v.spent=0,cs(t);for(const r of v.sheets.values())r.watch(),r.visible&&(s=gr(r,n)||s);const o=[...v.pages.values()];o.forEach(r=>ir(r,e));const a=o.flatMap(({order:r})=>r);t.plan(a.flatMap(Ir));for(const r of a)s=Fr(r,t,e)||s;t.flush(),v.spent>12&&(v.due=performance.now()+Math.min(250,(v.spent-12)*2)),v.steady=s||performance.now()<v.awake,v.steady&&!v.frame&&(v.frame=requestAnimationFrame(_n))},Dr=({host:t},e,n)=>{const{style:s}=t,o=e??Object.fromEntries(Object.keys(n).map(a=>[a,s[a]??""]));return Object.assign(s,n),o},_r=({pieces:t,onPlain:e})=>{for(const n of t)n.late&&!n.bared&&e(n)},Nr=({pieces:t})=>{for(const e of t)e.bared&&(Object.assign(e.host.style,e.bared),Object.assign(e,{presence:1,bared:null}))},Dn=()=>{var t;(t=v.stop)==null||t.call(v),v.sheets.forEach(Fn),Object.assign(v,{stage:null,failed:!0}),v.sheets.forEach(e=>e.pieces.forEach(e.onPlain))},jr=t=>{if(v.stage)try{Br(v.stage,t)}catch(e){Dn(),reportError(e)}},so=t=>{const e=V((t-v.time)/1e3,0,.05);let n=!1;Object.assign(v,{frame:0,time:t}),v.turns.clear();for(const{pieces:s,visible:o}of v.sheets.values())for(const a of s){if(!o||!a.lenses.size)continue;const{x:r,y:i,w:c,h:u,m:l}=In(a.host);if(!(!c||!u)){Object.assign(a,{w:c,h:u,turn:l,spot:{x:r,y:i}});for(const f of a.lenses)n=ks(a,f,e)||n,ps(a,f)}}n&&v.failed&&(v.frame=requestAnimationFrame(_n))},_n=t=>{var s,o,a;v.frame=0;const e=[...v.sheets.values()].some(({pieces:r})=>[...r].some(({lenses:i})=>i.size)),n=v.failed?"failed":(s=v.stage)==null?void 0:s.ready(e);n==="failed"?(Dn(),so(t)):n?(v.running||v.sheets.forEach(Nr),v.running=!0,(o=v.beforePaint)==null||o.call(v,()=>jr(t))):v.stage&&(v.sheets.forEach(_r),(a=v.beforePaint)==null||a.call(v,()=>cs(null)),so(t),bt())},$r=()=>{const t=document.createElement("div");let e=null;const n=new ResizeObserver(()=>{const s=e;e=null,s==null||s()});return t.style.cssText="position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none;contain:strict",t.dataset.glassStage="",document.body.append(t),n.observe(t),v.desk=t,v.beforePaint=s=>{e=s,t.style.width=t.style.width==="1px"?"2px":"1px"},()=>{n.disconnect(),t.remove(),v.desk=null}},Ur=()=>{const t=()=>[window.devicePixelRatio,...document.fonts||[]].filter(s=>typeof s=="number"||s.status==="loaded");let e=[t().length,window.devicePixelRatio].join();const n=setInterval(()=>{const s=[t().length,window.devicePixelRatio].join();if(s!==e&&Ho(!0),e=s,v.frame||document.hidden)return;let o=!1;for(const a of v.pages.values()){const r=[...a.sheets].filter(i=>i.visible);if(r.some(i=>i.body)){a.moving=!0;const i=Xo(a);en(a,i),o||(o=a.doubt||i.some(c=>Cn(a,c)))}for(const i of r){const{left:c,top:u,width:l,height:f}=i.host.getBoundingClientRect(),d=[c,u,l,f].join();o||(o=d!==i.place),i.place=d}}o&&bt()},240);return()=>clearInterval(n)},qr=()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)"),e=window.matchMedia("(prefers-reduced-transparency: reduce)"),n=window.matchMedia("(prefers-contrast: more)"),s=window.matchMedia("(prefers-color-scheme: dark)"),o=()=>{Object.assign(v,{calm:t.matches,solid:e.matches,stark:n.matches}),bt()},a=({pointerType:l,clientX:f,clientY:d})=>{l!=="touch"&&(v.pointer={x:f,y:d},[...v.sheets.values()].some(h=>h.visible&&h.material().followPointer)&&bt())},c=[[window,"pointermove",a],[window,"pointerdown",a],[window,"scroll",({target:l})=>{const f=l===document;for(const d of v.pages.values())(f?!d.pinned:!d.root.contains(l))||(d.shifted||(d.shifted=!f),d.touched.add(f?d.root:l),d.stale=!0);bt()}],[window,"resize",()=>Ho()],[t,"change",o],[e,"change",o],[n,"change",o],[s,"change",()=>v.pages.forEach(l=>pe(l,[l.root]))]];c.forEach(([l,f,d])=>l.addEventListener(f,d,{capture:!0,passive:!0}));const u=[$r(),Ur()];clearTimeout(v.retire),o(),v.stop=()=>{c.forEach(([l,f,d])=>l.removeEventListener(f,d,!0)),u.forEach(l=>l()),cancelAnimationFrame(v.frame),Object.assign(v,{frame:0,stop:null}),v.turns.clear(),v.retire=setTimeout(()=>{var l,f;[ye,Me,he].forEach(d=>d.clear()),(f=(l=v.stage)==null?void 0:l.gl.getExtension("WEBGL_lose_context"))==null||f.loseContext()},4e3)}},ls=()=>{const t=qa(),e=()=>{if(v.sheets.size){if(v.stage??(v.stage=ls()),!v.stage){Dn();return}for(const n of v.sheets.values()){Object.assign(n.plate,{sharp:null,half:null,soft:null,fill:null,version:-1}),Object.assign(n,{print:null,printed:null});for(const{copy:s}of _e(n))Object.assign(s,{texture:null,due:!0});n.outline&&(n.outline.texture=v.stage.uploadShape(n.outline)),n.sign=[]}bt()}};return t==null||t.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault(),Object.assign(v,{stage:null,probe:null}),setTimeout(e,300)}),t},Hr=({host:t,canvas:e,pieces:n,root:s,shaped:o,material:a,onPlain:r})=>{v.failed||(v.stage??(v.stage=ls())),v.stage?v.stop||qr():v.failed=!0;const i=sr(s),c={host:t,canvas:e,pieces:n,page:i,shaped:o,material:a,onPlain:r,ctx:e.getContext("2d"),bodies:[],look:{},light:Yt(Qo(a())),plate:{canvas:null,sharp:null,half:null,soft:null,fill:null,area:null,list:null,lower:new Map,live:!1,cut:!1,scale:1,zoom:1,dpr:1,haze:-1,misty:!1,version:-1,fade:null,churn:0},panes:[],outline:null,print:null,printed:null,scale:1,root:{x:0,y:0,w:0,h:0},corner:null,map:{m:dt,x:0,y:0},gain:1,bulk:0,haze:0,body:null,frame:null,view:null,place:"",sign:[],covers:[],visible:!0,flat:!1,shown:!1,blind:!1,owed:!1,drawn:0,inkAt:0,inkDue:!1,watch:()=>{for(const{host:d}of n)u.has(d)||(u.add(d),f.observe(d))},setOutline:(d,h=!1)=>{const{stage:m}=v;c.outline&&(m==null||m.gl.deleteTexture(c.outline.texture));const p=performance.now();c.outline=d&&m?{...d,id:p,texture:m.uploadShape(d)}:null,c.shaped=!!c.outline,c.flat=h,h&&n.forEach(r),bt()},destroy:()=>{var d;f.disconnect(),c.setOutline(null),Zo(c),v.sheets.delete(t),i.sheets.delete(c),i.order=i.order.filter(h=>h!==c),i.stale=!0,i.sheets.size||i.close(),v.sheets.size||(d=v.stop)==null||d.call(v)}},u=new WeakSet,l=new Set,f=new IntersectionObserver(d=>{for(const{target:h,isIntersecting:m}of d)m?l.add(h):l.delete(h);c.visible=l.size>0,c.visible||Fn(c),bt()},{rootMargin:"160px"});return v.sheets.set(t,c),i.sheets.add(c),i.order.push(c),i.stale=!0,bt(),c},Gr=({host:t,content:e,settings:n,lenses:s,delay:o,onInk:a})=>{const r=o===null||window.matchMedia("(prefers-reduced-motion: reduce)").matches,i={host:t,content:e,settings:n,onInk:a,ink:null,delay:o||0,age:0,presence:r?1:0,late:!1,bared:null,x:0,y:0,w:0,h:0,radius:0,own:dt,flex:dt,css:"",glow:0,plain:"",coat:{r:1,g:1,b:1,deepR:1,deepG:1,deepB:1,even:0},spot:{x:0,y:0},seen:null,held:null,turn:dt,bend:dt,pull:{x:0,y:0},press:Wa(),lenses:s,release:null,leave:()=>{var u;clearTimeout(c),(u=i.release)==null||u.call(i),Ko(i,null),Object.assign(e.style,{transform:"",willChange:""}),e.style.removeProperty("--glass-press")}},c=setTimeout(()=>{v.running||(i.late=!0,bt())},1500);return r&&(e.style.opacity=""),i},Xr=()=>{const t=e=>{e.preventDefault(),e.stopPropagation()};window.addEventListener("click",t,!0),setTimeout(()=>window.removeEventListener("click",t,!0),60)},us=(t,e,n,s=!1)=>{const{pointerId:o,pointerType:a,isTrusted:r}=t,i=["pointerup","pointercancel","contextmenu","blur"],c=f=>{f.pointerId===o&&e(f.clientX,f.clientY,f.timeStamp/1e3)},u=f=>{if(s&&f.type==="contextmenu"&&a==="touch"&&r){f.preventDefault();return}f.type.startsWith("pointer")&&f.pointerId!==o||(l(),n(f.type!=="pointerup",f.timeStamp/1e3))},l=()=>{window.removeEventListener("pointermove",c),i.forEach(f=>window.removeEventListener(f,u))};return window.addEventListener("pointermove",c),i.forEach(f=>window.addEventListener(f,u)),l},Wr=(t,e)=>{const n={x:e.clientX,y:e.clientY};t.held||!t.w||(t.held=n,Ya(t.press,...Yo(t,n),t.w,t.h),t.release=us(e,(s,o)=>{Object.assign(n,{x:s,y:o}),bt()},()=>{t.held=null,Va(t.press),bt()}),bt())},_e=({bodies:t})=>t.flatMap(({lenses:e})=>[...e]),Re=({control:t})=>t==="slider"||t==="switch",fs=t=>{const{tint:e}=t;return e!=="auto"?e:Re(t)?"#ffffff":"transparent"},Yr=t=>{let e=t;for(;e.firstElementChild;)e=e.firstElementChild;return[t,e].map(n=>getComputedStyle(n).color).join("|")},Ye='a, button, label, [role="tab"], [role="radio"]',ds=t=>{const e=(r,i)=>{const c=r==null?void 0:r.closest(i);return!!(c&&c!==t&&t.contains(c))},n=[...t.querySelectorAll(Ye)].filter(r=>!e(r.parentElement,Ye)&&!e(r,"[data-glass-stage]")&&!e(r,"[inert]"));if(n.length>1)return n;const s=r=>[...r.children].filter(i=>!i.matches("[data-glass-stage]"));let o=s(t);for(;o.length===1&&o[0].childElementCount&&!o[0].matches(Ye);)o=s(o[0]);const a=r=>!r.innerHTML.trim()&&!r.matches(`${Ye}, img, svg, canvas, video`);return o.length===1&&a(o[0])?[]:o},Kr=(t,e,n,s)=>{const{copy:o,box:a,face:r}=n,{filled:i}=n.settings(),{w:c,h:u,spot:l,content:f}=e,d=i?[r,f]:[f],[h]=d,m=Math.max(v.dpr,2),p=$e(h)===dt,[b,g]=[l.x-c/2,l.y-u/2],x=U=>p?U*m-Math.floor(U*m):0,[y,C]=[x(b)/m,x(g)/m],N=[c,u,m,y.toFixed(2),C.toFixed(2),i,Xt.loads,...d.map(Yr)].join();if(!o.due&&o.mark===N)return!1;let _=d.some(U=>U.getAnimations({subtree:!0}).some(({playState:K})=>K==="running"));const[Z,O]=[Xt.lost,Xt.count],L={x:-8-y,y:-8-C,w:Math.ceil(c)+17,h:Math.ceil(u)+17},[j,Y]=[Math.round(L.w*m),Math.round(L.h*m)];o.canvas??(o.canvas=po(n.box)),o.area=L,Ot(o.canvas,j,Y*d.length);const P=o.canvas.getContext("2d");P.setTransform(1,0,0,1,0,0),P.clearRect(0,0,o.canvas.width,o.canvas.height),d.forEach((U,K)=>{const ct=U.getBoundingClientRect(),yt=Ct({x:0,y:0,w:ct.width,h:ct.height},40),{entries:Et}=zo({root:U,reaches:new Map,bald:new Set,movers:new Set},new Map([[t,yt]]),v.sheets),At=Et.filter(Bt=>"node"in Bt&&(U===r||!a.contains(Bt.node)));At.some(({sealed:Bt})=>Bt)&&Xt.lost++,_||(_=At.some(Bt=>Bt.live));const Tt=ne($e(U)),[qt,Kt]=[ct.width/2,ct.height/2];P.save(),P.setTransform(1,0,0,1,0,0),P.beginPath(),P.rect(0,Y*K,j,Y),P.clip(),Co(P,At,yt,m,"",[],Tt,{x:L.x-c/2+Tt[0]*qt+Tt[2]*Kt,y:L.y-u/2+Tt[1]*qt+Tt[3]*Kt-Y*K/m}),P.restore()}),Object.assign(o,{mark:N,due:_,lost:Xt.lost>Z||Xt.count>O}),_&&bt();try{o.lost||s.stamp(o)}catch{o.canvas.remove(),Object.assign(o,{canvas:null,lost:!0})}return!0},Vr=({settings:t,spots:e,body:n,copy:s})=>{const o=r=>Math.abs(r.x-n.x),a=t().filled||!Re(t())?e:[];s.items=a.length>Qe?[...a].sort((r,i)=>o(r)-o(i)).slice(0,Qe):a},fn=({box:t,settings:e,spots:n})=>getComputedStyle(t).visibility==="hidden"||!(n.length||Re(e())),hs=(t,e)=>{const{w:n,h:s,bend:o,pull:a,spot:r,turn:i}=t,{body:c}=e,[u,l]=Lt(e,e.motion.index,!0),f=Math.max(c.w,u)*1.25*o[0]/2+6,d=Math.max(c.h,l)*1.15*o[3]/2+5,h=n/2+o[0]*(c.x-n/2)+a.x,m=s/2+a.y,p=(g,x)=>i===dt?Math.floor((g+x)*v.dpr)/v.dpr-x:g,b=g=>Math.ceil(g/8)*8;e.view={x:p(h-f,r.x-n/2),y:p(m-d,r.y-s/2),w:b(f*2+1),h:b(d*2+14)}},Qr=(t,e,n,s,o,a)=>{if(fn(n)){n.sign&&n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),n.plain&&nn(e,n),n.sign="";return}const r=t.printed&&!t.blind&&Kr(t,e,n,s);if(!t.printed||t.blind||n.copy.lost){ps(e,n);return}hs(e,n),Vr(n);const{body:i,view:c}=n,{look:u,light:l}=t,{press:f,coat:d}=e,h=[...Object.values(i),...Object.values(c),...e.bend,e.pull.x,e.pull.y,d.shade];h.push(...es(f)),h.push(u.shine,u.refraction,l.value*.05,o);const{tint:m,vibrant:p}=n.settings(),b=`${h.map(y=>Math.round(y*2e3)).join()}|${m}|${p}`;if(!a&&!r&&b===n.sign)return;n.sign=b,s.drawLens(t,e,n,o),t.drawn++;const g=ne(e.bend),x=e.pull;n.box.style.transform=e.bend===dt?"":`matrix(${g[0].toFixed(6)},0,0,${g[3].toFixed(6)},${(-x.x*g[0]).toFixed(4)},${(-x.y*g[3]).toFixed(4)})`,n.plain&&nn(e,n)},ms=({content:t,w:e},{box:n},s)=>{const o=t.getBoundingClientRect();for(const a of t.children){if(!(a instanceof HTMLElement)||a.contains(n))continue;if(!s){a.style.clipPath="";continue}const{left:r,top:i}=a.getBoundingClientRect(),c=o.width/e||1,[u,l]=[s.x-(r-o.left)/c,s.y-(i-o.top)/c],f=Math.min(s.w,s.h)/2,[d,h,m]=[u+f,u+s.w-f,l+s.h].map(g=>g.toFixed(2)),p=`A${f.toFixed(2)} ${f.toFixed(2)} 0 0 1`,b=`M${d} ${l.toFixed(2)}H${h}${p} ${h} ${m}H${d}${p} ${d} ${l.toFixed(2)}Z`;a.style.clipPath=`path(evenodd, "M-999 -999H9999V9999H-999Z${b}")`}},nn=(t,e)=>{e.plain="",Object.assign(e.canvas.style,{background:"",borderRadius:"",boxShadow:""}),Object.assign(e.face.parentElement.style,{opacity:"",clipPath:""}),ms(t,e,null)},ps=(t,e)=>{if(fn(e)){e.plain&&nn(t,e);return}const{body:n,canvas:s,face:o}=e,a=e.settings(),[r,i]=[n.w*n.sx,n.h*n.sy],[c,u]=[n.x-r/2,(t.h-i)/2],l=No(t)?"rgb(255 255 255 / 0.14)":"rgb(0 0 0 / 0.08)",f=[u,t.w-c-r,t.h-u-i,c].map(p=>`${p.toFixed(2)}px`),d={width:`${r.toFixed(2)}px`,height:`${i.toFixed(2)}px`,transform:`translate(${c.toFixed(2)}px,${u.toFixed(2)}px)`,background:a.tint==="auto"&&!Re(a)?l:fs(a),borderRadius:"999px",boxShadow:Re(a)?"0 1px 8px rgb(0 0 0 / 0.16)":""},h=`inset(${f.join(" ")} round 999px)`,m=JSON.stringify(d);m!==e.plain&&(Object.assign(e,{plain:m,sign:""}),Ot(s,1,1),Object.assign(s.style,d),Object.assign(o.parentElement.style,a.filled?{opacity:"1",clipPath:h}:{opacity:"",clipPath:""}),ms(t,e,a.filled?{x:c,y:u,w:r,h:i}:null))},Zr=({box:t,face:e,canvas:n,settings:s},o)=>{const a={canvas:null,texture:null,area:null,items:[],mark:"",due:!0,lost:!1},r=()=>{a.due=!0,h.stale=!0,bt()},i=new MutationObserver(m=>{const p=({target:b,attributeName:g})=>b===o&&g==="style"||t.contains(b)&&!e.contains(b);m.every(p)||r()}),c=({type:m,target:p})=>{(m==="focusout"||p.matches(":focus-visible"))&&r()},u=["transitionrun","transitionend","animationstart","animationend","load","scroll"],l=["focusin","focusout"],f={touchAction:s().control==="tabs"?"none":"pan-y",userSelect:"none",webkitUserSelect:"none",webkitTouchCallout:"none",webkitTapHighlightColor:"transparent"},d=m=>m.preventDefault();Object.assign(o.style,f),o.addEventListener("dragstart",d),i.observe(o,{subtree:!0,childList:!0,characterData:!0,attributes:!0}),u.forEach(m=>o.addEventListener(m,r,{capture:!0,passive:!0})),l.forEach(m=>o.addEventListener(m,c));const h={box:t,face:e,canvas:n,settings:s,copy:a,ctx:n.getContext("2d"),view:null,sign:"",drawn:0,spots:[],nodes:[],sizes:new ResizeObserver(r),stale:!0,fit:"",full:0,mark:"",plain:"",body:{x:0,w:0,h:0,sx:1,sy:1,rest:1,out:0,face:0,magnify:1},motion:null,release:null,leave:m=>{var p,b,g;i.disconnect(),h.sizes.disconnect(),(p=h.release)==null||p.call(h),m&&Object.assign(o.style,Object.fromEntries(Object.keys(f).map(x=>[x,""]))),o.style.removeProperty("--glass-fill"),o.removeEventListener("dragstart",d),u.forEach(x=>o.removeEventListener(x,r,!0)),l.forEach(x=>o.removeEventListener(x,c)),h.plain&&nn({content:o,w:1},h),(b=a.canvas)==null||b.remove(),(g=v.stage)==null||g.gl.deleteTexture(a.texture)}};return h},Jr=.22,ti=.016,on=10,ei=110,$t=1e-6,ao=[.4,1],ro=[.6,.85],io={size:[98,54],warp:[0,9,0],rise:[.25,1],fall:[.25,1],kick:[0,0],settle:[.4,.85],follow:[.2,.85],wait:0},co={size:[37,24],magnify:1,rise:[.27,.625],fall:[.5,.7],kick:[17.33,2.527],follow:[.3,1]},oe={tabs:{...io,grow:[16,16],magnify:1.16,snap:t=>Math.floor(t+$t)},segments:{...io,grow:[24,16],magnify:1},switch:{...co,grow:[21,43/3],warp:[50,9,50],settle:[.3,1],wait:Wt,snap:t=>Math.round(t*3)/3},slider:{...co,grow:[20.35,13.2],warp:[50,0,0],settle:[.4,1],wait:0}},te=(t=0)=>({...Yt(t),bounce:[1,1]}),St=(t,e,n,s=0)=>{t.speed+=s*(e-t.target),Object.assign(t,{target:e,bounce:n})},gs=({value:t,target:e,speed:n},s=.001)=>Math.abs(t-e)<s&&Math.abs(n)<s*10,xs=t=>t*6.6/(12+.55*Math.abs(t)),Nn=({x:t,w:e,h:n,rest:s,out:o,face:a,magnify:r,sx:i,sy:c,drift:u})=>[t,e,n,s,o,a,r,i,c,u],Lt=({spots:t,settings:e},n,s)=>{const{control:o,width:a,height:r}=e(),{size:i,grow:c}=oe[o],u=Re({control:o})?null:t[n],[l,f]=[a,r].map((d,h)=>Number.isFinite(d)?Number(d):u&&[u.w,u.h][h]||i[h]);return s?[l+c[0],f+c[1]]:[l,f]},sn=({spots:t,settings:e,motion:n},s,o=!1)=>{const a=t.map((i,c)=>c).filter(i=>o||!t[i].off);if(!a.length)return n.index;const r=a.find(i=>Math.abs(s-t[i].x)<=t[i].w/2+$t);return e().control==="tabs"&&r!==void 0?r:a.reduce((i,c)=>Math.abs(s-t[c].x)<Math.abs(s-t[i].x)?c:i)},dn=(t,e)=>{const{control:n,inset:s}=t.settings(),o=Lt(t,0,!1)[0]/2;if(n==="tabs")return[o,e-o];if(n==="slider")return[s+o,e-s-o];const a=t.spots.map(({x:r})=>r);return[Math.min(...a),Math.max(...a)]},vs=(t,e,n)=>{const[s,o]=dn(t,e);return s+V(n,0,e)/e*(o-s)+xs(n-V(n,0,e))*1.135},Le=(t,e)=>{const{x:n,sx:s,drift:o}=e.motion;return(e.settings().control==="slider"?vs(e,t.w,n.value):n.value)+s.value*o.value},ni=({w:t,content:e},n)=>{const{value:s}=n.motion.x,[o,a]=dn(n,t),r=o+V(s,0,t)/t*(a-o),i=u=>V(1-Math.abs(u-r)/5.5),c=`${(r+(t-a)*i(a)-o*i(o)).toFixed(3)}px`;c!==n.mark&&(n.mark=c,n.copy.due=!0,e.style.setProperty("--glass-fill",c))},bs=t=>{const e=t.motion,{rise:n,warp:s,magnify:o,kick:a}=oe[t.settings().control],[r,i]=Lt(t,e.index,!0);!e.lifted&&gs(e.rest)&&Ce(e.out,s[0]),Object.assign(e,{lifted:!0,liftAt:1/0,liftedAt:e.clock}),St(e.w,r,e.uneven?ro:n,a[0]),St(e.h,i,e.uneven?ro:n,a[0]),St(e.rest,0,n,a[0]),St(e.out,s[1],n,a[0]),St(e.face,17.5,n,a[0]),St(e.magnify,o,n,a[0])},ws=t=>{const e=t.motion,{fall:n,warp:s,kick:o}=oe[t.settings().control],[a,r]=Lt(t,e.index,!1);Object.assign(e,{lifted:!1,leaving:!1}),St(e.w,a,n,o[1]),St(e.h,r,n,o[1]),St(e.out,s[2],n,o[1]),St(e.magnify,1,n,o[1]),St(e.rest,1,ao),St(e.face,0,ao)},ys=({clock:t,leaving:e,close:n,liftAt:s,liftedAt:o})=>e&&n&&s===1/0&&t>=o+Jr-$t,jn=t=>!t.leaving&&t.liftAt===1/0&&t.glideAt===1/0&&Nn(t).every((e,n)=>gs(e,n<3?.01:.001)),Ms=t=>{const e=t.motion,{wait:n}=oe[t.settings().control];n?e.liftAt=e.clock+n:bs(t)},$n=(t,e,n)=>{const s=t.motion;Math.abs(e-s.x.target)>$t&&St(s.x,e,n)},Un=t=>{const e=t.spots[t.motion.index];e&&$n(t,e.x,oe[t.settings().control].settle)},oi=(t,e,n,s,o)=>{var c;const a=e.motion,{control:r}=e.settings(),{index:i}=a;if(jn(a)&&(a.beatAt=a.clock),Object.assign(a,{held:!0,grabbed:!0,turned:!1,uneven:!1,first:i}),Object.assign(a,{finger:n,reach:0,side:0,movedAt:o,trail:[{time:o,x:n}]}),r==="slider"){if(a.grabbed=Math.abs(n-Le(t,e))<=Lt(e,0,!1)[0]/2+12,!a.grabbed)return;Ce(a.x,a.x.value),Object.assign(a,{origin:a.x.value,glideAt:1/0})}else{const u=s<0?sn(e,n):s;if(r==="segments"?Object.assign(a,{asked:u,grabbed:u===i}):r==="tabs"&&(a.index=u,a.uneven=Math.abs(Lt(e,u,!1)[0]-Lt(e,i,!1)[0])>.01,Un(e)),a.origin=((c=e.spots[a.index])==null?void 0:c.x)??a.x.value,!a.grabbed)return}Object.assign(a,{leaving:!1,close:!1}),Ms(e)},si=(t,e,n)=>{const s=t.trail[t.trail.length-1],o=n>s.time+$t,a=t.trail.filter(r=>r===s?o:r.time>n-.2);e!==s.x&&(t.movedAt=n),t.trail=[...a,{time:o?n:s.time,x:e}]},ai=(t,e,n,s)=>{const o=e.motion,{control:a}=e.settings(),{follow:r,snap:i}=oe[a],c=n-o.finger;if(o.reach=Math.max(o.reach,Math.abs(c)),!o.grabbed){a==="segments"&&(o.asked=sn(e,n));return}if(a==="slider"){si(o,n,s),o.side?Ce(o.x,o.origin+c-o.side*on):o.reach>=on&&(o.side=Math.sign(c));return}if(!o.reach||!e.spots.length)return;const[u,l]=dn(e,t.w),f=o.origin+c,d=V(f,u,l),h=a==="tabs"?d:d+xs(f-d);if(a==="switch"){const p=f<u-5-$t?0:f>l+5+$t?1:o.index;p!==o.index&&Object.assign(o,{index:p,turned:!0})}else{const p=Lt(e,o.index,!1)[0];o.index=sn(e,h);const b=Lt(e,o.index,!1)[0]-p;o.w.value+=b,o.w.target+=b}const m=Lt(e,o.index,!0)[0]/2;$n(e,i?i(h-m)+m:h,r)},Ss=(t,e)=>{const n=t.findIndex(a=>a.time>=e);if(n<1)return t[0];const[s,o]=[t[n-1],t[n]];return{time:e,x:J(s.x,o.x,(e-s.time)/(o.time-s.time))}},lo=(t,{time:e})=>{const n=t.filter(s=>s.time<e-$t).pop();return n&&Ss(t,Math.min(n.time,e-Wt))},uo=(t,e)=>(e.x-t.x)/(e.time-t.time),ri=(t,e,n)=>{const s=e.trail[e.trail.length-1],o=lo(e.trail,s),a=o&&lo(e.trail,o);let r=0;o&&n-e.movedAt<=.04&&(r=uo(o,s),a&&(r=J(r,uo(a,o),.8)));const i=Math.abs(r)>ei?Ss(e.trail,s.time-Wt).x-s.x+.099*r:0;Object.assign(e,{hurl:r,goal:V(e.x.value+i,0,t.w),glideAt:e.clock+.0198})},ii=(t,e)=>{const n=e.motion,[s,o]=dn(e,t.w);n.goal=V((n.finger-s)/(o-s))*t.w,St(n.x,n.goal,oe.slider.settle)},ci=(t,e,n,s)=>{const o=e.motion,{control:a}=e.settings();let r=!0;if(o.held=!1,a==="slider"){if(o.goal=V(o.x.value,0,t.w),o.side?ri(t,o,s?1/0:n):!o.grabbed&&!s&&o.reach<on&&ii(t,e),!o.grabbed)return}else s&&o.grabbed?o.index=o.first:a==="segments"&&!o.grabbed&&!s?(o.index=o.asked,Ms(e)):a==="switch"&&!o.turned&&(o.index=1-o.index),a==="tabs"&&(r=Math.abs(Le(t,e)-o.x.target)<8),Un(e);Object.assign(o,{leaving:o.lifted||o.liftAt<1/0,leftAt:o.clock,close:r,asked:o.index}),ys(o)&&ws(e)},li=t=>{const e=t.motion;e.glideAt=1/0,St(e.x,e.goal,oe.slider.settle),e.x.speed=e.hurl},fo=(t,e)=>{const n=e.motion,{control:s,value:o,onChange:a}=e.settings(),r=V((n.held?n.x.value:n.goal)/t.w),i=s==="slider"?Math.round(r*1e4)/1e4:n.index;i===n.told&&(n.held||o===void 0||o===i)||(n.told=i,a==null||a(i))},ui=(t,e,{x:n,y:s})=>{const o=e.motion;ys(o)&&ws(e);const a=v.calm?0:t.settings().elasticity,[r,i]=Lt(e,o.index,o.lifted),c=V((Math.min(r,i)-37)/33),[u,l]=[J(.1,.15,c),J(.1,.25,c)],f=[J(.444,.5,c),J(.56,.9,c)],d=o.push/J(2e3,2500,c),h=J(10,100,c),m=(u+l)/3,p=N=>{const _=V(N,-l,u);return a*(_+m*Math.tanh(.55*(N-_)/m))},b=p(d*Math.min(u,h/r));St(o.sx,1+b,f),St(o.sy,1+p(-d*Math.min(l,h/i)),f),St(o.drift,-Math.sign(o.smooth)*b*r/2,f);const g=Le(t,e),x=e.settings().control==="slider"?vs(e,t.w,o.x.target):o.x.target,y=n+g*s,C=Math.abs(o.smooth);o.pace=J(o.pace,o.seen===null?0:(y-o.seen)/Wt,.3),o.smooth=J(o.smooth,o.pace,.3),o.push=J(o.push,(Math.abs(o.smooth)-C)/Wt,.3),o.seen=y,o.leaving&&o.clock>=o.leftAt+Wt-$t&&Math.abs(g-x)<16&&(o.close=!0)},Es=(t,e,n,s)=>{const o=e.motion,a=o.seat??n,r=o.clock,i=r+s;for(;o.clock<i;){const c=o.beatAt<i-$t?o.beatAt:i,u=Math.max(o.clock,Math.min(i,c,o.liftAt,o.glideAt));for(const f of Nn(o))Se(f,f.target,f.bounce,u-o.clock);if(o.clock=u,u>=o.liftAt-$t&&bs(e),u>=o.glideAt-$t&&li(e),u>=i||u<o.beatAt-$t)continue;const l=(u-r)/s;o.beatAt+=Wt,ui(t,e,{x:J(a.x,n.x,l),y:J(a.y,n.y,l)})}o.seat=n},fi=(t,e,n)=>{const s=e.motion,o=V(n-s.ahead,0,.05);!o||!s.seat||(Es(t,e,s.seat,o),s.ahead+=o)},di=(t,e)=>{var i;const{control:n,value:s=0}=e.settings(),o=n==="slider"?0:V(Math.round(s),0,Math.max(e.spots.length-1,0)),[a,r]=Lt(e,o,!1);return{clock:0,beatAt:Wt,ahead:0,seat:null,first:o,index:o,asked:o,value:s,told:s,held:!1,grabbed:!1,turned:!1,uneven:!1,lifted:!1,leaving:!1,close:!1,finger:0,origin:0,reach:0,side:0,trail:[],movedAt:0,hurl:0,goal:0,liftAt:1/0,glideAt:1/0,liftedAt:-1/0,leftAt:-1/0,x:te(n==="slider"?V(s)*t.w:(i=e.spots[o])==null?void 0:i.x),w:te(a),h:te(r),rest:te(1),out:te(oe[n].warp[0]),face:te(),magnify:te(1),sx:te(1),sy:te(1),drift:te(),seen:null,pace:0,smooth:0,push:0}},hi=(t,e)=>{const{w:n,h:s,turn:o,content:a}=t,{control:r,inset:i,filled:c}=e.settings(),u=e.spots;if(e.stale=!1,r==="slider")return!1;if(r==="switch"){const[g,x]=Lt(e,0,!1),y=i+g/2;return e.spots=[y,n-y].map(C=>({x:C,y:s/2,w:g,h:x,off:!1})),!1}const l=c?e.face:a,f=ds(l);(f.length!==e.nodes.length||f.some((g,x)=>g!==e.nodes[x]))&&(e.sizes.disconnect(),f.forEach(g=>e.sizes.observe(g)),e.nodes=f);const d=ne(o),h=l.getBoundingClientRect(),[m,p]=o===dt?[h.width/n,h.height/s]:[1,1];e.spots=f.map(g=>{const x=g.getBoundingClientRect(),y=x.left-h.left+(x.width-h.width)/2,C=x.top-h.top+(x.height-h.height)/2,[N,_]=o===dt?[x.width,x.height]:[g.offsetWidth,g.offsetHeight];return{x:(d[0]*y+d[2]*C)/m+n/2,y:(d[1]*y+d[3]*C)/p+s/2,w:N/m,h:_/p,off:!N||g.matches(':disabled, [aria-disabled="true"]')}});const b=(g,x)=>Io.some(y=>Math.abs(g[y]-x[y])>.3)||Math.abs(g.w-x.w)>.3;return u.length>0&&(u.length!==e.spots.length||e.spots.some((g,x)=>b(g,u[x])))},mi=(t,e)=>{const n=e.motion,{control:s,value:o}=e.settings(),a=o!==n.told&&n.clock>n.leftAt+.1;if(o===void 0||n.held||o===n.value&&!a||(n.value=o,o===n.told))return;n.told=o;const{settle:r}=oe[s];if(s==="slider"){n.goal=V(o)*t.w,n.glideAt===1/0&&$n(e,n.goal,r);return}n.index=V(Math.round(o),0,Math.max(e.spots.length-1,0)),n.asked=n.index,St(n.w,Lt(e,n.index,n.lifted)[0],r),Un(e)},pi=(t,e)=>{var l;const n=e.motion;if(n.held)return;const{control:s,value:o=n.told}=e.settings(),a=jn(n);s!=="slider"&&(n.index=V(Math.round(o),0,Math.max(e.spots.length-1,0)));const[r,i]=Lt(e,n.index,n.lifted),c=s==="slider"?V(o)*t.w:(l=e.spots[n.index])==null?void 0:l.x,u=(f,d)=>{Math.abs(d-f.target)<.01||(a?Ce(f,d):St(f,d,f.bounce))};c!==void 0&&u(n.x,c),u(n.w,r),u(n.h,i)},ks=(t,e,n)=>{const{control:s,width:o,height:a,inset:r}=e.settings(),i=[t.w,s,o,a,r].join();if(e.stale||e.fit!==i){const f=hi(t,e);e.motion&&(f||e.fit!==i)&&pi(t,e),f&&(e.copy.due=!0),e.fit=i}const c=e.motion??(e.motion=di(t,e)),u=t.bend[0];mi(t,e),Es(t,e,{x:t.w/2*(1-u)+t.pull.x,y:u},Math.max(n-c.ahead,0)),c.ahead=Math.max(c.ahead-n,0);const l=!c.held&&jn(c);return l&&(Nn(c).forEach(f=>Ce(f,f.target)),Object.assign(c,{clock:0,beatAt:Wt,ahead:0,liftedAt:-1/0,leftAt:-1/0}),Object.assign(c,{seen:null,pace:0,smooth:0,push:0})),e.full=Lt(e,c.index,!0)[1],e.body={x:Le(t,e),w:Math.max(c.w.value,1),h:Math.max(c.h.value,1),sx:c.sx.value,sy:c.sy.value,rest:c.rest.value,out:c.out.value,face:c.face.value,magnify:c.magnify.value},s==="slider"&&ni(t,e),!l},Rs=({host:t,turn:e,w:n},s,o)=>{const{left:a,top:r,width:i,height:c}=t.getBoundingClientRect(),u=ne(e);return u[0]*(s-a-i/2)+u[2]*(o-r-c/2)+n/2},gi=(t,e)=>{const n=Rs(t,e.clientX,e.clientY);return[...t.lenses].filter(o=>o.motion&&!fn(o)).sort((o,a)=>Math.abs(Le(t,o)-n)-Math.abs(Le(t,a)-n))[0]},xi=(t,e)=>{const{metaKey:n,ctrlKey:s,shiftKey:o,altKey:a}=e,r=t.w&&!(n||s||o||a)?gi(t,e):null;if(!r||r.motion.held)return;const i=r.motion,{control:c}=r.settings(),u=Re({control:c}),l=(g,x)=>Rs(t,g,x),f=g=>{bt(),fi(t,r,g-ti-v.time/1e3)},d=ds(t.content),h=d.length===r.spots.length?d.findIndex(g=>g.contains(e.target)):-1,m=e.timeStamp/1e3,p=l(e.clientX,e.clientY);if(!u&&r.spots[h<0?sn(r,p,!0):h].off)return;f(m),oi(t,r,p,h,m);const b=i.index;r.release=us(e,(g,x,y)=>{f(y),ai(t,r,l(g,x),y),u&&i.grabbed&&fo(t,r)},(g,x)=>{const y=g||fn(r);f(x),ci(t,r,x,y),(!y||c==="switch")&&fo(t,r),!y&&(u||i.reach>on&&i.index!==b)&&Xr()},!0)},kn=ot.createContext(null),As=ot.createContext(null),vi=({backdrop:t})=>(ot.useEffect(()=>{const e=(t==null?void 0:t.current)||document.body,n=document.createElement("span");n.className="glass-surface__fps",n.style.position=e===document.body?"fixed":"absolute",n.dataset.glassFps="",e.append(n);let[s,o,a]=[0,0,0];const r=c=>{i=requestAnimationFrame(r),a++,(!o||c-o>1e3)&&([s,a]=[c,0]),o=c,!(c-s<500)&&(n.textContent=`${Math.round(a*1e3/(c-s))} fps`,[s,a]=[c,0])};let i=requestAnimationFrame(r);return()=>{cancelAnimationFrame(i),n.remove()}},[t]),null),Ts=({hostRef:t,pieces:e,look:n,backdrop:s,shape:o,showFps:a})=>{const r=ot.useRef(null),i=ot.useRef(null),c=ot.useRef(null),u=ot.useRef(n);return u.current=n,ot.useEffect(()=>()=>{var l;(l=i.current)==null||l.destroy(),i.current=null},[t,e,o]),ot.useEffect(()=>{var p,b;const l=(s==null?void 0:s.current)||document.documentElement;if(((p=i.current)==null?void 0:p.page.root)===l)return;(b=i.current)==null||b.destroy();const f=Hr({host:t.current,canvas:r.current,pieces:e,root:l,shaped:!!o,material:()=>u.current,onPlain:g=>{const{content:x,bared:y,settings:C}=g;x.style.opacity="",g.bared=C().bare?{}:Dr(g,y,as(u.current,g,o))}}),{url:d,outline:h=null,flat:m}=c.current||{};o&&d===o&&f.setOutline(h,m),i.current=f}),ot.useEffect(()=>{if(!o)return;const l=t.current,f=new Image;let d=!1,h=0,m=0;const p=(x,y=!1)=>{var C;c.current={url:o,outline:x,flat:y},(C=i.current)==null||C.setOutline(x,y)},b=()=>{const{offsetWidth:x,offsetHeight:y}=l;!d||!x||!y||Math.abs(m*y-x)<1.5&&x<h*1.3||(h=x,m=x/y,mo()?p(Ua(f,x,y,o)):p(null,!0))};/^(data|blob):/.test(o)||(f.crossOrigin="anonymous"),f.onload=()=>{d=!0,b()},f.onerror=()=>p(null),f.src=o;const g=new ResizeObserver(b);return g.observe(l),()=>{f.onload=null,f.onerror=null,g.disconnect()}},[o,t]),It.jsxs("div",{className:"glass-surface__stage","data-glass-stage":"","aria-hidden":"true",children:[It.jsx("canvas",{ref:r,className:"glass-surface__canvas"}),a&&It.jsx(vi,{backdrop:s})]})},bi=ot.forwardRef(({children:t,backdrop:e,merge:n=16,refraction:s=1,depth:o=20,zoom:a=1,dispersion:r=0,frost:i=10,saturation:c=1,brightness:u=1,shine:l=1,lightAngle:f=0,shadow:d=.5,followPointer:h=!1,showFps:m=!1,className:p="",...b},g)=>{const x=ot.useRef(null),y=ot.useMemo(()=>new Set,[]),C={refraction:s,depth:o,zoom:a,dispersion:r,frost:i,saturation:c,brightness:u,shine:l,lightAngle:f,shadow:d};return ot.useImperativeHandle(g,()=>x.current,[]),ot.useEffect(()=>bt()),It.jsxs("div",{ref:x,...b,className:`glass-group ${p}`,"data-glass":"",children:[It.jsx(Ts,{hostRef:x,pieces:y,look:{...C,followPointer:h,merge:n,cutout:!1},backdrop:e,showFps:m}),It.jsx(kn.Provider,{value:y,children:t})]})}),wi=ot.forwardRef(({children:t,width:e=200,height:n=80,borderRadius:s=28,shape:o,backdrop:a,refraction:r=1,depth:i=20,zoom:c=1,dispersion:u=0,frost:l=10,tint:f="auto",tintOpacity:d=.7,cutout:h=!1,bare:m=!1,saturation:p=1,brightness:b=1,shine:g=1,lightAngle:x=0,shadow:y=.5,elasticity:C=1,interactive:N=!0,followPointer:_=!1,adaptive:Z=!0,intro:O=!0,introDelay:L=0,showFps:j=!1,className:Y="",style:P,onPointerDown:U,...K},ct)=>{const yt=ot.useContext(kn),Et=ot.useMemo(()=>new Set,[]),At=ot.useMemo(()=>new Set,[]),Tt=ot.useRef(null),qt=ot.useRef(null),Kt=ot.useRef(null),Bt=ot.useMemo(()=>({lenses:At,contentRef:qt}),[At]),[Vt]=ot.useState(O&&!m?L:null),[ue,Ht]=ot.useState(null),fe={borderRadius:s,tint:f,tintOpacity:d,elasticity:C,interactive:N,bare:m,adaptive:Z&&!m},Qt=ot.useRef(fe);Qt.current=fe;const gt={refraction:r,depth:i,zoom:c,dispersion:u,frost:l,saturation:p,brightness:b,shine:g,lightAngle:x,shadow:y};ot.useImperativeHandle(ct,()=>Tt.current,[]),ot.useEffect(()=>{const Pt=yt||Et,M=Gr({host:Tt.current,content:qt.current,settings:()=>Qt.current,lenses:At,onInk:Ht,delay:Vt});return Kt.current=M,Pt.add(M),()=>{Pt.delete(M),M.leave(),bt()}},[yt,Et,At,Vt]),ot.useEffect(()=>bt());const se=Pt=>{U==null||U(Pt);const M=Kt.current;!M||Pt.button||Pt.defaultPrevented||Tt.current.contains(Pt.target)&&(N&&!m&&Wr(M,Pt),xi(M,Pt))};return It.jsxs("div",{ref:Tt,...K,className:`glass-surface ${Y}`,style:{borderRadius:o?void 0:s,...P,width:e,height:n},onPointerDown:se,"data-glass":"","data-ink":Z&&!m&&ue||void 0,children:[!yt&&It.jsx(Ts,{hostRef:Tt,pieces:Et,look:{...gt,followPointer:_,merge:0,cutout:h},backdrop:a,shape:o,showFps:j}),It.jsx("div",{ref:qt,className:"glass-surface__content",style:Vt===null?void 0:{opacity:0},children:It.jsx(As.Provider,{value:Bt,children:It.jsx(kn.Provider,{value:null,children:t})})})]})}),Mi=({children:t,control:e="tabs",value:n,width:s,height:o,inset:a=0,tint:r="auto",vibrant:i=!1,onChange:c})=>{const u=ot.useContext(As),l=ot.useRef(null),f=ot.useRef(null),d=ot.useRef(null),h=ot.Children.toArray(t).length>0,m={control:e,value:n,width:s,height:o,inset:a,tint:r,vibrant:i,filled:h,onChange:c},p=ot.useRef(m);return p.current=m,ot.useEffect(()=>{if(!u)return;const b=Zr({box:l.current,face:f.current,canvas:d.current,settings:()=>p.current},u.contentRef.current);return u.lenses.add(b),l.current.inert=!0,()=>{u.lenses.delete(b),b.leave(!u.lenses.size),bt()}},[u,h]),ot.useEffect(()=>bt()),It.jsxs("div",{ref:l,className:"glass-surface__lens","data-glass-stage":"","aria-hidden":"true",children:[It.jsx("canvas",{ref:d,className:"glass-surface__loupe"}),It.jsx("div",{className:"glass-surface__copy",children:It.jsx("div",{ref:f,className:"glass-surface__face",children:t})})]})};bi.displayName="GlassGroup";wi.displayName="GlassSurface";export{bi as GlassGroup,Mi as GlassLens,wi as default};
