import React, { useState } from 'react';
import {
  Container, TextField, Button, Typography, Box
} from '@mui/material';
import { v4 as uuidv4 } from 'uuid';

const UrlShortener = () => {
  const [longUrl, setLongUrl] = useState('');
  const [shortened, setShortened] = useState([]);
  const [customCode, setCustomCode] = useState('');
  const [validity, setValidity] = useState(30);

  const handleShorten = () => {
    if (!longUrl || !longUrl.startsWith('http')) {
      alert('Enter a valid URL');
      return;
    }
    if (shortened.length >= 5) {
      alert('Limit reached: 5 URLs');
      return;
    }

    const shortCode = customCode || uuidv4().slice(0, 6);
    const expiry = new Date(Date.now() + validity * 60000);
    const newShort = {
      id: uuidv4(),
      original: longUrl,
      short: `http://localhost:3000/${shortCode}`,
      createdAt: new Date(),
      expiry,
      clicks: 0
    };
    setShortened([...shortened, newShort]);
    setLongUrl('');
    setCustomCode('');
    setValidity(30);
    console.log("Log: Shortened URL created:", newShort);
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      <TextField
        fullWidth label="Enter Long URL"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        margin="normal"
      />
      <TextField
        fullWidth label="Custom Shortcode (optional)"
        value={customCode}
        onChange={(e) => setCustomCode(e.target.value)}
        margin="normal"
      />
      <TextField
        fullWidth label="Validity (minutes)"
        type="number"
        value={validity}
        onChange={(e) => setValidity(Number(e.target.value))}
        margin="normal"
      />
      <Button variant="contained" onClick={handleShorten} sx={{ mt: 2 }}>
        Shorten URL
      </Button>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Shortened URLs</Typography>
        {shortened.map((url) => (
          <Box key={url.id} sx={{ mt: 1 }}>
            <Typography>{url.original}</Typography>
            <Typography color="primary">{url.short}</Typography>
            <Typography variant="caption">Expires: {url.expiry.toLocaleTimeString()}</Typography>
          </Box>
        ))}
      </Box>
    </Container>
  );
};

export default UrlShortener;
