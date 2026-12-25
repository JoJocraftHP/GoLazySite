import { PARENTS_URL } from "@/lib/data";

/** The same on every game page: only what is true for any free Roblox game. */
export default function ForParents() {
  return (
    <section className="parents" aria-labelledby="parents-title">
      <h2 id="parents-title">For parents</h2>
      <ul>
        <li>Free to play, with a Roblox account.</li>
        <li>Purchases are optional and cost Robux.</li>
        <li>You can set limits for chat and spending.</li>
      </ul>
      <a href={PARENTS_URL} className="more">
        Roblox&apos;s parental controls
      </a>
    </section>
  );
}
