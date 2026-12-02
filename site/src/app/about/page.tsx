import type { Metadata } from "next";
import { pageOg } from "../lib/seo";
import { AboutPage } from "../components/SitePages";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Game Builders Club at UGA, meet the board, and find out how to join a project.",
  alternates: { canonical: "/about" },
  openGraph: pageOg("/about", "About", "Our story, board, meeting schedule, and how to join a team."),
};

export default function About() {
  return <AboutPage />;
}
