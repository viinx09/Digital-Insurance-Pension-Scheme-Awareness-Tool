import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildAdvisorSystemInstruction,
  isSafeHttpUrl,
  resolveTaskModel,
  sanitizeGroundingSources,
  validateChatPayload,
} from './aiAdvisorHelpers';
import { float32ToPcm16Base64, pcm16Base64ToFloat32 } from './audioPcm';

test('resolveTaskModel routes valid modes and falls back to general', () => {
  assert.equal(resolveTaskModel('fast').model, 'gemini-3.1-flash-lite');
  assert.equal(resolveTaskModel('deep').model, 'gemini-4-hydrogen');
  assert.equal(resolveTaskModel('deep').thinkingLevel, 'HIGH');
  assert.equal(resolveTaskModel('interactive').thinkingLevel, 'LOW');
  assert.equal(resolveTaskModel('unknown-mode').mode, 'general');
});

test('isSafeHttpUrl allows http/https and rejects javascript/data URLs', () => {
  assert.equal(isSafeHttpUrl('https://jansuraksha.gov.in'), true);
  assert.equal(isSafeHttpUrl('http://india.gov.in/test'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,hi'), false);
  assert.equal(isSafeHttpUrl('not a url'), false);
});

test('sanitizeGroundingSources filters unsafe URLs and deduplicates links', () => {
  const sources = sanitizeGroundingSources([
    { web: { uri: 'https://maandhan.in/', title: 'Maandhan Official Portal' } },
    { web: { uri: 'https://maandhan.in/', title: 'Duplicate' } },
    { web: { uri: 'javascript:void(0)', title: 'Unsafe' } },
    { web: { uri: 'https://pmjay.gov.in', title: '' } },
  ]);

  assert.equal(sources.length, 2);
  assert.deepEqual(sources[0], {
    title: 'Maandhan Official Portal',
    uri: 'https://maandhan.in/',
  });
  assert.equal(sources[1]?.title, 'pmjay.gov.in');
});

test('validateChatPayload enforces user-ended history and sanitizes inputs', () => {
  const invalidEmpty = validateChatPayload({ messages: [] });
  assert.equal(invalidEmpty.ok, false);

  const invalidRoleEnd = validateChatPayload({
    messages: [
      { role: 'user', text: 'Hi' },
      { role: 'model', text: 'Hello' },
    ],
  });
  assert.equal(invalidRoleEnd.ok, false);

  const valid = validateChatPayload({
    messages: [{ role: 'user', text: '  Am I eligible for APY at age 32?  ' }],
    mode: 'deep',
    language: 'hi',
    useSearchGrounding: true,
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.messages[0]?.text, 'Am I eligible for APY at age 32?');
    assert.equal(valid.data.mode, 'deep');
    assert.equal(valid.data.language, 'hi');
    assert.equal(valid.data.useSearchGrounding, true);
  }
});

test('buildAdvisorSystemInstruction enforces safety and language directives', () => {
  const knVoice = buildAdvisorSystemInstruction('voice', 'kn');
  assert.match(knVoice, /Kannada/);
  assert.match(knVoice, /Never ask for or accept Aadhaar numbers/);
});

test('PCM16 base64 encode and decode round-trips audio samples accurately', () => {
  const input = new Float32Array([0, 0.5, -0.5, 1, -1]);
  const encoded = float32ToPcm16Base64(input);
  const decoded = pcm16Base64ToFloat32(encoded);
  assert.equal(decoded.length, input.length);
  for (let i = 0; i < input.length; i++) {
    assert.ok(Math.abs(decoded[i] - input[i]) < 0.001);
  }
});
