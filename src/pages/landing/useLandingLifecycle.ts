import { useEffect, useRef } from "react";

type LandingLifecycleCallbacks = {
  initialize: () => void;
  mountChallenge: () => void;
  normalizeChallengeRows: () => void;
  observeChallengeRows: () => void | (() => void);
  mountChallengeFinal: () => void;
  updateFooterLogo: () => void;
  updateHeroEyebrow: () => void;
};

export default function useLandingLifecycle(callbacks: LandingLifecycleCallbacks) {
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;

  useEffect(() => {
    callbacksRef.current.initialize();
    const cleanups: Array<() => void> = [];
    const schedule = (callback: () => void | (() => void), delay: number) => window.setTimeout(() => {
      const cleanup = callback();
      if (cleanup) cleanups.push(cleanup);
    }, delay);
    const timers = [
      schedule(() => callbacksRef.current.mountChallenge(), 50),
      schedule(() => callbacksRef.current.normalizeChallengeRows(), 60),
      schedule(() => callbacksRef.current.observeChallengeRows(), 90),
      schedule(() => callbacksRef.current.mountChallengeFinal(), 140),
      schedule(() => callbacksRef.current.updateFooterLogo(), 180),
      schedule(() => callbacksRef.current.updateHeroEyebrow(), 200),
    ];
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);
}
