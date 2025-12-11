export default () => ({
  PORT: 3000,
  GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
  LLM_API_URL: process.env.LLM_API_URL,
  LLM_MODEL_NAME: process.env.LLM_MODEL_NAME || 'qwen2.5:7b-instruct'
});
