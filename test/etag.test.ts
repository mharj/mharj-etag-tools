import {Err, Ok} from '@luolapeikko/result-option';
import {Effect} from 'effect';
import {describe, expect, it} from 'vitest';
import {getETag, getETagResult, getEtagHeader, haveETag, type IEtagObject, unWrapEtag, unWrapEtagResult, wrapEtag} from '../src/index';

describe('etag utils', function () {
	describe('wrapEtag', function () {
		it('test wrap data without etag', function () {
			expect(wrapEtag('hello')).to.be.eql({data: 'hello', etag: null});
			expect(wrapEtag('hello', null)).to.be.eql({data: 'hello', etag: null});
			expect(wrapEtag(['hello'], null)).to.be.eql({data: ['hello'], etag: null});
		});
		it('test wrap data with etag', function () {
			expect(wrapEtag('hello', '123')).to.be.eql({data: 'hello', etag: '123'});
		});
	});
	describe('unWrapEtag', function () {
		it('test unwrap data', function () {
			expect(unWrapEtag({data: 'hello', etag: '123'})).to.be.eql('hello');
			expect(unWrapEtag({data: ['hello'], etag: '123'})).to.be.eql(['hello']);
		});
		it('should not unwrap data from broken object', function () {
			expect(() => unWrapEtag('123123123' as any)).to.throw(TypeError, 'data is not ETag object');
		});
		it('should not get etag from broken object', function () {
			expect(() => getETag('123123123' as any)).to.throw(TypeError, 'data is not ETag object');
		});
	});
	describe('unWrapEtag with Results', function () {
		it('test unwrap data', function () {
			expect(unWrapEtag({data: 'hello', etag: '123'}, [(value) => Ok(value), (err) => Err(err)]).unwrap()).to.be.eql('hello');
			expect(unWrapEtag({data: ['hello'], etag: '123'}, [(value) => Ok(value), (err) => Err(err)]).unwrap()).to.be.eql(['hello']);
		});
		it('should not unwrap data from broken object', function () {
			expect(() => unWrapEtag('123123123' as any, [(value) => Ok(value), (err) => Err(err)]).unwrap()).to.throw(TypeError, 'data is not ETag object');
		});
	});
	describe('unWrapEtag with Effect', function () {
		it('test unwrap data', function () {
			expect(Effect.runSync(unWrapEtag({data: 'hello', etag: '123'}, [(value) => Effect.succeed(value), (err) => Effect.fail(err)]))).to.be.eql('hello');
			expect(Effect.runSync(unWrapEtag({data: ['hello'], etag: '123'}, [(value) => Effect.succeed(value), (err) => Effect.fail(err)]))).to.be.eql(['hello']);
		});
		it('should not unwrap data from broken object', function () {
			expect(() => Effect.runSync(unWrapEtag('123123123' as any, [(value) => Effect.succeed(value), (err) => Effect.fail(err)]))).to.throw(
				TypeError,
				'data is not ETag object',
			);
		});
	});
	describe('unWrapEtagResult', function () {
		it('should throw syntax error', function () {
			expect(() => unWrapEtagResult({data: 'hello', etag: '123'})).to.throw('use unWrapEtag with [(value) => Ok(value), (err) => Err(err)] callback argument');
		});
	});
	describe('haveETag', function () {
		it('test object have etag', function () {
			const undefinedData = undefined as any;
			const nullData = null as any;
			expect(haveETag({data: 'asd', etag: '123'})).to.be.eql(true);
			expect(haveETag({data: 'asd', etag: null})).to.be.eql(false);
			expect(haveETag(undefinedData)).to.be.eql(false);
			expect(haveETag(nullData)).to.be.eql(false);
		});
	});
	describe('getETag', function () {
		it('tests to read etag', function () {
			const data: IEtagObject<string> = {data: 'asd', etag: '123'};
			if (!haveETag(data)) {
				throw new Error('should not happen');
			}
			expect(getETag(data)).to.be.eql('123');
		});
		it('tests to read etag with Result', function () {
			const data: IEtagObject<string> = {data: 'asd', etag: '123'};
			if (!haveETag(data)) {
				throw new Error('should not happen');
			}
			expect(getETag(data, [(value) => Ok(value), (err) => Err(err)]).unwrap()).to.be.eql('123');
		});
		it('tests to read etag with Effect', function () {
			const data: IEtagObject<string> = {data: 'asd', etag: '123'};
			if (!haveETag(data)) {
				throw new Error('should not happen');
			}
			expect(Effect.runSync(getETag(data, [(value) => Effect.succeed(value), (err) => Effect.fail(err)]))).to.be.eql('123');
		});
	});

	describe('getETagResult', function () {
		it('should throw syntax error', function () {
			expect(() => getETagResult({data: 'asd', etag: '123'})).to.throw('use getETag with [(value) => Ok(value), (err) => Err(err)] callback argument');
		});
	});
	describe('getEtagHeader', function () {
		it('tests to read etag from header', function () {
			const headers = new Headers();
			headers.set('ETag', '123');
			const res = new Response('body', {headers});
			expect(getEtagHeader(res)).to.be.eql('123');
		});
		it('tests to read no etag from header', function () {
			const headers = new Headers();
			const res = new Response('body', {headers});
			expect(getEtagHeader(res)).to.be.eql(null);
		});
	});
});
