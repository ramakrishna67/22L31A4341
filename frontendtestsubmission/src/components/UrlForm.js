import React, { useState } from "react";
import { TextField, Button, Grid, Paper, Typography } from "@mui/material";
import {
  isValidUrl,
  isValidShortcode,
  isValidExpiry,
} from "../utils/validator";
import { generateShortcode } from "../utils/shortener";
import { logEvent } from "../utils/logger";

export default function UrlForm({ onShorten }) {
  const [inputs, setInputs] = useState([
    { url: "", expiry: "", shortcode: "" },
  ]);

  const handleChange = (index, field, value) => {
    const newInputs = [...inputs];
    newInputs[index][field] = value;
    setInputs(newInputs);
  };

  const addInput = () => {
    if (inputs.length < 5) {
      setInputs([...inputs, { url: "", expiry: "", shortcode: "" }]);
    }
  };

  const handleSubmit = () => {
    const existing = JSON.parse(localStorage.getItem("shortenedUrls")) || [];
    const existingCodes = existing.map((e) => e.shortcode);

    const results = [];

    for (let input of inputs) {
      if (!isValidUrl(input.url)) {
        alert("Invalid URL format");
        logEvent("error", "Invalid URL", input.url);
        return;
      }

      if (input.shortcode && !isValidShortcode(input.shortcode)) {
        alert("Invalid shortcode (3-10 alphanumeric chars)");
        logEvent("error", "Invalid shortcode", input.shortcode);
        return;
      }

      const shortcode = generateShortcode(existingCodes, input.shortcode);
      const now = new Date();
      const expiryMinutes =
        input.expiry && isValidExpiry(input.expiry) ? Number(input.expiry) : 30;

      results.push({
        originalUrl: input.url,
        shortcode,
        shortUrl: `http://localhost:3000/${shortcode}`,
        createdAt: now.toISOString(),
        expiresAt: new Date(
          now.getTime() + expiryMinutes * 60000
        ).toISOString(),
        clicks: [],
      });
    }

    onShorten(results);
    logEvent("info", "URLs shortened", results);
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6">Shorten up to 5 URLs</Typography>
      {inputs.map((input, i) => (
        <Grid container spacing={2} key={i} sx={{ mt: 1 }}>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Original URL"
              value={input.url}
              onChange={(e) => handleChange(i, "url", e.target.value)}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Expiry (minutes, default 30)"
              value={input.expiry}
              onChange={(e) => handleChange(i, "expiry", e.target.value)}
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              fullWidth
              label="Custom Shortcode"
              value={input.shortcode}
              onChange={(e) => handleChange(i, "shortcode", e.target.value)}
            />
          </Grid>
        </Grid>
      ))}
      <Button onClick={addInput} sx={{ mt: 2 }}>
        + Add Another
      </Button>
      <Button variant="contained" sx={{ mt: 2, ml: 2 }} onClick={handleSubmit}>
        Shorten URLs
      </Button>
    </Paper>
  );
}
