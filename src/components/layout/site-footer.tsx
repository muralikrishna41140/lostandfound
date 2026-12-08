import { Logo } from "@/components/layout/logo";

export function SiteFooter() {
  return (
    <footer className="public-footer">
      <Logo />
      <p>Lost things find their way home.</p>
      <p className="copyright">Made for good neighbors <span className="text-amber-700">♡</span></p>
    </footer>
  );
}
