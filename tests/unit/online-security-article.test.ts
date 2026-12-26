import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {blogPosts} from '../../src/content/blog';
import {onlineSecurityArticle as article,onlineSecurityTarget} from '../../src/content/blog-online-security';
import {onlineSecurityArticleEntity,onlineSecurityServiceEntity,onlineSecuritySummary} from '../../src/seo/online-security-entities';
import {absoluteUrl} from '../../src/seo/metadata';
test('new illustrated article has an independent educational intent and explicitly cites the existing service owner',()=>{
 assert.equal(blogPosts.filter(post=>post.slug===article.slug).length,1);assert.ok(article.title.includes('امداد خودرو آنلاین'));assert.ok(article.sections.length>=8);assert.ok(article.faqs&&article.faqs.length>=4);assert.equal(article.links?.[0].href,onlineSecurityTarget);assert.ok(article.sources?.some(source=>decodeURI(source.url)===decodeURI(absoluteUrl(onlineSecurityTarget))));assert.ok(existsSync('public'+article.image));assert.ok(existsSync('public/images/og/secure-online-roadside.jpg'));assert.match(article.imageAlt??'',/مفهومی/);
});
test('article and target augment the same stable entities without canonicalizing the article into the service',()=>{
 const a=onlineSecurityArticleEntity(),s=onlineSecurityServiceEntity();assert.equal(a['@id'],absoluteUrl('/blog/'+article.slug)+'#article');assert.equal(a.about['@id'],absoluteUrl(onlineSecurityTarget)+'#service');assert.equal(a.mentions['@id'],s['@id']);assert.equal(s.hasPart.text,onlineSecuritySummary);assert.equal(s.relatedLink,absoluteUrl('/blog/'+article.slug));assert.ok(!JSON.stringify(a).includes('aggregateRating'));assert.ok(!JSON.stringify(a).includes('sameAs'));
});
