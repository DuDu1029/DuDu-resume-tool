/* AI Polish — DeepSeek API, STAR-rule rewrite */
window.RB = window.RB || {};
RB.ai = RB.ai || {};

RB.ai.polish = (() => {
  const API_URL = 'https://api.deepseek.com/chat/completions';
  const API_KEY = 'sk-71c48902d732450cb931b2853f3d197a';
  const MODEL = 'deepseek-chat';

  const SYSTEM_PROMPT = [
    '你是一位资深简历优化专家。请用 STAR 法则优化以下工作描述。',
    '规则：',
    '1. 保留原文中的所有数字、百分比、具体数据',
    '2. 不编造任何原文没有的成就或数据',
    '3. 使用有力的动作动词开头（主导/设计/实现/优化/推进）',
    '4. 每行一条，用 • 开头',
    '5. 每条 1-2 行，简洁有力',
    '6. 直接输出优化后的文本，不要加解释或前缀后缀',
  ].join('\n');

  async function polish(text) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: text }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    const body = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(body.error?.message || `请求失败 (${response.status})`);
    }

    return (body.choices?.[0]?.message?.content || '').trim();
  }

  return { polish };
})();
