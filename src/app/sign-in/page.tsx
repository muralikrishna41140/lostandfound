import { PublicHeader } from "@/components/layout/public-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SignInForm } from "@/components/forms/sign-in-form";

export default function SignInPage() {
  return (
    <>
      <PublicHeader />
      <main className="auth-wrap"><SignInForm /></main>
      <SiteFooter />
    </>
  );
}
