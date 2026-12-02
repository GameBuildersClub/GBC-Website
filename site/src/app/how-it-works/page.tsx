import { permanentRedirect } from "next/navigation";

export default function HowItWorks() {
  permanentRedirect("/about#how-to-join");
}
