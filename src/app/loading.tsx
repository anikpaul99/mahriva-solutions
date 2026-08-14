import { Container } from "@/components/ui";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Container className="text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-brand-navy" />
      </Container>
    </div>
  );
}
