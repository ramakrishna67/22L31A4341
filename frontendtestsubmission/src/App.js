import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useParams,
  useNavigate,
} from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import StatisticsPage from "./pages/StatisticsPage";
import { logEvent } from "./utils/logger";

function RedirectHandler() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const urls = JSON.parse(localStorage.getItem("shortenedUrls")) || [];
    const match = urls.find((u) => u.shortcode === code);

    if (!match) {
      alert("Short URL not found");
      logEvent("error", "Short URL not found", code);
      navigate("/");
      return;
    }

    const now = new Date();
    if (now > new Date(match.expiresAt)) {
      alert("Link expired");
      logEvent("error", "Expired URL", match);
      navigate("/");
      return;
    }

    // Track click
    match.clicks.push({
      timestamp: now.toISOString(),
      referrer: document.referrer || "direct",
      location: "Unknown", // Can integrate freegeoip later
    });

    localStorage.setItem("shortenedUrls", JSON.stringify(urls));
    logEvent("info", "Redirected", match);

    window.location.href = match.originalUrl;
  }, [code, navigate]);

  return <p>Redirecting...</p>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ShortenerPage />} />
        <Route path="/stats" element={<StatisticsPage />} />
        <Route path="/:code" element={<RedirectHandler />} />
      </Routes>
    </Router>
  );
}
