export const metadata = {
  title: "Social Media Safety Blog",
  description: "Posts about fake accounts, plus tools to check suspicious ones.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
