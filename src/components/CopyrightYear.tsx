// src/components/CopyrightYear.tsx
'use client'

import { useEffect, useState } from 'react'

export default function CopyrightYear() {
  const [year, setYear] = useState<number | null>(null)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  // 首帧渲染空，挂载后再填，避免 SSR 与 hydration 不一致
  return <>{year ?? ''}</>
}