import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-narrow py-32 text-center">
      <span className="ornament block text-2xl mb-6">✦ ✦ ✦</span>
      <h1 className="display-serif text-6xl text-app">404</h1>
      <p className="mt-4 text-app-muted">
        The page you are looking for is not part of this archive.
      </p>
      <Link href="/" className="btn-ghost mt-10 inline-flex">
        Return home
      </Link>
    </section>
  );
}
