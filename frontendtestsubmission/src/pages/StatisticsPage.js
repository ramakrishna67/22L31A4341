import React, { useState, useEffect } from "react";
import { Typography } from "@mui/material";
import UrlRow from "../components/UrlRow";

export default function StatisticsPage() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    setUrls(JSON.parse(localStorage.getItem("shortenedUrls")) || []);
  }, []);

  return (
    <div>
      <Typography variant="h5" sx={{ m: 2 }}>
        URL Statistics
      </Typography>
      {urls.map((url, i) => (
        <UrlRow key={i} url={url} />
      ))}
    </div>
  );
}
