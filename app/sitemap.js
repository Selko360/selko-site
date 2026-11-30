import {solutions} from '@/lib/solution-pages';
export default function sitemap(){return ['', '/healthcare','/other-industries','/subscribe','/solutions',...solutions.map(p=>'/solutions/'+p[0])].map(path=>({url:'https://selko360.com'+path}));}
