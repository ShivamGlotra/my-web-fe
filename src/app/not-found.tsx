import type { Metadata } from "next";
import SiteLayout from "./(site)/layout";
import NotFound from "./(site)/not-found";

export const metadata: Metadata = { title: "Page not found" };

const RootNotFound = () => {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  );
};

export default RootNotFound;
