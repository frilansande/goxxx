import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hkjwfpxtzogaqasautsa.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhrandmcHh0em9nYXFhc2F1dHNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3MzgxNTAsImV4cCI6MjA3MzMxNDE1MH0.tnXBifbi5QhUdtYSqK_l1jvOBvfP-wVaaXRoTZgA6E0';

export const supabase = createClient(supabaseUrl, supabaseKey);