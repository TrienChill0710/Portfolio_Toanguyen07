import { notFound } from "next/navigation";
import PlaygroundGrid from "@/components/PlaygroundGrid/PlaygroundGrid";
import { PROFILE } from "@/data/profile";

export const metadata = {
  title: `Playground | ${PROFILE.name}`,
  description: "Visual explorations, redesigns and UI shots.",
};

// Hidden for now: set to true to bring /playground back (and restore the
// link in src/components/Menu/Menu.js).
const SHOW_PLAYGROUND = false;

export default function PlaygroundPage() {
  if (!SHOW_PLAYGROUND) notFound();
  return <PlaygroundGrid />;
}
