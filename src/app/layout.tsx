
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Personal Resume',
  description: 'Personal portfolio and resume',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
