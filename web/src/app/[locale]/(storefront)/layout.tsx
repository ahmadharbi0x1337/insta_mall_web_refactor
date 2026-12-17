/*
Pseudocode:
Objective: provide one consistent marketplace shell for all public and customer routes.
Input: localized child route content.
Process: compose the redesigned navbar and footer inside a semantic flex shell using brand tokens,
responsive gutters, and a stable main landmark.
Output: accessible full-height storefront layout without hardcoded color values.
*/
import StorefrontNavbar from "@/components/storefront/navbar";
import StorefrontFooter from "@/components/storefront/footer";

const StorefrontLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen flex-col bg-bg text-text">
    <StorefrontNavbar />
    <main id="main-content" className="flex-1 pb-16 pt-6 sm:pt-8">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </main>
    <StorefrontFooter />
  </div>
);

export default StorefrontLayout;
