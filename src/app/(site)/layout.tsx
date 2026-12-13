import Navbar from '@/components/Navbar';
import ScrollReveal from '@/components/ScrollReveal';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <ScrollReveal />
      <FloatingWhatsApp />
    </>
  );
}
