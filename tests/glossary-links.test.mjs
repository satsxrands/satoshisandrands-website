import test from 'node:test';
import assert from 'node:assert/strict';
import {linkTermsInHtml} from '../src/utils/linkTermsInHtml.ts';
const terms=[{term:'Bitcoin',id:'bitcoin'},{term:'Capital Gains',id:'gains'},{term:'Capital',id:'capital'}];
test('preserves destinations and existing linked text',()=>{
 const input='<a href="/learn/bitcoin-basics" title="Bitcoin">Bitcoin basics</a><p>Bitcoin</p>';
 const result=linkTermsInHtml(input,terms);
 assert.ok(result.startsWith('<a href="/learn/bitcoin-basics" title="Bitcoin">Bitcoin basics</a>'));
 assert.equal((result.match(/class="glossary-link"/g)||[]).length,1);
});
test('longest matching phrase is linked once without nesting',()=>{
 const result=linkTermsInHtml('<p>Capital Gains and capital.</p>',terms);
 assert.equal((result.match(/class="glossary-link"/g)||[]).length,2);
 assert.ok(result.includes('term=gains'));assert.ok(!result.includes('<a href="/learn/glossary?term=capital" class="glossary-link">Capital <a'));
});
test('protects attributes, comments, code and scripts',()=>{
 const input='<p title="Bitcoin > Capital">Bitcoin</p><!-- Bitcoin --><code>Bitcoin</code><script>Bitcoin</script>';
 const result=linkTermsInHtml(input,terms);assert.ok(result.includes('title="Bitcoin > Capital"'));assert.ok(result.includes('<code>Bitcoin</code>'));assert.ok(result.includes('<!-- Bitcoin -->'));assert.ok(result.includes('<script>Bitcoin</script>'));
 assert.equal((result.match(/class="glossary-link"/g)||[]).length,1);
});
