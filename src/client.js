import { createClient } from "@supabase/supabase-js";

const URL = "https://udbwnpqsngwhgmmphpzi.supabase.co";
const API_KEY = "sb_publishable__F544iiMQHbDHauMjRySrw_IFHRYNZy";

export const supabase = createClient(URL, API_KEY);
