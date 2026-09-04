# Automatic maintenance (Netlify)

Ek baar ye code push karo. Uske baad sirf Netlify me switch flip karo.

## Band (maintenance dikhao)

1. Netlify → **Site configuration** → **Environment variables**
2. Variable banao / edit karo:
   - Key: `MAINTENANCE_MODE`
   - Value: `true`
3. **Deploys** → **Trigger deploy** → Deploy site

Visitors ko "We'll be right back" dikhega.

## Wapas on (normal site)

1. Same jagah `MAINTENANCE_MODE` = `false` (ya delete)
2. Phir se **Trigger deploy**

Site pehle jaisi aa jayegi.
