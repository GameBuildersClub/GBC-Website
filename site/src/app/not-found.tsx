import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found-wrap">
      <div className="not-found-inner">
        <h1 className="not-found-title">Page not found</h1>
        <p className="not-found-body">Check the address or return to the homepage.</p>
        <Link href="/" className="btn btn-lg">Back to home</Link>
      </div>
    </div>
  );
}
