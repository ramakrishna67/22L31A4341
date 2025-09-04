import React, { useState } from "react";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";

export default function ShortenerPage() {
  const [urls, setUrls] = useState(
    JSON.parse(localStorage.getItem("shortenedUrls")) || []
  );

  const handleShorten = (newUrls) => {
    const updated = [...urls, ...newUrls];
    setUrls(updated);
    localStorage.setItem("shortenedUrls", JSON.stringify(updated));
  };

  return (
    <>
      <UrlForm onShorten={handleShorten} />
      <UrlList urls={urls} />
    </>
  );
}
