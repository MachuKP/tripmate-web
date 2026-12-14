import Link from "next/link";

interface MessagePageProps {
  title: string;
  message: string;
  backHref: string;
  backLabel: string;
}

/** A page with just a message and a way back. */
export function MessagePage({ title, message, backHref, backLabel }: MessagePageProps) {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col items-start gap-5 px-5 py-16 sm:py-24">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="text-muted">{message}</p>
      <Link href={backHref} className="text-accent underline underline-offset-4 hover:text-accent-strong">
        {backLabel}
      </Link>
    </section>
  );
}
