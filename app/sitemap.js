import {solutions} from '@/lib/solution-pages';
import {industries} from '@/lib/industry-pages';
export default function sitemap(){return ['', '/healthcare','/other-industries','/subscribe','/solutions','/industries','/security',...industries.map(p=>'/industries/'+p[0]),...solutions.map(p=>'/solutions/'+p[0])].map(path=>({url:'https://selko360.com'+path}));}
