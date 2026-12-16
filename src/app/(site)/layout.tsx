import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { Analytics } from "@/components/Analytics";
import { UtmCapture } from "@/components/UtmCapture";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="inhalt">{children}</main>
      <Footer />
      <ChatWidget />
      <UtmCapture />
      <Analytics />
    </>
  );
}
