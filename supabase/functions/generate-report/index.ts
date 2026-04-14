import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import Anthropic from 'https://esm.sh/@anthropic-ai/sdk@0.26.0';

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

    // Verify user JWT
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

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { period_days = 30 } = await req.json().catch(() => ({}));

    const periodEnd = new Date();
    const periodStart = new Date();
    periodStart.setDate(periodStart.getDate() - period_days);

    // Fetch all completed reframing sessions in the period
    const { data: sessions } = await supabaseAdmin
      .from('reframing_sessions')
      .select('id, created_at, beliefs(title, status)')
      .eq('user_id', user.id)
      .eq('status', 'completed')
      .gte('created_at', periodStart.toISOString())
      .lte('created_at', periodEnd.toISOString());

    // Fetch all affirmations the user has
    const { data: affirmations } = await supabaseAdmin
      .from('affirmations')
      .select('content, created_at')
      .eq('user_id', user.id)
      .eq('is_active', true);

    // Fetch affirmation practice logs in the period
    const { data: logs } = await supabaseAdmin
      .from('affirmation_logs')
      .select('session_type, completed_at')
      .eq('user_id', user.id)
      .gte('completed_at', periodStart.toISOString())
      .lte('completed_at', periodEnd.toISOString());

    // For each session, fetch its messages
    const sessionDetails: string[] = [];
    for (const session of sessions ?? []) {
      const { data: messages } = await supabaseAdmin
        .from('session_messages')
        .select('role, content, created_at')
        .eq('session_id', session.id)
        .order('created_at', { ascending: true });

      const belief = session.beliefs as { title: string; status: string };
      const transcript = (messages ?? [])
        .map(m => `${m.role === 'user' ? 'User' : 'Guide'}: ${m.content}`)
        .join('\n');

      sessionDetails.push(`--- Session on ${new Date(session.created_at).toLocaleDateString()} ---\nBelief: "${belief.title}" (${belief.status})\n${transcript}`);
    }

    // Compute practice stats
    const practiceDays = new Set((logs ?? []).map(l =>
      new Date(l.completed_at).toLocaleDateString('en-CA')
    )).size;
    const totalReps = (logs ?? []).reduce((sum, l) => {
      return sum + (l.session_type === 'morning' ? 3 : l.session_type === 'afternoon' ? 6 : 9);
    }, 0);

    const sessionsCount = sessions?.length ?? 0;
    const beliefsCount = new Set((sessions ?? []).map(s => {
      const b = s.beliefs as { title: string };
      return b.title;
    })).size;

    // If no data at all, return early with a friendly message
    if (sessionsCount === 0 && (logs?.length ?? 0) === 0) {
      return new Response(
        JSON.stringify({
          error: 'not_enough_data',
          message: 'Complete at least one reframing session or affirmation practice to generate a report.',
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const prompt = `You are an analytical coach reviewing a user's subconscious reprogramming progress over the past ${period_days} days.

Here is their data:

AFFIRMATIONS THEY ARE PRACTICING:
${(affirmations ?? []).map(a => `- "${a.content}"`).join('\n') || 'None recorded'}

PRACTICE STATISTICS:
- Days with affirmation practice: ${practiceDays}
- Total affirmation repetitions: ${totalReps}
- Completed reframing sessions: ${sessionsCount}
- Distinct beliefs worked on: ${beliefsCount}

REFRAMING SESSION TRANSCRIPTS:
${sessionDetails.length > 0 ? sessionDetails.join('\n\n') : 'No completed sessions in this period.'}

Write a Subconscious Shift Report with two sections:

SUMMARY (2-3 paragraphs):
A warm, honest, and empathetic narrative summary of their journey this period. Acknowledge the specific work they've done. Note any patterns you see in their language — are they moving from victim language to empowered language? Are they asking deeper questions over time? Be specific and reference their actual words where possible. Avoid generic praise.

INSIGHTS (3-5 bullet points):
Concrete, specific observations and forward-looking recommendations. Each bullet should start with a bolded label like **Language Shift:**, **Pattern Observed:**, **Recommendation:**, **Strength:**, or **Next Focus:**. Be direct and honest — if they've only done minimal work, say so with compassion. If they've made real progress, name exactly what shifted.

Use a tone that is empathetic but rigorous — like a trusted mentor who respects the user's intelligence.`;

    const anthropic = new Anthropic({ apiKey: Deno.env.get('ANTHROPIC_API_KEY')! });
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    });

    const fullText = response.content[0].type === 'text' ? response.content[0].text : '';

    // Split into summary and insights sections
    const summaryMatch = fullText.match(/SUMMARY[\s\S]*?\n([\s\S]*?)(?=INSIGHTS|$)/i);
    const insightsMatch = fullText.match(/INSIGHTS[\s\S]*?\n([\s\S]*?)$/i);

    const summary = summaryMatch?.[1]?.trim() ?? fullText;
    const insights = insightsMatch?.[1]?.trim() ?? '';

    // Save the report
    const { data: report, error: saveError } = await supabaseAdmin
      .from('shift_reports')
      .insert({
        user_id: user.id,
        period_start: periodStart.toISOString(),
        period_end: periodEnd.toISOString(),
        summary,
        insights,
        sessions_analyzed: sessionsCount,
        beliefs_worked_on: beliefsCount,
      })
      .select()
      .single();

    if (saveError) throw saveError;

    return new Response(
      JSON.stringify({ report }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('generate-report error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
