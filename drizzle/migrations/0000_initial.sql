-- Initial migration for guitars table
CREATE TABLE IF NOT EXISTS guitars (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER,
  price INTEGER,
  rating INTEGER,
  image_url TEXT,
  description TEXT,
  created_at INTEGER
);

-- Insert sample data
INSERT INTO guitars (name, brand, model, year, price, rating, image_url, description, created_at) VALUES
  ('Classic Stratocaster', 'Fender', 'American Professional II Stratocaster', 2023, 1799, 9, 'https://placehold.co/600x400/blue/white?text=Fender+Strat', 'The iconic Stratocaster sound with modern improvements. Features V-Mod II pickups, upgraded bridge, and a comfortable Deep C neck profile.', strftime('%s', 'now')),
  ('Les Paul Standard', 'Gibson', 'Les Paul Standard 50s', 2023, 2499, 10, 'https://placehold.co/600x400/gold/white?text=Gibson+Les+Paul', 'Classic mahogany body with powerful humbuckers. The quintessential rock guitar with thick, sustained tones.', strftime('%s', 'now')),
  ('Telecaster Deluxe', 'Fender', 'Player Plus Telecaster', 2024, 999, 8, 'https://placehold.co/600x400/red/white?text=Fender+Tele', 'Versatile Telecaster with upgraded features. Noiseless pickups and a modern 12" radius fingerboard.', strftime('%s', 'now'));
