import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const StatsPage = () => {
  // This will be passed from props or fetched from backend in full version
  const mockStats = [
    {
      short: 'http://localhost:3000/abc123',
      original: 'https://example.com/very-long-url',
      clicks: 12,
      createdAt: '2025-08-05T12:00:00Z',
      location: 'India',
      source: 'Browser',
    }
  ];

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Statistics</Typography>
      {mockStats.map((item, idx) => (
        <Box key={idx} sx={{ mt: 2 }}>
          <Typography>Short: {item.short}</Typography>
          <Typography>Original: {item.original}</Typography>
          <Typography>Clicks: {item.clicks}</Typography>
          <Typography>Created At: {new Date(item.createdAt).toLocaleString()}</Typography>
          <Typography>Source: {item.source}</Typography>
          <Typography>Location: {item.location}</Typography>
        </Box>
      ))}
    </Container>
  );
};

export default StatsPage;
