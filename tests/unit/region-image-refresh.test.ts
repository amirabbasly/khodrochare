import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {tehranRegionBriefs} from '../../src/content/tehran-region-briefs';
import {refreshedBlogMedia} from '../../src/content/blog-image-refresh';
import {blogPosts} from '../../src/content/blog';
test('five Tehran regional answers are distinct and point to existing service owners',()=>{
 const items=Object.entries(tehranRegionBriefs);assert.equal(items.length,5);assert.equal(new Set(items.map(([,b])=>b.answer)).size,5);for(const [slug,b]of items){assert.ok(slug.endsWith('تهران'));assert.equal(b.checks.length,3);assert.equal(b.links.length,2);assert.ok(b.boundary.length>60);for(const link of b.links)assert.ok(link.href.startsWith('/تهران/'));}
});
test('ten new illustrations override the final article media without missing WebP or social twins',()=>{
 assert.equal(Object.keys(refreshedBlogMedia).length,10);const images=new Set<string>();for(const [slug,media]of Object.entries(refreshedBlogMedia)){const article=blogPosts.find(p=>p.slug===slug);assert.ok(article);assert.equal(article.image,media.image);assert.equal(article.imageAlt,media.imageAlt);assert.equal(blogPosts.filter(p=>p.image===media.image).length,1);assert.ok(existsSync('public'+media.image));assert.ok(existsSync('public/images/og/'+slug+'.jpg'));assert.match(media.caption,/هوش مصنوعی/);images.add(media.image);}assert.equal(images.size,10);
});
