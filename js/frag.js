const frag = `
  precision highp float;

  // Number of radial segments
  #define SEGMENTS 32.0

  // PI constant
  #define PI 3.141592653589

  const float IMAGE_V_OFFSET = 2.0 / 3.0;

  // Uniforms
  uniform float u_time;       // Elapsed time for animation
  uniform vec2 u_resolution;  // Canvas dimensions
  uniform vec2 u_mouse;       // Mouse position

  // Input texture
  uniform sampler2D image;

  // Texture coordinates from vertex shader
  varying vec2 v_texcoord;

  void main() {

    // Get UV coordinates
    vec2 uv = v_texcoord;

    // Remap UV coordinates from [0, 1] to [-1, 1], centering the origin
    uv = uv * 2.0 - 1.0;

    // Correct aspect ratio to maintain a circular shape
    uv.x *= u_resolution.x / u_resolution.y;

    // Normalize mouse coordinates
    vec2 mouse = u_mouse / u_resolution;

    // Calculate radius and angle using polar coordinates
    // Mouse X controls radial scaling
    float radius = length(uv) * mix(1.0, 2.0, mouse.x);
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

    // Animate kaleidoscope rotation
    angle += u_time * 0.2;
    angle += mouse.y;

    // Convert segment coordinates back into radians
    angle /= SEGMENTS;
    angle *= PI * 2.0;

    // Convert polar coordinates into Cartesian coordinates
    vec2 point = vec2(
      radius * cos(angle),
      radius * sin(angle)
    );

    // Offset and wrap texture coordinates
    point.y += IMAGE_V_OFFSET;
    point = fract(point);

    // Sample the image and output the final color
    gl_FragColor = texture2D(image, point);
  }
`;
