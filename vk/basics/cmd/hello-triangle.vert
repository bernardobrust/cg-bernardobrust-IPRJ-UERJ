#version 450
layout(location = 0) in vec2 position;
layout(location = 1) in vec4 color;
layout(location = 2) in vec3 edgeCoordinates;
layout(location = 0) out vec4 vertexColor;
layout(location = 1) out vec3 barycentric;
void main() {
    gl_Position = vec4(position, 0.0, 1.0);
    vertexColor = color;
    barycentric = edgeCoordinates;
}
