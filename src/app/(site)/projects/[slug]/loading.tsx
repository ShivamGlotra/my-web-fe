import { Container } from "@/components/Container";
import { Text } from "@/components/Text";

const Loading = () => {
  return (
    <Container>
      <div role="status">
        <Text muted>Loading project…</Text>
      </div>
    </Container>
  );
};

export default Loading;
