import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BookingPage from "./pages/BookingPage";
import HomeHero from "./components/HomeHero";

export default function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="max-w-5xl mx-auto px-4 pb-20 pt-28">
        {activePage === "home" && <HomeHero onBookNow={() => setActivePage("booking")} />}
        {activePage === "booking" && <BookingPage />}
      </main>
      <Footer />
    </div>
  );
}
