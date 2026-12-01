
import express from 'express';
import { supabase } from './supabaseClient.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// READ all books
app.get('/api/books', async (req, res) => {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// READ one book
app.get('/api/books/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .eq('id', req.params.id)
    .maybeSingle();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: 'Book not found' });
  res.json(data);
});

// CREATE a book
app.post('/api/books', async (req, res) => {
  const { title, author, rating } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }

  const { data, error } = await supabase
    .from('books')
    .insert({ title, author, rating })
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// UPDATE a book
app.patch('/api/books/:id', async (req, res) => {
  const { title, author, rating } = req.body;

  const { data, error } = await supabase
    .from('books')
    .update({ title, author, rating })
    .eq('id', req.params.id)
    .select()
    .maybeSingle();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: 'Book not found' });
  res.json(data);
});

// DELETE a book
app.delete('/api/books/:id', async (req, res) => {
  const { error } = await supabase
    .from('books')
    .delete()
    .eq('id', req.params.id);

  if (error) return res.status(500).json({ error: error.message });
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
