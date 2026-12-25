const frag = `
  precision highp float;

  // Number of radial segments
  #define SEGMENTS 12.0

  // PI constant
  #define PI 3.141592653589

  // Uniforms
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  // Input texture
  uniform sampler2D image;

  // Texture coordinates from vertex shader
  varying vec2 v_texcoord;

  void main() {

    // Get UV coordinates
    vec2 uv = v_texcoord;

    // Convert UV coordinates from 0.0-1.0 to -1.0-1.0
    uv = uv * 2.0 - 1.0;

    // Correct aspect ratio to maintain a circular shape
    uv.x *= u_resolution.x / u_resolution.y;

    // Calculate radius and angle
    float radius = length(uv);
    float angle = atan(uv.y, uv.x);

    // Convert angle into segment coordinates
    angle /= PI * 2.0;
    angle *= SEGMENTS;

    // Repeat and mirror alternate segments
    if (mod(angle, 2.0) >= 1.0) {
      angle = fract(angle);
    } else {
      angle = 1.0 - fract(angle);
    }

    // Animate the kaleidoscope rotation
    angle += u_time;

    // Convert segment coordinates back into radians
    angle /= SEGMENTS;
    angle *= PI * 2.0;

    // Convert polar coordinates into Cartesian coordinates
    vec2 point = vec2(
      radius * cos(angle),
      radius * sin(angle)
    );

    // Wrap texture coordinates
    point = fract(point);

    // Sample the image and output the final color
    gl_FragColor = texture2D(image, point);
  }
`;
