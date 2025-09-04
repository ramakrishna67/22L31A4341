import React from "react";
import { Card, CardContent, Typography, Button, Grid } from "@mui/material";

export default function UrlRow({ url }) {
  const { originalUrl, shortUrl, shortcode, createdAt, expiresAt, clicks } =
    url;

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    alert("Short URL copied to clipboard!");
  };

  return (
    <Card sx={{ m: 2 }}>
      <CardContent>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1">Original URL:</Typography>
            <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
              {originalUrl}
            </Typography>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1">Short URL:</Typography>
            <Typography variant="body2">
              <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                {shortUrl}
              </a>
            </Typography>
            <Button size="small" onClick={handleCopy} sx={{ mt: 1 }}>
              Copy
            </Button>
          </Grid>

          <Grid item xs={12} md={2}>
            <Typography variant="subtitle1">Clicks:</Typography>
            <Typography variant="body2">{clicks.length}</Typography>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1">Created / Expires:</Typography>
            <Typography variant="body2">
              {new Date(createdAt).toLocaleString()} <br />
              {new Date(expiresAt).toLocaleString()}
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
