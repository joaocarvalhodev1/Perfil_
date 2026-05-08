import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://pcbtcdqyslrpthfrtauz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjYnRjZHF5c2xycHRoZnJ0YXV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5MjEwOTIsImV4cCI6MjA5MzQ5NzA5Mn0.KeMXlsiH2ivXBWDWJqjC7CIq3qRcfmVlCTjXvh4D9eI";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY);
