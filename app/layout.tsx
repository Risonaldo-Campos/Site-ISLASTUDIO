import './globals.css';

export const metadata = {
  title: 'ISLA Studio',
  description: 'Sites, lojas online e sistemas personalizados para negócios.',
  icons: {
    icon: '/logo.png'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
