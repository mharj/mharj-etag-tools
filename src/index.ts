const notValidEtag = 'data is not ETag object';

export interface IEtagObject<T = unknown> {
	readonly etag: string | null;
	readonly data: T;
}

interface IWithEtagObject<T = unknown> extends IEtagObject<T> {
	readonly etag: string;
}

/**
 * Type guard to check if an object is an IEtagObject shape object.
 * @param {IEtagObject} data - The object to validate.
 * @template T data
 * @return {data is IEtagObject<T>} True if the object is an ETag object, false otherwise.
 */
export function isEtagObject<T = unknown>(data: IEtagObject<T>): data is IEtagObject<T> {
	return typeof data === 'object' && data !== null && 'etag' in data && 'data' in data;
}

/**
 * Creates a new ETag object.
 * @example
 * wrapEtag('asd', '123') // {data: 'asd', etag: '123'}
 * @param data data inside of object
 * @param etag ETag or null
 * @template T data
 * @return {IEtagObject<T>}
 */
export function wrapEtag<T = unknown>(data: T, etag: string): IWithEtagObject<T>;
export function wrapEtag<T = unknown>(data: T, etag?: null): IEtagObject<T>;
export function wrapEtag<T = unknown>(data: T, etag: string | null = null): IEtagObject<T> {
	return {
		data,
		etag,
	};
}

/**
 * Result Generator callbacks
 * @example
 * [(value) => Ok(value), (err) => Err(err)] // for results
 * [(value) => Effect.succeed(value), (err) => Effect.fail(err)] // for effects
 */
export type ResGen<Ok, Err, IOk, IErr> = [(value: Ok) => IOk, (reason: Err) => IErr];

/**
 * Unwraps the data from an ETag object.
 * @example
 * unWrapEtag({data: 'asd', etag: '123'}) // 'asd'
 * unWrapEtag({data: 'asd', etag: '123'}, [(value) => Ok(value), (err) => Err(err)]) // Ok('asd') or Err(TypeError)
 * @param etagObject ETag Object
 * @template T data
 * @return {<T>} object data
 * @throws {TypeError} if `etagObject` is not an ETag object type
 */
export function unWrapEtag<T = unknown>(etagObject: IEtagObject<T>): T;
/**
 * Unwraps the data from an ETag object.
 * @example
 * unWrapEtag({data: 'asd', etag: '123'}) // 'asd'
 * unWrapEtag({data: 'asd', etag: '123'}, [(value) => Ok(value), (err) => Err(err)]) // Ok('asd') or Err(TypeError)
 * @param etagObject ETag Object
 * @param {ResGen<T, TypeError, IOk, IErr>} callbacks Optional callbacks for handling success and error wrapping (Result, Effect, etc.)
 * @template T data
 * @template IOk success instance callback return type
 * @template IErr error instance callback return type
 * @return {<T>} object data
 * @throws {TypeError} if `etagObject` is not an ETag object type
 */
export function unWrapEtag<T, IOk, IErr>(etagObject: IEtagObject<T>, callbacks: ResGen<T, TypeError, IOk, IErr>): IOk | IErr;
export function unWrapEtag<T, IOk, IErr>(etagObject: IEtagObject<T>, callbacks?: ResGen<T, TypeError, IOk, IErr>): T | IOk | IErr {
	const [resolve, reject] = callbacks ?? [
		(value): T => value,
		(err): never => {
			throw err;
		},
	];
	if (!isEtagObject(etagObject)) {
		return reject(new TypeError(notValidEtag));
	}
	return resolve(etagObject.data);
}

/**
 * Retrieves the ETag value [Result](https://luolapeikko.github.io/result-option/types/IResult.html) from an ETag object.
 * @example
 * unWrapEtagResult({data: 'asd', etag: '123'}).unwrap() // 'asd'
 * @param etagObject ETag Object
 * @template T data
 * @deprecated Use `unWrapEtag` with `[(value) => Ok(value), (err) => Err(err)]` callback argument instead.
 * @return {IResult<T, TypeError>} object data as Result
 */
export function unWrapEtagResult<T = unknown>(_etagObject: IEtagObject<T>): never {
	throw new SyntaxError('use unWrapEtag with [(value) => Ok(value), (err) => Err(err)] callback argument');
}

/**
 * Retrieves the ETag value from an ETag object.
 * @example
 * getETag({data: 'asd', etag: '123'}) // '123'
 * @param etagObject ETag Object
 * @template T data
 * @return {string} The ETag value.
 * @throws {TypeError} If the input is not an ETag object.
 */
export function getETag<T = unknown>(etagObject: IWithEtagObject<T>): string;
/**
 * Retrieves the ETag value from an ETag object.
 * @example
 * getETag({data: 'asd', etag: '123'}) // '123'
 * @param etagObject ETag Object
 * @param {ResGen<T, TypeError, IOk, IErr>} callbacks Optional callbacks for handling success and error wrapping (Result, Effect, etc.)
 * @template T data
 * @template IOk success instance callback return type
 * @template IErr error instance callback return type
 * @return {string} The ETag value.
 * @throws {TypeError} If the input is not an ETag object.
 */
export function getETag<T, IOk, IErr>(etagObject: IWithEtagObject<T>, callbacks: ResGen<string, TypeError, IOk, IErr>): IOk | IErr;
export function getETag<T, IOk, IErr>(etagObject: IWithEtagObject<T>, callbacks?: ResGen<string, TypeError, IOk, IErr>): string | IOk | IErr {
	const [resolve, reject] = callbacks ?? [
		(value): string => value,
		(err): never => {
			throw err;
		},
	];
	if (!isEtagObject(etagObject)) {
		return reject(new TypeError(notValidEtag));
	}
	return resolve(etagObject.etag);
}

/**
 * Retrieves the ETag value as [Result](https://luolapeikko.github.io/result-option/types/IResult.html) from an ETag object.
 * @example
 * getETagResult({data: 'asd', etag: '123'}).unwrap() // '123'
 * @param etagData ETag Object
 * @deprecated Use `getETag` with `[(value) => Ok(value), (err) => Err(err)]` callback argument instead.
 * @template T data
 * @return {IResult<string, TypeError>} ETag value as Result
 */
export function getETagResult<T = unknown>(_etagData: IWithEtagObject<T>): never {
	throw new SyntaxError('use getETag with [(value) => Ok(value), (err) => Err(err)] callback argument');
}

/**
 * Type guard to check if an object is an IWithEtagObject shape object.
 * @example
 * haveETag({data: 'asd', etag: '123'}) // true
 * @param {IEtagObject<T>} etagData - The ETag object to check.
 * @template T data
 * @return {etagData is IWithEtagObject<T>} True if the ETag value is set, false otherwise.
 */
export function haveETag<T = unknown>(etagData: IEtagObject<T>): etagData is IWithEtagObject<T> {
	if (!isEtagObject(etagData)) {
		return false;
	}
	return etagData.etag !== null;
}

/**
 * Retrieves the ETag value from a Response object's headers.
 *
 * @param {Response} res - The Response object to retrieve the ETag from.
 * @return {string | null} The ETag value, or null if not found.
 */
export function getEtagHeader(res: Response): string | null {
	return res.headers.get('ETag');
}
