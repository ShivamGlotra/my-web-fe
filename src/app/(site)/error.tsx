"use client";

import { useEffect } from "react";
import { Button } from "@/components/Button";
import { MessagePage } from "@/components/MessagePage";

type ErrorPageProps = {
  error: Error & { digest?: string };
  retry?: () => void;
};

const ErrorPage = ({ error, retry }: ErrorPageProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <MessagePage
      label="Something broke"
      title="This page didn't load."
      text="That's a problem on my side, not yours. Try again, and if it keeps happening, come back in a few minutes."
    >
      <Button onClick={retry}>Try again</Button>
      <Button href="/" variant="secondary">
        Back to home
      </Button>
    </MessagePage>
  );
};

export default ErrorPage;
