/** Provider adapters intentionally fail closed until official endpoints/auth are configured.
 * Never expose secret API keys in a public Vite frontend. Use a provider-approved
 * browser-safe token or a server-side proxy for secrets. */
export type IntegrationStatus='not-configured'|'configured'|'demo';
export const getIntegrationStatus=(name:'gemini'|'tinyfish'):IntegrationStatus=>{
  const key=name==='gemini'?import.meta.env.VITE_GEMINI_API_KEY:import.meta.env.VITE_TINYFISH_API_KEY;
  return key?'configured':'demo';
};
export async function analyzeWithGemini(_url:string){
  throw new Error('Gemini is not connected yet. Configure an approved client-side integration or secure proxy before enabling live AI analysis.');
}
export async function scanWithTinyFish(_url:string){
  throw new Error('TinyFish is not connected yet. Add the official endpoint and an approved browser-safe auth method or secure proxy.');
}
