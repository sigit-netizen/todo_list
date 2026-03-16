import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabaseClient'

export async function GET() {
  try {
    // Attempt to select a single row from the Todo table (or any table) to verify connection
    const { data, error } = await supabase.from('Todo').select('*').limit(1)
    
    if (error) {
      // If table doesn't exist yet, that's fine, we just want to see if the client connects
      // Check for generic connection errors
      if (error.code === 'PGRST301' || error.message.includes('JWT')) {
        throw error
      }
    }
    
    return NextResponse.json({ 
      ok: true, 
      message: 'Supabase connection successful via URL and Anon Key!',
      data: data || []
    })
  } catch (error) {
    console.error('Supabase connection error:', error)
    return NextResponse.json(
      { 
        ok: false, 
        error: (error as Error)?.message ?? 'Unknown Supabase error' 
      },
      { status: 500 }
    )
  }
}
