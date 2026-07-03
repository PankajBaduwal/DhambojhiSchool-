import "./base.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";

export const metadata = {
  title: "Dhambojhi Secondary School | Nepalgunj, Banke, Nepal - Est. 1957",
  description:
    "Dhambojhi Secondary School, established in 1957, is a premier community school in Nepalgunj, Banke, Nepal offering quality education from Nursery to Grade 12 with streams in Science, Management, Education, Humanities, Computer Engineering, and Law.",
  keywords:
    "Dhambojhi Secondary School, Nepalgunj school, Banke Nepal school, community school Nepal, NEB school, +2 Science, +2 Management, education Nepal",
  openGraph: {
    title: "Dhambojhi Secondary School | Nepalgunj, Banke, Nepal",
    description:
      "Premier community school in Nepalgunj offering quality education since 1957.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Open+Sans:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AnnouncementBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
