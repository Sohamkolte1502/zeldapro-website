/** Chaos inbound paths + core anchor for home hero. */

export const heroFlowCore = { x: 1090, y: 308 } as const

export const heroFlowCycleSec = 14

export const heroFlowInPaths = [
  `M 1420 168 C 1340 178, 1240 220, ${heroFlowCore.x + 52} ${heroFlowCore.y - 48}`,
  `M 1396 214 C 1310 228, 1220 268, ${heroFlowCore.x + 48} ${heroFlowCore.y - 18}`,
  `M 1412 268 C 1324 278, 1236 296, ${heroFlowCore.x + 50} ${heroFlowCore.y + 6}`,
  `M 1388 322 C 1296 318, 1212 312, ${heroFlowCore.x + 46} ${heroFlowCore.y + 28}`,
  `M 1404 376 C 1316 360, 1228 340, ${heroFlowCore.x + 44} ${heroFlowCore.y + 52}`,
  `M 1368 428 C 1280 400, 1196 360, ${heroFlowCore.x + 38} ${heroFlowCore.y + 62}`,
  `M 1432 198 C 1348 240, 1260 280, ${heroFlowCore.x + 54} ${heroFlowCore.y - 8}`,
  `M 1376 288 C 1290 294, 1204 302, ${heroFlowCore.x + 42} ${heroFlowCore.y + 14}`,
  `M 1420 348 C 1330 334, 1240 322, ${heroFlowCore.x + 48} ${heroFlowCore.y + 38}`,
  `M 1390 152 C 1300 190, 1210 248, ${heroFlowCore.x + 50} ${heroFlowCore.y - 36}`,
  `M 1410 402 C 1320 378, 1234 348, ${heroFlowCore.x + 40} ${heroFlowCore.y + 48}`,
  `M 1382 236 C 1294 252, 1208 278, ${heroFlowCore.x + 46} ${heroFlowCore.y - 2}`,
] as const
