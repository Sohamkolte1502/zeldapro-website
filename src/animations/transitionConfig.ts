export const transitionConfig = {
  preloader: {
    sessionKey: 'zp-preloader-seen-v1',
    maxAutoMs: 2400,
    minShowMs: 600,
  },
  route: {
    enterY: 14,
    exitY: -10,
    duration: 0.38,
  },
} as const