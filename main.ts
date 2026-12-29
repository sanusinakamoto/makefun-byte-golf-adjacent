import { readFileSync, writeFileSync, readdirSync } from 'fs';
writeFileSync('/output/' + readdirSync('/input')[0].slice(0, -3) + '.out', readFileSync('/input/' + readdirSync('/input')[0], 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
