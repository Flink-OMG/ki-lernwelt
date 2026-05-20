// Supabase Edge Function: create-user
// Einrichten: Supabase Dashboard → Edge Functions → New Function → "create-user"
// Dann den Code hier einfügen und deployen.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Gleiche Formel wie im Frontend (usernameToEmail)
function usernameToEmail(username: string): string {
  return `${username.trim().toLowerCase().replace(/\s+/g, '_')}@ki-lernwelt.app`
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Caller-Session prüfen (muss Admin sein)
    const authHeader = req.headers.get('Authorization')!
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    )

    const { data: { user: caller } } = await supabaseClient.auth.getUser()
    if (!caller) {
      return new Response(JSON.stringify({ error: 'Nicht eingeloggt.' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const { data: callerProfile } = await supabaseClient
      .from('profiles').select('role').eq('id', caller.id).single()

    if (callerProfile?.role !== 'admin') {
      return new Response(JSON.stringify({ error: 'Nur Admins dürfen Benutzer anlegen.' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // Request-Body lesen
    const { username, password, name, class: userClass } = await req.json()

    if (!username || !password || !name) {
      return new Response(JSON.stringify({ error: 'Benutzername, Passwort und Name sind Pflichtfelder.' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const email = usernameToEmail(username)

    // Neuen User mit Service-Role-Key anlegen
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    const { data: newUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    })

    if (createError || !newUser.user) {
      const msg = createError?.message || 'Fehler beim Erstellen.'
      const friendly = msg.includes('already registered')
        ? `Der Benutzername "${username}" ist bereits vergeben. Wähle einen anderen.`
        : msg
      return new Response(JSON.stringify({ error: friendly }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // Profil in profiles-Tabelle anlegen
    await supabaseAdmin.from('profiles').insert({
      id: newUser.user.id,
      name,
      username: username.trim().toLowerCase(),
      role: 'user',
      class: userClass || null,
    })

    return new Response(JSON.stringify({ user: { id: newUser.user.id, username } }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })

  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})
