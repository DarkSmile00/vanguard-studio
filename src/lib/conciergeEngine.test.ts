import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GEMINI_MODEL_CHAIN,
  VANGUARD_SYSTEM_INSTRUCTION,
  buildGeminiContents,
  generateOfflineConciergeReply,
  sanitizeChatPayload,
} from './conciergeEngine';

test('model chain specifies primary gemini-3.5-flash-lite and fallback gemini-4-hydrogen', () => {
  assert.deepEqual([...GEMINI_MODEL_CHAIN], ['gemini-3.5-flash-lite', 'gemini-4-hydrogen']);
});

test('sanitizeChatPayload rejects empty and malformed payloads', () => {
  assert.equal(sanitizeChatPayload(null), null);
  assert.equal(sanitizeChatPayload({}), null);
  assert.equal(sanitizeChatPayload({ message: '   ' }), null);
  assert.equal(sanitizeChatPayload({ message: 'a'.repeat(2001) }), null);
});

test('sanitizeChatPayload trims message and bounds history turns', () => {
  const longHistory = Array.from({ length: 24 }, (_, idx) => ({
    role: idx % 2 === 0 ? 'user' : 'assistant',
    content: `Turn ${idx}`,
  }));
  const result = sanitizeChatPayload({
    message: '  Recommend a package  ',
    history: [...longHistory, { role: 'system', content: 'ignored' }],
  });

  assert.ok(result);
  assert.equal(result.message, 'Recommend a package');
  assert.equal(result.history.length, 15);
  assert.equal(result.history.every((item) => item.role === 'user' || item.role === 'assistant'), true);
});

test('buildGeminiContents maps assistant role to model and avoids duplicating last user message', () => {
  const contents = buildGeminiContents('What is your timeline?', [
    { role: 'user', content: 'Hello' },
    { role: 'assistant', content: 'Welcome to Vanguard Studio.' },
    { role: 'user', content: 'What is your timeline?' },
  ]);

  assert.equal(contents.length, 3);
  assert.equal(contents[1].role, 'model');
  assert.equal(contents[2].parts[0].text, 'What is your timeline?');
});

test('offline concierge replies cover retainers, timelines, capabilities, and case studies with strict persona isolation', () => {
  const packageReply = generateOfflineConciergeReply('Recommend a package for my brand');
  assert.match(packageReply, /Sprint Launch \(\$2,800/);
  assert.match(packageReply, /Flagship Platform \(\$6,500/);
  assert.match(packageReply, /Dedicated Partner \(\$9,500\/mo\)/);

  const timelineReply = generateOfflineConciergeReply('What is your typical timeline?');
  assert.match(timelineReply, /2 weeks/i);
  assert.match(timelineReply, /4 weeks/i);

  const capabilityReply = generateOfflineConciergeReply('Show your core capabilities');
  assert.match(capabilityReply, /Brand Systems & 3D Direction/);
  assert.match(capabilityReply, /Flagship Web Engineering/);
  assert.match(capabilityReply, /Bespoke AI Experiences/);

  const solsticeReply = generateOfflineConciergeReply('Tell me about Solstice Architecture');
  assert.match(solsticeReply, /\+168%/);

  for (const reply of [packageReply, timelineReply, capabilityReply, solsticeReply]) {
    assert.doesNotMatch(reply, /fiverr|upwork|freelancer/i);
  }
  assert.match(VANGUARD_SYSTEM_INSTRUCTION, /Vanguard Studio/);
});
