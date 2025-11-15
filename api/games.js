// api/games.js

export default async function handler(req, res) {
    try {
      const clientId = process.env.TWITCH_CLIENT_ID;
      const clientSecret = process.env.TWITCH_CLIENT_SECRET;
  
      // Hae token
      const tokenRes = await fetch(
        `https://id.twitch.tv/oauth2/token?client_id=${clientId}&client_secret=${clientSecret}&grant_type=client_credentials`,
        { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' } }
      );
      const tokenData = await tokenRes.json();
      const accessToken = tokenData.access_token;
  
      const gameNames = [
        'metroid','duck hunt','mario bros.','mega man','the legend of zelda',
        'ducktales','castlevania','teenage mutant ninja turtles','tetris',
        'battletoads','ninja gaiden','ice hockey'
      ];
  
      const settings = {
        method: 'GET',
        headers: { 'Client-ID': clientId, Authorization: `Bearer ${accessToken}` }
      };
  
      const requests = gameNames.map(name =>
        fetch(`https://api.twitch.tv/helix/games?name=${encodeURIComponent(name)}`, settings)
          .then(r => r.json())
      );
  
      const results = await Promise.all(requests);
      const images = results.map(r => r.data[0]?.box_art_url.replace('{width}x{height}', '280x500') || '');
  
      res.status(200).json(images);
  
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch games' });
    }
  }
  