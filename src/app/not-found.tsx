import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="site-shell section-spacing min-h-[52vh]">
      <p className="eyebrow mb-4 text-accent-strong">404</p>
      <h1 className="display-heading">Page not found</h1>
      <Button asChild className="mt-7">
        <Link href="/">
          <ArrowLeft aria-hidden="true" /> Back to the portfolio
        </Link>
      </Button>
    </section>
  );
}
