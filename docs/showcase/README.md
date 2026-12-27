# Real viewer screenshots and parser benchmark / 真实查看器与解析性能实测

Tested unmodified viewer source commit `95b203827bfddce0c7fab5a492ca13eb8d6c75d2` on Linux x64, Node.js 24.24.0, headless Chromium 158.0.8127.0 at 1600×900, device pixel ratio 1, SwiftShader software WebGL. The original page uses Three.js r128 and OrbitControls from public CDNs; the identical r128 npm assets were supplied locally for reproducible offline testing. No viewer code was modified.

所有截图为实际查看器运行结果，非示意图。云端使用软件 WebGL，不代表高性能显卡的帧率或加载速度。

## Actual browser results / 浏览器实际显示

| Drawing | Entities shown | Layers | Viewer-reported parse time |
|---|---:|---:|---:|
| Planetary gearbox (repository synthetic sample) | 39 | 9 | 542 ms |
| Industrial plant layout (repository synthetic sample) | 11,103 | 17 | 1,064 ms |
| CNC spindle head 3D (repository synthetic sample) | 21 | 8 | 161 ms |
| MET-PMC-200 actual equipment assembly drawing | 4,603 | 4 | 793 ms |

Timing above is the actual viewer status's parse-time value, not full input-to-first-frame time or FPS. The full browser observation log records waits as well, so it is not a controlled rendering-latency benchmark.

设备装配图来自 Diego Víctor Saavedra Ravier 的 ASTM D638 开源拉伸试验机，试验使用 [PDF2CAD 实际转换后的 DXF 及原始 PDF](https://github.com/zly258/PDF2CAD/tree/main/docs/showcase/tensile)，原作者及图纸声明保留；该第三方图纸和截取的显示内容仍适用 **[CERN-OHL-S-2.0](https://github.com/zly258/PDF2CAD/blob/main/docs/showcase/tensile/LICENSE-CERN-OHL-S-2.0.txt)**，非本查看器 GPL-3.0 代码许可。Source: [complete upstream design](https://github.com/diegura386/tensile-testing-machine-astm-d638/tree/acf92e4ea1bf28c3c9a54b22e2deef88093a41d9). Screenshots preserve the actual CAD text; conversion and font differences are not manually corrected. No endorsement implied.

## Independent parser stress test / 独立解析压力测试

Actual DXFParser, Node.js 24.24.0; three sequential parses per file, median wall-clock parse time measured only around `parse(raw)`, reads excluded:

| Source | File size (decimal MB) | Parsed entities | Median parse |
|---|---:|---:|---:|
| planetary_gearbox_2d.dxf | 0.018 | 39 | 8 ms |
| plant_layout_huge_2d.dxf | 0.932 | 11,103 | 75 ms |
| million_elements_stress_2d.dxf | 57.878 | 1,000,000 | 2,697 ms |

The million-entity result tests parser throughput **only**, not a completed browser rendering, spatial indexing, interactive FPS or GPU memory usage. The other viewer times are a separate measurement and are not directly comparable to the parser-only medians.

百万图元仅验证解析阶段完成，不是百万图元完整浏览器渲染或交互帧率测试。两种性能口径不能混用。

[Browser observation JSON](viewer-results.json) · [Parser results JSON](parser-results.json)

Reproduce the parser test from the repository root with dependencies installed:

```bash
node --max-old-space-size=4096 docs/showcase/bench-parser.mjs
```

The parser test reads the existing three repository example files. Measurements depend on hardware and runtime.
