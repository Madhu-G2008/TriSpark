import './globals.css';
import LayoutClientWrapper from './LayoutClientWrapper';

export const metadata = {
  title: 'TriSpark Interior Design | Accessible Luxury & Transparent Pricing',
  description: 'Residential interior design studio serving budget-conscious homeowners. Explore completed projects by style & budget, 3D room visualizer, and transparent cost estimator.',
  keywords: ['interior design', 'budget renovation', 'transparent pricing', 'japandi interior', 'scandinavian home', 'cost calculator'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=Syne:wght@500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body class="bg-studio-bg text-studio-dark font-sans antialiased selection:bg-studio-gold selection:text-studio-dark">
        <LayoutClientWrapper>
          {children}
        </LayoutClientWrapper>
      </body>
    </html>
  );
}
