export interface Env {
  GEMINI_API_KEY?: string;
  GEMINI_MODEL: string;
  USDA_API_KEY?: string;
  ALLOWED_ORIGIN: string;
  OPEN_FOOD_FACTS_USER_AGENT: string;
  ENVIRONMENT: 'development' | 'production' | 'test';
  RATE_LIMIT_KV?: KVNamespace;
}
