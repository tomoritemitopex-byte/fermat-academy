import { neon, neonConfig, NeonQueryFunction } from '@neondatabase/serverless';

neonConfig.fetchConnectionCache = true;

let _sql: NeonQueryFunction<false, false> | null = null;

function getSql(): NeonQueryFunction<false, false> {
  if (!_sql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL is not set');
    _sql = neon(url);
  }
  return _sql;
}

const lazy = function (...args: Parameters<NeonQueryFunction<false, false>>) {
  return getSql()(...args);
} as NeonQueryFunction<false, false>;

export const sql = new Proxy(lazy, {
  get(_target, prop) {
    const real = getSql() as unknown as Record<string | symbol, unknown>;
    const value = real[prop];
    return typeof value === 'function' ? (value as (...fnArgs: unknown[]) => unknown).bind(real) : value;
  },
  apply(_target, _thisArg, args) {
    return getSql()(...(args as Parameters<NeonQueryFunction<false, false>>));
  },
});

export async function query(text: string, params?: any[]) {
  if (params) {
    return sql.query(text, params);
  }
  return sql.query(text);
}

export default sql;
