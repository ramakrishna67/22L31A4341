import React from "react";
import UrlRow from "./UrlRow";
import { Typography } from "@mui/material";

export default function UrlList({ urls }) {
  if (!urls || urls.length === 0) {
    return <Typography sx={{ m: 2 }}>No URLs shortened yet.</Typography>;
  }

  return (
    <div>
      {urls
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map((url) => (
          <UrlRow key={url.shortcode} url={url} />
        ))}
    </div>
  );
}
