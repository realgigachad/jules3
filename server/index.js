const express = require('express');
const cors = require('cors');
const axios = require('axios');
const cheerio = require('cheerio');
const sequelize = require('./config');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const storeRoutes = require('./routes/store');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/store', storeRoutes);

// Proxy route
app.get('/api/proxy', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) return res.status(400).send('URL required');

    try {
        const response = await axios.get(targetUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' }
        });

        const $ = cheerio.load(response.data);

        // Sanitize: Remove scripts, styles, iframes, etc.
        $('script').remove();
        $('style').remove();
        $('iframe').remove();
        $('link').remove();
        $('img').remove(); // Remove images for simpler text-only focus, or keep them if desired. Let's keep it simple.
        $('video').remove();

        // Inject some basic styles so it's not totally broken
        $('head').append('<style>body { font-family: sans-serif; line-height: 1.6; padding: 20px; }</style>');

        // Modify links to go through our proxy?
        // For MVP, let's just make it a "read-only" single page view.
        // Or we can try to rewrite hrefs.
        $('a').each((i, link) => {
            const href = $(link).attr('href');
            if(href && href.startsWith('http')) {
                // encodeURIComponent might be needed
                // $(link).attr('href', `/practice?url=${encodeURIComponent(href)}`); // Logic would need frontend router handling
            }
        });

        res.send($.html());

    } catch (error) {
        console.error(error);
        res.status(500).send('Error fetching URL');
    }
});

sequelize.sync().then(() => {
  console.log('Database synced');
  if (process.env.NODE_ENV !== 'test') {
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
  }
});

module.exports = app;
