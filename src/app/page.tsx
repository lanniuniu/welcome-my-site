
'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    const language = navigator.language.toLowerCase();

    if (language.startsWith('zh')) {
      window.location.replace('/zh');
    } else {
      window.location.replace('/en');
    }
  }, []);

  return <p>正在跳转...</p>;
}
