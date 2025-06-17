import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://skdjqewwvtavaeqiyxbu.supabase.co';
const supabaseAnonKey =   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrZGpxZXd3dnRhdmFlcWl5eGJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc4MTE3NzYsImV4cCI6MjA2MzM4Nzc3Nn0.jIFE-1wbOuLkReeNHXSA0DuLlqvLUTmtLEcnRAbHZ4k';
;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    enabled: false,
  },
});
