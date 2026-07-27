import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error("=====================================================");
  console.error("ERROR: Missing SUPABASE_SERVICE_ROLE_KEY in .env");
  console.error("Since your database has Row-Level Security (RLS) enabled, you cannot insert data using the regular public anon key.");
  console.error("Please go to Supabase Dashboard -> Project Settings -> API.");
  console.error("Copy the 'service_role' secret key, and add it to your Frontend/.env file like this:");
  console.error("SUPABASE_SERVICE_ROLE_KEY=your_service_role_key");
  console.error("=====================================================");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const dataFile = path.resolve(__dirname, '../../temp_array_fixed.js');
let fileContent = fs.readFileSync(dataFile, 'utf8');

// Evaluate the array
const getItems = new Function(fileContent + '\nreturn defaultMenuItems;');
const defaultMenuItems = getItems();

async function seed() {
  console.log("Seeding menu items...");
  
  for (const item of defaultMenuItems) {
    // Fix image URL (http://localhost:5000/utils/MenuAssests/Chicken Tikka Pizza.png -> /MenuAssests/Chicken Tikka Pizza.png)
    const imageUrl = item.image_url.replace('http://localhost:5000/utils', '');
    
    const { error } = await supabase.from('menu_items').insert({
      name: item.name,
      description: item.description,
      category: item.category,
      image_url: imageUrl,
      variants: item.variants
    });
    
    if (error) {
      console.error(`Error inserting ${item.name}:`, error.message);
    } else {
      console.log(`Inserted: ${item.name}`);
    }
  }
  console.log("Seeding complete!");
}

seed();
