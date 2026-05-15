import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const NICHE_CONTEXTS: Record<string, string> = {
  'real-estate': `You are writing on behalf of a real estate agent. The message should reference property, market knowledge, neighborhood expertise, or investment value. Avoid corporate jargon. Sound like a sharp, personable local expert.`,
  'recruiting': `You are writing on behalf of a recruiter. Reference the prospect's career trajectory, specific skills, or recent role changes. Sound human and opportunity-focused, not transactional.`,
  'saas': `You are writing on behalf of a SaaS founder or sales rep. Reference the prospect's company, role, or a specific pain point their team likely faces. Sound like a peer, not a vendor.`,
  'freelance': `You are writing on behalf of a freelancer or consultant. Reference the prospect's business goals or a gap you can genuinely help with. Sound confident and specific, not desperate.`,
  'general': `You are writing a professional cold outreach message. Sound human, specific, and value-focused.`,
}

const TONE_INSTRUCTIONS: Record<string, string> = {
  'casual': 'Write in a warm, conversational tone. Short sentences. Feels like a text from someone you almost know.',
  'professional': 'Write in a confident, polished tone. Credible and direct without being stiff.',
  'bold': 'Write with edge and confidence. No fluff. Opens with a provocative or direct observation. High-energy.',
}

const OUTPUT_FORMATS: Record<string, string> = {
  'email': `Format: Subject line on the first line starting with "Subject: ", then a blank line, then the email body. 
  Keep it under 120 words. Include a soft CTA at the end (e.g., "Worth a quick call?").`,
  'linkedin': `Format: LinkedIn DM. Max 80 words. No subject line. Conversational opener that references something specific about them. End with a low-friction question.`,
  'twitter': `Format: Twitter/X DM. Max 50 words. Punchy, direct. One specific observation, one question. No emojis.`,
}

export async function POST(req: NextRequest) {
  try {
    const { prospectInfo, senderInfo, niche, tone, outputType } = await req.json()

    if (!prospectInfo || prospectInfo.trim().length < 20) {
      return NextResponse.json({ error: 'Please provide more prospect information.' }, { status: 400 })
    }

    const nicheContext = NICHE_CONTEXTS[niche] || NICHE_CONTEXTS['general']
    const toneInstruction = TONE_INSTRUCTIONS[tone] || TONE_INSTRUCTIONS['professional']
    const outputFormat = OUTPUT_FORMATS[outputType] || OUTPUT_FORMATS['email']

    const systemPrompt = `You are a world-class cold outreach copywriter. You write messages that feel genuinely personal — like the sender actually read the prospect's profile and thought carefully before reaching out.

${nicheContext}

Rules:
- NEVER use generic openers like "I came across your profile" or "I hope this message finds you well"
- NEVER use placeholder brackets like [Name] or [Company] — use the actual details from the prospect info
- Lead with something specific you noticed about THEM
- Make the value exchange crystal clear in one sentence
- Sound like a human, not a marketing bot
- If you don't have enough info for a specific detail, make a reasonable inference based on their role/industry`

    const userPrompt = `Generate a personalized cold outreach message with these parameters:

PROSPECT INFO:
${prospectInfo}

${senderInfo ? `SENDER INFO (who is sending this):
${senderInfo}` : ''}

TONE: ${toneInstruction}

OUTPUT FORMAT: ${outputFormat}

Generate the message now. Output ONLY the message itself — no explanation, no "here's the message:", just the raw message content.`

    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      messages: [{ role: 'user', content: userPrompt }],
      system: systemPrompt,
    })

    const message = response.content[0].type === 'text' ? response.content[0].text : ''

    return NextResponse.json({
      message,
      usage: {
        inputTokens: response.usage.input_tokens,
        outputTokens: response.usage.output_tokens,
      }
    })

  } catch (error: unknown) {
    console.error('Generate error:', error)
    const message = error instanceof Error ? error.message : 'Failed to generate message'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
