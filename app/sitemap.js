import {solutions} from '@/lib/solution-pages';
import {industries} from '@/lib/industry-pages';
import {articles} from '@/lib/resource-articles';
export default function sitemap(){return ['', '/healthcare','/other-industries','/subscribe','/solutions','/industries','/security','/legal','/support','/account-deletion','/myselko','/resources','/resources/tools',...articles.map(a=>'/resources/'+a[0]),...industries.map(p=>'/industries/'+p[0]),...solutions.map(p=>'/solutions/'+p[0])].map(path=>({url:'https://selko360.com'+path}));}
