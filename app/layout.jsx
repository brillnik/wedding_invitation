import "./globals.css";

export const metadata = {
  title: "Pallavi & Nikhil — Wedding Invitation · Bodh Gaya",
  description: "Join us to celebrate the wedding of Pallavi & Nikhil in Bodh Gaya, Bihar.",
  openGraph: {
    title: "Pallavi & Nikhil — Wedding Invitation · Bodh Gaya",
    description: "You are cordially invited to celebrate our wedding in Bodh Gaya, Bihar.",
    images: ["/images/couple-illustrated.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('wedding-theme');if(t&&t!=='wine')document.documentElement.dataset.theme=t}catch(e){}" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&family=Pinyon+Script&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
