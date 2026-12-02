add_executable(hello hello-headless.cpp)
target_link_libraries(hello Vulkan::Vulkan)

add_executable(gpu-specs gpu-specs.cpp)
target_link_libraries(gpu-specs Vulkan::Vulkan)
# target_link_libraries(hello0 basics)

find_program(GLSLC glslc REQUIRED)
set(HELLO_SUM_SHADER "${CMAKE_CURRENT_BINARY_DIR}/hello-sum.comp.spv")
add_custom_command(
  OUTPUT "${HELLO_SUM_SHADER}"
  COMMAND "${GLSLC}" "${CMAKE_CURRENT_SOURCE_DIR}/../hello-sum.comp" -o "${HELLO_SUM_SHADER}"
  DEPENDS "${CMAKE_CURRENT_SOURCE_DIR}/../hello-sum.comp"
  VERBATIM
)
add_custom_target(hello-sum-shader DEPENDS "${HELLO_SUM_SHADER}")

add_executable(hello-sum ../hello-sum.cpp)
add_dependencies(hello-sum hello-sum-shader)
target_link_libraries(hello-sum Vulkan::Vulkan)
target_compile_definitions(hello-sum PRIVATE HELLO_SUM_SHADER_PATH="${HELLO_SUM_SHADER}")
