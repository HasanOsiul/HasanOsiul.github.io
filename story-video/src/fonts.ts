// Bengali fonts bundled locally (no network needed at render time).
import '@fontsource/hind-siliguri/bengali-400.css';
import '@fontsource/hind-siliguri/bengali-600.css';
import '@fontsource/hind-siliguri/latin-400.css';
import '@fontsource/baloo-da-2/bengali-700.css';
import '@fontsource/baloo-da-2/latin-700.css';

import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';

/** Call inside a composition: holds the frame until the Bengali fonts are loaded (max 8 s). */
export const useFonts = () => {
  const [handle] = useState(() => delayRender('Loading Bengali fonts'));
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        continueRender(handle);
      }
    };
    const timer = setTimeout(finish, 8000);
    Promise.all([
      document.fonts.load('700 60px "Baloo Da 2"', 'যে মানুষটা'),
      document.fonts.load('400 40px "Hind Siliguri"', 'যে মানুষটা'),
      document.fonts.load('600 40px "Hind Siliguri"', 'যে মানুষটা'),
    ]).then(finish, finish);
    return () => clearTimeout(timer);
  }, [handle]);
};
