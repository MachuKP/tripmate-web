import type { Dictionary } from "@/dictionaries";

const linkClass = "underline underline-offset-2 hover:text-ink";

/** Credits our data sources, as their licences require. */
export function Footer({ text }: { text: Dictionary["footer"] }) {
  return (
    <footer className="mx-auto w-full max-w-6xl px-5 py-6 text-center text-sm text-muted">
      {text.credits}{" "}
      <a href="https://insideairbnb.com" className={linkClass}>
        Inside Airbnb
      </a>{" "}
      (
      <a href="https://creativecommons.org/licenses/by/4.0/" className={linkClass}>
        CC BY 4.0
      </a>
      ), {text.places}{" "}
      <a href="https://en.wikivoyage.org/wiki/Bangkok" className={linkClass}>
        Wikivoyage
      </a>{" "}
      (
      <a href="https://creativecommons.org/licenses/by-sa/4.0/" className={linkClass}>
        CC BY-SA 4.0
      </a>
      ). {text.photos}
    </footer>
  );
}
