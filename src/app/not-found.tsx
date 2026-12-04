import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center py-32">
      <p className="font-mono text-sm text-accent-2">404</p>
      <h1 className="mt-4 text-5xl font-semibold sm:text-6xl">This page does not exist.</h1>
      <p className="mt-5 max-w-lg text-lg text-fg-2">
        The link may be outdated or mistyped. Head back to the portfolio to keep exploring.
      </p>
      <Button href="/" className="mt-8">
        Back to home
      </Button>
    </Container>
  );
}
