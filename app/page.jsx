import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Safer scrolling</h1>
      <p>Posts about fake accounts, plus tools to check suspicious ones.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Report fake accounts; do not engage.</small></p>
    </main>
  );
}
