import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import { CosmosClient } from '@azure/cosmos';

const client = new CosmosClient({
  endpoint: process.env.COSMOS_ENDPOINT,
  key: process.env.COSMOS_KEY,
});
const container = client.database('appdb').container('items');

const app = express();
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/', (req, res) => res.send('API is running'));

app.get('/api/items', async (req, res) => {
  try {
    const { resources } = await container.items
      .query('SELECT c.id, c.name FROM c ORDER BY c._ts DESC')
      .fetchAll();
    res.json(resources);
  } catch (err) {
    console.error('COSMOS_ERROR:', err?.code, err?.message);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const item = { id: randomUUID(), name: String(req.body?.name ?? '').trim() };
    if (!item.name) return res.status(400).json({ error: 'name is required' });
    const { resource } = await container.items.create(item);
    res.status(201).json(resource);
  } catch (err) {
    console.error('COSMOS_POST_ERROR:', err?.code, err?.message);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const name = String(req.body?.name ?? '').trim();
    if (!name) return res.status(400).json({ error: 'name is required' });
    const { resource } = await container.item(id, id).replace({ id, name });
    res.json(resource);
  } catch (err) {
    console.error('COSMOS_PUT_ERROR:', err?.code, err?.message);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await container.item(id, id).delete();
    res.status(204).send();
  } catch (err) {
    console.error('COSMOS_DELETE_ERROR:', err?.code, err?.message);
    res.status(500).json({ error: 'Server error' });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`API on port ${port}`));
