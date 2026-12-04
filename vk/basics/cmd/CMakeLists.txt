add_executable(hello hello-headless.cpp)
target_link_libraries(hello Vulkan::Vulkan)

add_executable(hello-specs hello-specs.cpp)
target_link_libraries(hello-specs Vulkan::Vulkan)
# target_link_libraries(hello0 basics)

find_program(GLSLC glslc REQUIRED)
set(HELLO_SUM_SHADER "${CMAKE_CURRENT_BINARY_DIR}/hello-sum.comp.spv")
add_custom_command(
  OUTPUT "${HELLO_SUM_SHADER}"
  COMMAND "${GLSLC}" "${CMAKE_CURRENT_SOURCE_DIR}/hello-sum.comp" -o "${HELLO_SUM_SHADER}"
  DEPENDS "${CMAKE_CURRENT_SOURCE_DIR}/hello-sum.comp"
  VERBATIM
)
add_custom_target(hello-sum-shader DEPENDS "${HELLO_SUM_SHADER}")

add_executable(hello-sum hello-sum.cpp)
add_dependencies(hello-sum hello-sum-shader)
target_link_libraries(hello-sum Vulkan::Vulkan)
target_compile_definitions(hello-sum PRIVATE HELLO_SUM_SHADER_PATH="${HELLO_SUM_SHADER}")

find_package(SDL2 REQUIRED)
find_program(GLSLC glslc REQUIRED)
set(TRIANGLE_VERT_SPV "${CMAKE_CURRENT_BINARY_DIR}/hello-triangle.vert.spv")
set(TRIANGLE_FRAG_SPV "${CMAKE_CURRENT_BINARY_DIR}/hello-triangle.frag.spv")
add_custom_command(OUTPUT "${TRIANGLE_VERT_SPV}"
  COMMAND "${GLSLC}" "${CMAKE_CURRENT_SOURCE_DIR}/hello-triangle.vert" -o "${TRIANGLE_VERT_SPV}"
  DEPENDS "${CMAKE_CURRENT_SOURCE_DIR}/hello-triangle.vert" VERBATIM)
add_custom_command(OUTPUT "${TRIANGLE_FRAG_SPV}"
  COMMAND "${GLSLC}" "${CMAKE_CURRENT_SOURCE_DIR}/hello-triangle.frag" -o "${TRIANGLE_FRAG_SPV}"
  DEPENDS "${CMAKE_CURRENT_SOURCE_DIR}/hello-triangle.frag" VERBATIM)
add_custom_target(hello-triangle-shaders DEPENDS "${TRIANGLE_VERT_SPV}" "${TRIANGLE_FRAG_SPV}")
add_executable(hello-triangle hello-triangle.cpp)
add_dependencies(hello-triangle hello-triangle-shaders)
target_link_libraries(hello-triangle Vulkan::Vulkan SDL2::SDL2)
target_compile_definitions(hello-triangle PRIVATE
  TRIANGLE_VERT_SPV="${TRIANGLE_VERT_SPV}" TRIANGLE_FRAG_SPV="${TRIANGLE_FRAG_SPV}")
