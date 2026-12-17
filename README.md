<img width="571" height="539" alt="image" src="https://github.com/user-attachments/assets/ac3fda1e-6452-40e7-a26d-052f3ad6f4c9" />

- Modelled the letter 'M' with 10 triangles
- Created the following vertex shader to skew the 'M' model:

<code>
#version 300 es

in vec4 aPosition;

void main()
{
  gl_Position = vec4(aPosition.x * cos(2.5) - aPosition.y * sin(2.5) + 0.1, aPosition.x * sin(1.6) + aPosition.y * cos(1.6) + 0.1, 0, 1);
}
</code>
