import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({mode})=>{
 const env=loadEnv(mode,process.cwd(),'');
 const canonicalUrl=env.VITE_CANONICAL_URL||'https://ashasvitech.com/admission/amity_lucknow/';
 return {base:env.VITE_BASE_PATH||'/admission/amity_lucknow/',plugins:[react(),{name:'seo-head',transformIndexHtml(html){
  const verification=env.VITE_GSC_VERIFICATION?`<meta name="google-site-verification" content="${env.VITE_GSC_VERIFICATION}"/>`:'';
  return html.replace('href="https://ashasvitech.com/admission/amity_lucknow/"',`href="${canonicalUrl}"`).replace('content="https://ashasvitech.com/admission/amity_lucknow/"',`content="${canonicalUrl}"`).replace('</head>',`${verification}</head>`);
 }}]};
});