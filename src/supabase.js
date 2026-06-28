import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://phtpjhkpgjxknjryotbl.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBodHBqaGtwZ2p4a25qcnlvdGJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI2MzgzNDYsImV4cCI6MjA5ODIxNDM0Nn0.EE0xil_Cu-ZPeg47fWyMKBMPE1S94UA-VYFzO4Fjbys";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase;
