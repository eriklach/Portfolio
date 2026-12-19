import '../globals.css';
import Grain from '@/components/Grain';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <canvas id="grain" />
      <div id="vignette" />
      <div id="scanline" />
      <Grain />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
