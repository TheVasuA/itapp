// Language key -> brand logo from simple-icons (CC0), or a short text
// monogram for languages whose marks are not in simple-icons (trademark
// owners requested removal, or no accurate logo exists).
//
// Named imports keep only these icons in the build. Used by server
// components, so no logo data ships to the browser.

import {
  siApachecassandra,
  siApple,
  siC,
  siCplusplus,
  siDart,
  siElasticsearch,
  siGnubash,
  siGo,
  siGraphql,
  siHaskell,
  siInfluxdb,
  siJavascript,
  siKotlin,
  siMariadb,
  siMongodb,
  siMysql,
  siNeo4j,
  siOpenjdk,
  siPerl,
  siPhp,
  siPostgresql,
  siPrometheus,
  siPython,
  siR,
  siRedis,
  siRuby,
  siRust,
  siScala,
  siSemanticweb,
  siSqlite,
  siSwift,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';

export type LanguageLogo =
  | { kind: 'icon'; title: string; path: string; hex: string }
  | { kind: 'monogram'; text: string };

const ICONS: Record<string, SimpleIcon> = {
  bash: siGnubash,
  c: siC,
  cassandra: siApachecassandra,
  cpp: siCplusplus,
  dart: siDart,
  elasticsearch: siElasticsearch,
  go: siGo,
  graphql: siGraphql,
  haskell: siHaskell,
  influxdb: siInfluxdb,
  java: siOpenjdk, // the open-source Java project's mark
  javascript: siJavascript,
  kotlin: siKotlin,
  mariadb: siMariadb,
  mongodb: siMongodb,
  mysql: siMysql,
  neo4j: siNeo4j,
  objectivec: siApple, // Objective-C is Apple's language; no separate mark exists
  perl: siPerl,
  php: siPhp,
  postgresql: siPostgresql,
  promql: siPrometheus, // PromQL is Prometheus's query language
  python: siPython,
  r: siR,
  redis: siRedis,
  ruby: siRuby,
  rust: siRust,
  scala: siScala,
  sparql: siSemanticweb, // SPARQL is a W3C Semantic Web standard
  sqlite: siSqlite,
  swift: siSwift,
  typescript: siTypescript,
};

/** Text tiles for languages without an accurate logo in simple-icons. */
const MONOGRAMS: Record<string, string> = {
  assembly: 'ASM',
  csharp: 'C#',
  dynamodb: 'DDB',
  matlab: 'ML',
  mssql: 'MS',
  oracle: 'ORA',
  sql: 'SQL',
};

export function getLanguageLogo(key: string, label = key): LanguageLogo {
  const icon = ICONS[key];
  if (icon) return { kind: 'icon', title: icon.title, path: icon.path, hex: `#${icon.hex}` };
  const text = MONOGRAMS[key] ?? label.replace(/[^A-Za-z0-9#+]/g, '').slice(0, 3).toUpperCase();
  return { kind: 'monogram', text };
}

/** Relative luminance (WCAG) of a #rrggbb color. */
export function luminance(hex: string): number {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
