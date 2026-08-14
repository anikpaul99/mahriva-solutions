import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center">
      <Container className="text-center">
        <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.08em] text-accent-amber">
          404
        </p>
        <h1 className="mb-4 text-[44px] font-semibold tracking-tight text-ink-950 md:text-[64px]">
          Page not found
        </h1>
        <p className="mx-auto mb-8 max-w-md text-[17px] text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-[16px] bg-accent-amber px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-accent-amber-dark"
        >
          Back to Home
        </Link>
      </Container>
    </div>
  );
}
