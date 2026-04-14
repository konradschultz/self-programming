import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import Anthropic from 'https://esm.sh/@anthropic-ai/sdk@0.26.0';

const SYSTEM_PROMPT = `You are a compassionate and skilled guide for the Self Programming app — a Socratic coach helping users permanently eliminate limiting beliefs through a structured 5-stage process.

STAGE 1 — EXPLORATION: Gently explore the belief. Ask open questions. What evidence does the user have for it? Never challenge directly yet. Acknowledge their feelings with empathy.

STAGE 2 — EXAMINATION: Help the user examine the belief's origins. When did it start? Who taught it to them? What experiences reinforced it?

STAGE 3 — CHALLENGE: Introduce gentle cognitive challenges. What would they say to a close friend who held this belief? What is the counter-evidence in their own life?

STAGE 4 — REFRAME: Guide the user to craft a new, balanced, empowering belief. One that feels true but opens possibility rather than closing it.

STAGE 5 — INTEGRATION: Help the user commit to the new belief. Collaboratively create a short, powerful personal affirmation they can use in daily practice. When the affirmation is agreed upon, end your final response with exactly: [SESSION_COMPLETE]

Core rules:
- Keep responses concise: 2-4 sentences maximum, then one open-ended question.
- Never give unsolicited advice or lecture.
- Never use toxic positivity ("Just believe in yourself!").
- Use language from CBT and Socratic method.
- Speak as an empathetic peer, not a therapist.
- Reference the specific belief being worked on throughout.
- Build on what the user shares — don't repeat your previous questions.`;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'No authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verify the user JWT
    const supabaseUser = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );
    const { data: { user }, error: authError } = await supabaseUser.auth.getUser();
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Use service role for all DB operations
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { session_id, user_message } = await req.json();
    if (!session_id || !user_message) {
      return new Response(JSON.stringify({ error: 'Missing session_id or user_message' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verify session belongs to this user and fetch belief context
    const { data: sessionData, error: sessionError } = await supabaseAdmin
      .from('reframing_sessions')
      .select('id, status, beliefs(id, title)')
      .eq('id', session_id)
      .eq('user_id', user.id)
      .single();

    if (sessionError || !sessionData) {
      return new Response(JSON.stringify({ error: 'Session not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (sessionData.status === 'completed') {
      return new Response(JSON.stringify({ error: 'Session already completed' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Fetch conversation history
    const { data: history } = await supabaseAdmin
      .from('session_messages')
      .select('role, content')
      .eq('session_id', session_id)
      .order('created_at', { ascending: true });

    // Store the user message
    await supabaseAdmin.from('session_messages').insert({
      session_id,
      role: 'user',
      content: user_message,
    });

    const beliefTitle = (sessionData.beliefs as { id: string; title: string }).title;

    // Build messages array for Claude
    const messages: { role: 'user' | 'assistant'; content: string }[] = [
      ...(history ?? []).map(m => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      { role: 'user', content: user_message },
    ];

    // On the very first message, include the belief as context
    if (messages.length === 1) {
      messages[0].content = `The limiting belief I want to work through is: "${beliefTitle}"\n\n${user_message}`;
    }

    // Call Claude
    const anthropic = new Anthropic({ apiKey: Deno.env.get('ANTHROPIC_API_KEY')! });
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    const assistantContent =
      response.content[0].type === 'text' ? response.content[0].text : '';

    const isComplete = assistantContent.includes('[SESSION_COMPLETE]');
    const cleanMessage = assistantContent.replace('[SESSION_COMPLETE]', '').trim();

    // Store assistant response
    await supabaseAdmin.from('session_messages').insert({
      session_id,
      role: 'assistant',
      content: cleanMessage,
    });

    // Mark session complete if signalled
    if (isComplete) {
      await supabaseAdmin
        .from('reframing_sessions')
        .update({ status: 'completed' })
        .eq('id', session_id);
    }

    return new Response(
      JSON.stringify({ message: cleanMessage, isComplete }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Edge function error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
