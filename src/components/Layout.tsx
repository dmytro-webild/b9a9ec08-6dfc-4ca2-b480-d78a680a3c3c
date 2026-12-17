import { Outlet } from "react-router-dom";
import NavbarProductBar from "@/components/navbars/NavbarProductBar";
import FooterFillTitle from "@/components/sections/footer/FooterFillTitle";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground font-sans">
      <header data-webild-section="Header">
        <NavbarProductBar
          brand="easy ed"
          links={[
            {
              text: "How it works",
              href: "#how-it-works"
            },
            {
              text: "Proof",
              href: "#proof"
            },
            {
              text: "Waitlist",
              href: "#waitlist"
            }
          ]}
          menuLinks={[
            {
              text: "How it works",
              href: "#how-it-works"
            },
            {
              text: "Proof",
              href: "#proof"
            },
            {
              text: "Waitlist",
              href: "#waitlist"
            }
          ]}
          button={{
            text: "Join the waitlist",
            href: "#waitlist"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterFillTitle
          title="easy ed"
          motto="Learning? Come on man, that's too easy."
          instagram="@_easyed_"
          copyright="© 2026 Easy Ed"
        />
      </footer>
    </div>
  );
}
