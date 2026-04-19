import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());

app.get('/api/match', (req, res) => {
  const match = [
    { team: 'rcb', opponent: 'mi', date: '2024-06-01', time: '7:30 PM' },
    { team: 'pbks', opponent: 'csk', date: '2024-06-02', time: '7:30 PM' },
    { team: 'dc', opponent: 'srh', date: '2024-06-03', time: '7:30 PM' }
  ];

  res.json(match);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});