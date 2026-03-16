
import { supabase } from './lib/supabaseClient.js';

async function checkTable() {
  try {
    const { data, error } = await supabase.from('todo_list').select('*').limit(1);
    console.log('todo_list data:', data);
    console.log('todo_list error:', error);
  } catch (err) {
    console.error('Error:', err);
  }
}

checkTable();
