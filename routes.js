let cards = [
  {id: '1', name: 'first card', status: 'to do', priority: 1},
  {id: '2', name: 'second card', status: 'progress', priority: 2}
]

function routes(app) {
  app.get('/', (req, res) => {
    res.send('Hello World!')
  });

  app.get('/cards', (req, res) => {
    res.send(cards);

  });

  app.post('/cards', (req, res) => {
    const card = req.body;
    card.id = Math.ceil(Math.random() * 100).toString();
    cards.push(card);
    res.send(cards);
  });

  app.patch('/cards/:cardId', (req, res) => {
    const cardId = req.params.cardId;
    const updatedCard = req.body;
    cards = cards.map(card => card.id === cardId ? {...updatedCard, id: card.id} : card);
    res.send(cards);
  });

  app.delete('/cards/:cardId', (req, res) => {
    const cardId = req.params.cardId;
    cards = cards.filter(card => card.id !== cardId);
    res.send(cards);
  });
}

module.exports = routes;
