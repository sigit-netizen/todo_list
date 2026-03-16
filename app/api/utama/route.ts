import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('todo_list')
      .select('id, peran, description, tanggal')
      .order('id', { ascending: false });

    if (error) throw error;

    // Map DB columns to UI interface (handling types)
    const mappedData = data.map((item: any) => ({
      ...item,
      id: item.id.toString(),
      category: 'blue', // Placeholder
      completed: false  // Placeholder
    }));

    return NextResponse.json({ success: true, data: mappedData });
  } catch (error) {
    console.error('API GET Error:', error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { peran, description, tanggal } = body;

    // Direct mapping now that frontend uses database column names
    const { data, error } = await supabase
      .from('todo_list')
      .insert([
        { 
          peran, 
          description, 
          tanggal, 
        },
      ])
      .select();

    if (error) throw error;

    // Map back for UI (handling types)
    const newItem = {
      ...data[0],
      id: data[0].id.toString(),
      category: 'blue',
      completed: false
    };

    return NextResponse.json({ success: true, data: newItem });
  } catch (error) {
    console.error('API POST Error:', error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
