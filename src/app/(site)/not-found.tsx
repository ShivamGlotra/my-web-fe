import { Button } from "@/components/Button";
import { MessagePage } from "@/components/MessagePage";

const NotFoundPage = () => {
  return (
    <MessagePage
      label="404"
      title="This page doesn't exist."
      text="The link may be out of date, or there's a typo in the address. Everything else is still where it should be."
    >
      <Button href="/">Back to home</Button>
      <Button href="/#work" variant="secondary">
        View projects
      </Button>
    </MessagePage>
  );
};

export default NotFoundPage;
