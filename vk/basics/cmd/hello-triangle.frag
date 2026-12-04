#version 450
layout(location = 0) in vec4 vertexColor;
layout(location = 1) in vec3 barycentric;
layout(location = 0) out vec4 fragmentColor;
void main() {
    // The B uses the same vertex/fragment shader pair but sets these values to
    // zero; bypass edge shading so its outline keeps its original solid color.
    if (barycentric.x + barycentric.y + barycentric.z < 0.5) {
        fragmentColor = vertexColor;
        return;
    }
    // Interpolation makes one barycentric component approach zero at each
    // triangle edge. Derivatives estimate its screen-space pixel width, so the
    // smooth transition stays subtle and stable as the triangle is rasterized.
    float edgeDistance = min(barycentric.x, min(barycentric.y, barycentric.z));
    float pixelWidth = max(fwidth(edgeDistance), 0.0001);
    float borderMix = smoothstep(pixelWidth, pixelWidth * 3.0, edgeDistance);
    vec3 borderColor = vec3(0.025, 0.04, 0.12);
    vec3 rgb = mix(borderColor, vertexColor.rgb, borderMix);
    float coverage = smoothstep(0.0, pixelWidth, edgeDistance);
    fragmentColor = vec4(rgb, vertexColor.a * coverage);
}
