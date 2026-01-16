import { createClient } from '@supabase/supabase-js';

// ⚠️ REPLACE THESE WITH YOUR ACTUAL SUPABASE CREDENTIALS
// You can find these in your Supabase Dashboard -> Project Settings -> API
const supabaseUrl = 'https://bihyydagwvecqtndxnsf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpaHl5ZGFnd3ZlY3F0bmR4bnNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1NzM0NzIsImV4cCI6MjA4NDE0OTQ3Mn0.D9mijY_5nODy2CxNMmOZW9_sqKW2oAOD4dlPS76gsSQ';

// Helper to check if the URL is valid to prevent the app from crashing immediately
const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return true;
  } catch (e) {
    return false;
  }
};

// If the URL is the placeholder or invalid, use a dummy valid URL so the app can load.
// The Supabase calls will fail, but the UI will render.
const urlToUse = isValidUrl(supabaseUrl) ? supabaseUrl : 'https://placeholder.supabase.co';

export const supabase = createClient(urlToUse, supabaseKey);