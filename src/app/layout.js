
import "leaflet/dist/leaflet.css";
import "./globals.css";

export const metadata = {
  title: "CabsFix | Book Your Ride",
  description:
    "Book comfortable and reliable city rides, airport transfers and outstation cabs with CabsFix.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
