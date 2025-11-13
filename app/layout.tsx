import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ChatPT Atlas',
  description: 'Explore ideas as an interactive atlas',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="container">
          <h1>ChatPT Atlas</h1>
        </header>
        <main className="container">{children}</main>
        <footer className="container footer">? {new Date().getFullYear()} ChatPT Atlas</footer>
      </body>
    </html>
  );
}
