(function(global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ?  factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.UI = {})));
})(this, function(exports) {
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
// \0rolldown/runtime.js
	var __defProp = Object.defineProperty;
	var __exportAll = (all, flags) => {
		let target = Object.setPrototypeOf({}, null);
		for (var name in all) {
			__defProp(target, name, {
				get: all[name],
				enumerable: true
			});
		}
		if (!(flags & 1)) {
			__defProp(target, Symbol.toStringTag, { value: "Module" });
		}
		return flags & 2 ? target : Object.preventExtensions(target);
	};

// node_modules/@fr0st/core/dist/frost-core.esm.js
	var frost_core_esm_exports = /* @__PURE__ */ __exportAll({
		animation: () => animation,
		callDomMethod: () => callDomMethod,
		camelCase: () => camelCase,
		capitalize: () => capitalize,
		clamp: () => clamp,
		clampPercent: () => clampPercent,
		compose: () => compose,
		curry: () => curry,
		debounce: () => debounce$1,
		diff: () => diff,
		dist: () => dist,
		escape: () => escape,
		escapeRegExp: () => escapeRegExp,
		evaluate: () => evaluate,
		extend: () => extend,
		flatten: () => flatten,
		forgetDot: () => forgetDot,
		getDecimalPlaces: () => getDecimalPlaces,
		getDomProperty: () => getDomProperty,
		getDot: () => getDot,
		hasDot: () => hasDot,
		humanize: () => humanize,
		intersect: () => intersect,
		inverseLerp: () => inverseLerp,
		isArray: () => isArray,
		isArrayLike: () => isArrayLike,
		isBoolean: () => isBoolean,
		isDocument: () => isDocument,
		isElement: () => isElement,
		isFragment: () => isFragment,
		isFunction: () => isFunction,
		isNaN: () => isNaN,
		isNode: () => isNode,
		isNull: () => isNull,
		isNumeric: () => isNumeric,
		isObject: () => isObject,
		isPlainObject: () => isPlainObject,
		isShadow: () => isShadow,
		isString: () => isString,
		isText: () => isText,
		isUndefined: () => isUndefined,
		isWindow: () => isWindow,
		kebabCase: () => kebabCase,
		len: () => len,
		lerp: () => lerp,
		map: () => map,
		merge: () => merge,
		normalizeText: () => normalizeText,
		once: () => once,
		partial: () => partial,
		pascalCase: () => pascalCase,
		pipe: () => pipe,
		pluckDot: () => pluckDot,
		random: () => random,
		randomInt: () => randomInt,
		randomString: () => randomString,
		randomValue: () => randomValue,
		range: () => range,
		setDot: () => setDot,
		snakeCase: () => snakeCase,
		throttle: () => throttle,
		times: () => times,
		toStep: () => toStep,
		unescape: () => unescape,
		unique: () => unique,
		wrap: () => wrap$2
	});
	/**
	* DOM methods
	*/
	/**
	* Calls a DOM method without named-property collisions, preserving the receiver.
	* @param {*} node The node or ordinary value.
	* @param {string|symbol} method The method to call.
	* @param {...*} args The arguments to pass.
	* @returns {*} The method's return value.
	*/
	var callDomMethod = (node, method, ...args) => Reflect.apply(getDomProperty(node, method), node, args);
	/**
	* Reads a DOM prototype property without named-property collisions, or an ordinary property for non-DOM values.
	* @param {*} node The node or ordinary value.
	* @param {string|symbol} property The property to read.
	* @returns {*} The property value.
	*/
	var getDomProperty = (node, property) => {
		const prototype = Object.getPrototypeOf(node);
		return prototype && "nodeType" in prototype ? Reflect.get(prototype, property, node) : node[property];
	};
	/**
	* Testing methods
	*/
	var ELEMENT_NODE = 1;
	var TEXT_NODE = 3;
	var COMMENT_NODE = 8;
	var DOCUMENT_NODE = 9;
	var DOCUMENT_FRAGMENT_NODE = 11;
	/**
	* Reads a node type without named-property collisions.
	* @param {*} value The value to read.
	* @returns {*} The node type, or the input if falsy.
	*/
	var getNodeType = (value) => value && getDomProperty(value, "nodeType");
	/**
	* Checks whether a value is an array.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is an array.
	*/
	var isArray = Array.isArray;
	/**
	* Checks whether a value is array-like.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is array-like.
	*/
	var isArrayLike = (value) => {
		if (isArray(value)) return true;
		if (!isObject(value) || isFunction(value) || isWindow(value) || isElement(value)) return false;
		if (isFunction(value[Symbol.iterator])) return true;
		const length = value.length;
		return isNumeric(length) && (!length || length - 1 in value);
	};
	/**
	* Checks whether a value is a boolean.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a boolean.
	*/
	var isBoolean = (value) => typeof value === "boolean";
	/**
	* Checks whether a value is a Document.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a Document.
	*/
	var isDocument = (value) => getNodeType(value) === DOCUMENT_NODE;
	/**
	* Checks whether a value is an Element.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is an Element.
	*/
	var isElement = (value) => getNodeType(value) === ELEMENT_NODE;
	/**
	* Checks whether a value is a DocumentFragment (and not a ShadowRoot).
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a DocumentFragment.
	*/
	var isFragment = (value) => getNodeType(value) === DOCUMENT_FRAGMENT_NODE && !value.host;
	/**
	* Checks whether a value is a function.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a function.
	*/
	var isFunction = (value) => typeof value === "function";
	/**
	* Checks whether a value is NaN.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is NaN.
	*/
	var isNaN = Number.isNaN;
	/**
	* Checks whether a value is an Element, Text node, or Comment node.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is an Element, Text node, or Comment node.
	*/
	var isNode = (value) => {
		const nodeType = getNodeType(value);
		return nodeType === ELEMENT_NODE || nodeType === TEXT_NODE || nodeType === COMMENT_NODE;
	};
	/**
	* Checks whether a value is null.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is null.
	*/
	var isNull = (value) => value === null;
	/**
	* Checks whether a value is numeric.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is numeric.
	*/
	var isNumeric = (value) => {
		try {
			return !isNaN(Number.parseFloat(value)) && isFinite(value);
		} catch {
			return false;
		}
	};
	/**
	* Checks whether a value is an object-like reference, including arrays and functions.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is an object-like reference.
	*/
	var isObject = (value) => Boolean(value) && value === Object(value);
	/**
	* Checks whether a value is a plain object.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a plain object.
	*/
	var isPlainObject = (value) => {
		if (!isObject(value)) return false;
		const prototype = Object.getPrototypeOf(value);
		return prototype === null || Object.getPrototypeOf(prototype) === null;
	};
	/**
	* Checks whether a value is a ShadowRoot.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a ShadowRoot.
	*/
	var isShadow = (value) => getNodeType(value) === DOCUMENT_FRAGMENT_NODE && Boolean(value.host);
	/**
	* Checks whether a value is a string.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a string.
	*/
	var isString = (value) => typeof value === "string";
	/**
	* Checks whether a value is a text Node.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a text Node.
	*/
	var isText = (value) => getNodeType(value) === TEXT_NODE;
	/**
	* Checks whether a value is undefined.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is undefined.
	*/
	var isUndefined = (value) => value === void 0;
	/**
	* Checks whether a value is a Window.
	* @param {*} value The value to test.
	* @returns {boolean} Whether the value is a Window.
	*/
	var isWindow = (value) => Boolean(value) && Boolean(value.document) && getDomProperty(value.document, "defaultView") === value;
	/**
	* Math methods
	*/
	/**
	* Gets the decimal precision represented by a number.
	* @param {number} value The input number.
	* @returns {number} The decimal precision.
	*/
	var getDecimalPlaces = (value) => {
		const [coefficient, exponent = 0] = `${value}`.toLowerCase().split("e");
		const decimals = (coefficient.split(".")[1] || "").length;
		return Math.max(0, decimals - Number(exponent));
	};
	/**
	* Clamps a value between a minimum and a maximum.
	* @param {number} value The value to clamp.
	* @param {number} [min=0] The minimum value of the clamped range.
	* @param {number} [max=1] The maximum value of the clamped range.
	* @returns {number} The clamped value.
	*/
	var clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
	/**
	* Clamps a value between 0 and 100.
	* @param {number} value The value to clamp.
	* @returns {number} The clamped value.
	*/
	var clampPercent = (value) => clamp(value, 0, 100);
	/**
	* Calculates the distance between two vectors.
	* @param {number} x1 The first vector X co-ordinate.
	* @param {number} y1 The first vector Y co-ordinate.
	* @param {number} x2 The second vector X co-ordinate.
	* @param {number} y2 The second vector Y co-ordinate.
	* @returns {number} The distance between the vectors.
	*/
	var dist = (x1, y1, x2, y2) => len(x1 - x2, y1 - y2);
	/**
	* Calculates the inverse linear interpolation amount from one value to another.
	* @param {number} v1 The starting value.
	* @param {number} v2 The ending value.
	* @param {number} value The value to inverse interpolate.
	* @returns {number} The interpolated amount.
	*/
	var inverseLerp = (v1, v2, value) => (value - v1) / (v2 - v1);
	/**
	* Calculates the length of an X,Y vector.
	* @param {number} x The X co-ordinate.
	* @param {number} y The Y co-ordinate.
	* @returns {number} The length of the vector.
	*/
	var len = Math.hypot;
	/**
	* Calculates a linear interpolation from one value to another.
	* @param {number} v1 The starting value.
	* @param {number} v2 The ending value.
	* @param {number} amount The amount to interpolate.
	* @returns {number} The interpolated value.
	*/
	var lerp = (v1, v2, amount) => v1 * (1 - amount) + v2 * amount;
	/**
	* Maps a value from one range to another.
	* @param {number} value The value to map.
	* @param {number} fromMin The minimum value of the current range.
	* @param {number} fromMax The maximum value of the current range.
	* @param {number} toMin The minimum value of the target range.
	* @param {number} toMax The maximum value of the target range.
	* @returns {number} The mapped value.
	*/
	var map = (value, fromMin, fromMax, toMin, toMax) => (value - fromMin) * (toMax - toMin) / (fromMax - fromMin) + toMin;
	/**
	* Returns a random floating-point number.
	* @param {number} [a=1] The upper bound (exclusive) when `b` is omitted; otherwise the minimum bound (inclusive).
	* @param {number} [b] The maximum value (exclusive).
	* @returns {number} A random number.
	*/
	var random = (a = 1, b = null) => isNull(b) ? Math.random() * a : map(Math.random(), 0, 1, a, b);
	/**
	* Returns a random integer.
	* @param {number} [a=1] The upper bound (exclusive) when `b` is omitted; otherwise the minimum bound (inclusive).
	* @param {number} [b] The maximum value (exclusive).
	* @returns {number} A random integer.
	* @throws {RangeError} If the bounds contain no integer.
	*/
	var randomInt = (a = 1, b = null) => {
		const min = Math.ceil(Math.min(a, isNull(b) ? 0 : b));
		const max = Math.ceil(Math.max(a, isNull(b) ? 0 : b));
		if (min >= max) throw new RangeError("The bounds do not contain an integer");
		return min + Math.floor(Math.random() * (max - min));
	};
	/**
	* Constrains a number to a specified step size.
	* @param {number} value The value to constrain.
	* @param {number} step The step size.
	* @returns {number} The constrained value.
	*/
	var toStep = (value, step = .01) => {
		if (step === 0) return value;
		step = Math.abs(step);
		const result = Math.round(value / step) * step;
		const precision = getDecimalPlaces(step);
		if (precision > 100) return result;
		return Number(result.toFixed(precision));
	};
	/**
	* Array methods
	*/
	/**
	* Creates a new array containing values from the first array that do not exist in any of the additional arrays.
	* @template T
	* @param {T[]} array The input array.
	* @param {...T[]} arrays The arrays to compare against.
	* @returns {T[]} The filtered array.
	*/
	var diff = (array, ...arrays) => {
		const sets = arrays.map((other) => new Set(other));
		return array.filter((value) => !sets.some((other) => other.has(value)));
	};
	/**
	* Creates a new array containing the unique values that exist in all of the provided arrays.
	* @template T
	* @param {...T[]} arrays The input arrays.
	* @returns {T[]} The intersected array.
	*/
	var intersect = (...arrays) => {
		if (!arrays.length) return [];
		const [array, ...others] = arrays;
		const sets = others.map((other) => new Set(other));
		return unique(array).filter((value) => sets.every((other) => other.has(value)));
	};
	/**
	* Merges values from one or more arrays or array-like objects into an array.
	* @template T
	* @param {T[]} [array=[]] The array to merge into.
	* @param {...ArrayLike<T>} arrays The arrays or array-like objects to merge.
	* @returns {T[]} The merged array.
	* @throws {RangeError} If an array-like length is infinite.
	*/
	var merge = (array = [], ...arrays) => {
		for (const other of arrays) {
			const length = Math.max(0, Math.floor(Number(other.length) || 0));
			if (!Number.isFinite(length)) throw new RangeError("Array-like length must be finite");
			for (let i = 0; i < length; i++) array.push(other[i]);
		}
		return array;
	};
	/**
	* Selects a random value from an array.
	* @template T
	* @param {T[]} array The input array.
	* @returns {T|null} A random value from the array, or null if the array is empty.
	*/
	var randomValue = (array) => array.length ? array[randomInt(array.length)] : null;
	/**
	* Creates an array containing a range of values.
	* @param {number} start The first value of the sequence.
	* @param {number} end The target value for the sequence. It is included only when the step lands on it exactly.
	* @param {number} [step=1] The increment between values in the sequence. Negative values are treated as positive, and `0` returns an empty array.
	* @returns {number[]} The array of values from start toward end.
	*/
	var range = (start, end, step = 1) => {
		if (step === 0) return [];
		step = Math.abs(step);
		const direction = Math.sign(end - start);
		const steps = toStep(Math.abs(end - start) / step, 1e-10);
		return Array.from({ length: Math.floor(steps) + 1 }, (_, index) => {
			if (index > 0 && index === steps) return end;
			return start + toStep(index * step * direction, step);
		});
	};
	/**
	* Removes duplicate elements from an array.
	* @template T
	* @param {T[]} array The input array.
	* @returns {T[]} The de-duplicated array.
	*/
	var unique = (array) => Array.from(new Set(array));
	/**
	* Creates an array from a value, copying iterable and array-like objects.
	* @template T
	* @param {T|T[]|ArrayLike<T>|Iterable<T>|undefined} value The input value.
	* @returns {T[]} The wrapped array.
	*/
	var wrap$2 = (value) => {
		if (isUndefined(value)) return [];
		if (isArray(value)) return value;
		if (isObject(value) && isFunction(value[Symbol.iterator])) return Array.from(value);
		return isArrayLike(value) ? merge([], value) : [value];
	};
	/**
	* Function methods
	*/
	/**
	* A wrapped callback that exposes a `cancel()` method.
	* @template {(...args: any[]) => any} T
	* @typedef {((...args: Parameters<T>) => void) & { cancel: () => void }} CancelableWrapper
	*/
	/**
	* Whether the browser animation frame API is available.
	* @type {boolean}
	*/
	var isBrowser = typeof window !== "undefined" && "requestAnimationFrame" in window;
	/**
	* Schedules a callback on the next animation frame, using a timer outside browsers.
	* @param {Function} callback The callback to execute.
	* @returns {number|ReturnType<typeof setTimeout>} The animation frame ID or timer handle.
	*/
	var _requestAnimationFrame = isBrowser ? (callback) => window.requestAnimationFrame(callback) : (callback) => setTimeout(callback, 1e3 / 60);
	/**
	* Creates a wrapped version of a function that executes at most once per animation frame
	* (using the most recent arguments passed to it).
	* @template {(...args: any[]) => any} T
	* @param {T} callback The function to wrap.
	* @param {object} [options] Options for executing the function.
	* @param {boolean} [options.leading=false] Whether to execute on the leading edge of the animation frame.
	* @returns {CancelableWrapper<T>} The wrapped function.
	*/
	var animation = (callback, { leading = false } = {}) => {
		let animationReference = null;
		let newArgs;
		let newThis;
		let running = false;
		const cancel = () => {
			if (animationReference !== null) {
				if (isBrowser) window.cancelAnimationFrame(animationReference);
				else clearTimeout(animationReference);
			}
			animationReference = null;
			newArgs = null;
			newThis = null;
			running = false;
		};
		const animation = function(...args) {
			newArgs = args;
			newThis = this;
			if (running) return;
			running = true;
			animationReference = _requestAnimationFrame(() => {
				const args = newArgs;
				const thisArg = newThis;
				animationReference = null;
				newArgs = null;
				newThis = null;
				running = false;
				if (!leading) callback.apply(thisArg, args);
			});
			if (leading) try {
				callback.apply(this, args);
			} catch (error) {
				cancel();
				throw error;
			}
		};
		animation.cancel = cancel;
		return animation;
	};
	/**
	* Creates a wrapped function that executes each callback in reverse order,
	* passing the result from each function to the previous.
	* @param {...((value: any) => any)} callbacks Callback functions to execute.
	* @returns {(arg: any) => any} The wrapped function.
	*/
	var compose = (...callbacks) => function(arg) {
		return callbacks.reduceRight((acc, callback) => callback.call(this, acc), arg);
	};
	/**
	* Creates a wrapped version of a function that returns new functions
	* until the number of total arguments passed reaches the arguments length
	* of the original function (at which point the function will execute).
	* @template {(...args: any[]) => any} T
	* @param {T} callback The function to wrap.
	* @returns {Function} The wrapped function.
	*/
	var curry = (callback) => {
		const curried = function(...args) {
			const thisArg = this;
			if (args.length >= callback.length) return callback.apply(thisArg, args);
			return (...newArgs) => curried.apply(thisArg, args.concat(newArgs));
		};
		return curried;
	};
	/**
	* Creates a wrapped version of a function that executes once per wait period
	* (using the most recent arguments passed to it).
	* @template {(...args: any[]) => any} T
	* @param {T} callback The function to wrap.
	* @param {number} [wait=0] The number of milliseconds to wait until next execution.
	* @param {object} [options] Options for executing the function.
	* @param {boolean} [options.leading=false] Whether to execute on the leading edge of the wait period.
	* @param {boolean} [options.trailing=true] Whether to execute on the trailing edge of the wait period.
	* @returns {CancelableWrapper<T>} The wrapped function.
	*/
	var debounce$1 = (callback, wait = 0, { leading = false, trailing = true } = {}) => {
		let debounceReference = null;
		let newArgs;
		let newThis;
		let trailingPending = false;
		const cancel = () => {
			if (debounceReference !== null) clearTimeout(debounceReference);
			debounceReference = null;
			newArgs = null;
			newThis = null;
			trailingPending = false;
		};
		const debounced = function(...args) {
			if (!leading && !trailing) return;
			const callLeading = leading && debounceReference === null;
			if (debounceReference !== null) {
				clearTimeout(debounceReference);
				trailingPending = true;
			} else trailingPending = false;
			newArgs = args;
			newThis = this;
			debounceReference = setTimeout(() => {
				const args = newArgs;
				const thisArg = newThis;
				const callTrailing = trailing && (!leading || trailingPending);
				debounceReference = null;
				newArgs = null;
				newThis = null;
				trailingPending = false;
				if (callTrailing) callback.apply(thisArg, args);
			}, wait);
			if (callLeading) try {
				callback.apply(this, args);
			} catch (error) {
				cancel();
				throw error;
			}
		};
		debounced.cancel = cancel;
		return debounced;
	};
	/**
	* Evaluates a value from a function or a value.
	* @template T
	* @param {T|(() => T)} value The value to evaluate.
	* @returns {T} The evaluated value.
	*/
	var evaluate = (value) => isFunction(value) ? value() : value;
	/**
	* Creates a wrapped version of a function that only ever executes once.
	* Subsequent calls to the wrapped function will return the result of the first successful call.
	* @template {(...args: any[]) => any} T
	* @param {T} callback The function to wrap.
	* @returns {(...args: Parameters<T>) => ReturnType<T>} The wrapped function.
	*/
	var once = (callback) => {
		let ran = false;
		let result;
		return function(...args) {
			if (ran) return result;
			ran = true;
			try {
				result = callback.apply(this, args);
				return result;
			} catch (error) {
				ran = false;
				throw error;
			}
		};
	};
	/**
	* Creates a wrapped version of a function with predefined arguments.
	* @template {(...args: any[]) => any} T
	* @param {T} callback The function to wrap.
	* @param {...*} [defaultArgs] Default arguments to pass to the function.
	* @returns {(...args: any[]) => ReturnType<T>} The wrapped function.
	*/
	var partial = (callback, ...defaultArgs) => function(...args) {
		const preparedArgs = defaultArgs.map((value) => isUndefined(value) ? args.shift() : value);
		return callback.apply(this, preparedArgs.concat(args));
	};
	/**
	* Creates a wrapped function that executes each callback in order,
	* passing the result from each function to the next.
	* @param {...((value: any) => any)} callbacks Callback functions to execute.
	* @returns {(arg: any) => any} The wrapped function.
	*/
	var pipe = (...callbacks) => function(arg) {
		return callbacks.reduce((acc, callback) => callback.call(this, acc), arg);
	};
	/**
	* Creates a wrapped version of a function that executes at most once per wait period.
	* (using the most recent arguments passed to it).
	* @template {(...args: any[]) => any} T
	* @param {T} callback The function to wrap.
	* @param {number} [wait=0] The number of milliseconds to wait until next execution.
	* @param {object} [options] Options for executing the function.
	* @param {boolean} [options.leading=true] Whether to execute on the leading edge of the wait period.
	* @param {boolean} [options.trailing=true] Whether to execute on the trailing edge of the wait period.
	* @returns {CancelableWrapper<T>} The wrapped function.
	*/
	var throttle = (callback, wait = 0, { leading = true, trailing = true } = {}) => {
		let throttleReference = null;
		let lastRan;
		let newArgs;
		let newThis;
		const cancel = () => {
			if (throttleReference !== null) clearTimeout(throttleReference);
			throttleReference = null;
			lastRan = void 0;
			newArgs = null;
			newThis = null;
		};
		const runTrailing = () => {
			const args = newArgs;
			const thisArg = newThis;
			throttleReference = null;
			newArgs = null;
			newThis = null;
			lastRan = Date.now();
			callback.apply(thisArg, args);
		};
		const throttled = function(...args) {
			const now = Date.now();
			const delta = lastRan === void 0 ? null : now - lastRan;
			if (leading && (delta === null || delta >= wait)) {
				if (throttleReference !== null) {
					clearTimeout(throttleReference);
					throttleReference = null;
				}
				newArgs = null;
				newThis = null;
				lastRan = now;
				try {
					callback.apply(this, args);
				} catch (error) {
					cancel();
					throw error;
				}
				return;
			}
			if (!trailing) return;
			newArgs = args;
			newThis = this;
			if (throttleReference !== null) return;
			throttleReference = setTimeout(runTrailing, delta === null || !leading && delta >= wait ? wait : Math.max(0, wait - delta));
		};
		throttled.cancel = cancel;
		return throttled;
	};
	/**
	* Executes a function a specified number of times.
	* @param {() => (boolean|void)} callback The callback function to execute.
	* @param {number} amount The number of times to execute the callback.
	* @returns {void} Nothing.
	*/
	var times = (callback, amount) => {
		while (amount-- > 0) if (callback() === false) break;
	};
	/**
	* Object methods
	*/
	/**
	* Assigns an own property, creating new properties without invoking inherited setters.
	* @param {object} object The object to modify.
	* @param {string} key The key to assign.
	* @param {*} value The value to assign.
	* @returns {void} Nothing.
	*/
	var assignOwn = (object, key, value) => {
		if (hasOwn(object, key)) {
			object[key] = value;
			return;
		}
		Object.defineProperty(object, key, {
			configurable: true,
			enumerable: true,
			value,
			writable: true
		});
	};
	/**
	* Checks whether an object has an own property.
	* @param {object} object The input object.
	* @param {string} key The key to check.
	* @returns {boolean} Whether the property belongs to the object itself.
	*/
	var hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
	/**
	* Sets a value using path segments, including wildcards.
	* @param {object} object The object to modify.
	* @param {string[]} keys The remaining path segments.
	* @param {*} value The value to assign.
	* @param {boolean} overwrite Whether existing values may be overwritten.
	* @returns {void} Nothing.
	*/
	var setDotSegments = (object, keys, value, overwrite) => {
		const [key, ...remainingKeys] = keys;
		if (key === "*") {
			for (const childKey of Object.keys(object)) {
				if (!remainingKeys.length) {
					if (overwrite) assignOwn(object, childKey, value);
					continue;
				}
				let child = object[childKey];
				if (!isObject(child)) {
					if (!overwrite) continue;
					child = {};
					assignOwn(object, childKey, child);
				}
				setDotSegments(child, remainingKeys, value, overwrite);
			}
			return;
		}
		if (remainingKeys.length) {
			let child = hasOwn(object, key) ? object[key] : void 0;
			if (!isObject(child)) {
				if (hasOwn(object, key) && !overwrite) return;
				child = {};
				assignOwn(object, key, child);
			}
			setDotSegments(child, remainingKeys, value, overwrite);
		} else if (overwrite || !hasOwn(object, key)) assignOwn(object, key, value);
	};
	/**
	* Merges values from one or more objects into an object (recursively).
	* @param {object} object The input object.
	* @param {...object} objects The objects to merge.
	* @returns {object} The extended object.
	*/
	var extend = (object, ...objects) => {
		for (const source of objects) {
			if (source == null) continue;
			for (const key of Object.keys(source)) {
				let value = source[key];
				const currentValue = hasOwn(object, key) ? object[key] : void 0;
				if (isArray(value)) {
					const target = isArray(currentValue) ? currentValue : [];
					target.length = Math.max(target.length, value.length);
					value = extend(target, value);
				} else if (isPlainObject(value)) value = extend(isPlainObject(currentValue) ? currentValue : {}, value);
				assignOwn(object, key, value);
			}
		}
		return object;
	};
	/**
	* Flattens an object using dot notation while preserving empty plain objects.
	* @param {object} object The input object.
	* @param {string} [prefix] The key prefix.
	* @returns {object} The flattened object.
	*/
	var flatten = (object, prefix = "") => Object.keys(object).reduce((acc, key) => {
		const prefixedKey = `${prefix}${key}`;
		if (isPlainObject(object[key]) && Object.keys(object[key]).length) {
			const flattened = flatten(object[key], `${prefixedKey}.`);
			for (const flattenedKey of Object.keys(flattened)) assignOwn(acc, flattenedKey, flattened[flattenedKey]);
		} else assignOwn(acc, prefixedKey, object[key]);
		return acc;
	}, {});
	/**
	* Removes a specified key from an object using dot notation.
	* @param {object} object The input object.
	* @param {string} key The key to remove from the object.
	* @returns {void} Nothing.
	*/
	var forgetDot = (object, key) => {
		const keys = key.split(".");
		while (keys.length) {
			key = keys.shift();
			if (!isObject(object) || !hasOwn(object, key)) break;
			if (keys.length) object = object[key];
			else delete object[key];
		}
	};
	/**
	* Retrieves an own value of a specified key from an object using dot notation.
	* @param {object} object The input object.
	* @param {string} key The key to retrieve from the object.
	* @param {*} [defaultValue] The default value if key does not exist.
	* @returns {*} The value retrieved from the object.
	*/
	var getDot = (object, key, defaultValue) => {
		const keys = key.split(".");
		while (keys.length) {
			key = keys.shift();
			if (!isObject(object) || !hasOwn(object, key)) return defaultValue;
			object = object[key];
		}
		return object;
	};
	/**
	* Checks whether a specified own key exists in an object using dot notation.
	* @param {object} object The input object.
	* @param {string} key The key to test for in the object.
	* @returns {boolean} Whether the key exists.
	*/
	var hasDot = (object, key) => {
		const keys = key.split(".");
		while (keys.length) {
			key = keys.shift();
			if (!isObject(object) || !hasOwn(object, key)) return false;
			object = object[key];
		}
		return true;
	};
	/**
	* Retrieves values of a specified key from an array of objects using dot notation.
	* @param {object[]} objects The input objects.
	* @param {string} key The key to retrieve from the objects.
	* @param {*} [defaultValue] The default value if key does not exist.
	* @returns {Array<*>} An array of values retrieved from the objects.
	*/
	var pluckDot = (objects, key, defaultValue) => objects.map((pointer) => getDot(pointer, key, defaultValue));
	/**
	* Sets a specified value of a key for an object using dot notation, including wildcard segments.
	* @param {object} object The input object.
	* @param {string} key The key to set in the object.
	* @param {*} value The value to set.
	* @param {{overwrite?: boolean}} [options] Options for setting the value.
	* @param {boolean} [options.overwrite=true] Whether to overwrite the value if the key already exists.
	* @returns {void} Nothing.
	*/
	var setDot = (object, key, value, { overwrite = true } = {}) => setDotSegments(object, key.split("."), value, overwrite);
	var escapeChars = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&apos;"
	};
	var unescapeChars = {
		amp: "&",
		lt: "<",
		gt: ">",
		quot: "\"",
		apos: "'"
	};
	/**
	* String methods
	*/
	/**
	* Splits a string into individual words.
	* @param {string} string The input string.
	* @returns {string[]} The split parts of the string.
	*/
	var _splitString = (string) => `${string}`.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z])([A-Z][a-z])/g, "$1 $2").split(/[^a-zA-Z0-9']/).reduce((acc, word) => {
		word = word.replace(/[^\w]/g, "").toLowerCase();
		if (word) acc.push(word);
		return acc;
	}, []);
	/**
	* Converts a string to camelCase.
	* @param {string} string The input string.
	* @returns {string} The camelCased string.
	*/
	var camelCase = (string) => _splitString(string).map((word, index) => index ? capitalize(word) : word).join("");
	/**
	* Converts the first character of a string to upper case and the remaining to lower case.
	* @param {string} string The input string.
	* @returns {string} The capitalized string.
	*/
	var capitalize = (string) => string.charAt(0).toUpperCase() + string.substring(1).toLowerCase();
	/**
	* Escapes HTML special characters in a string using HTML entities.
	* @param {string} string The input string.
	* @returns {string} The escaped string.
	*/
	var escape = (string) => string.replace(/[&<>"']/g, (match) => escapeChars[match]);
	/**
	* Escapes RegExp special characters in a string.
	* @param {string} string The input string.
	* @returns {string} The escaped string.
	*/
	var escapeRegExp = (string) => string.replace(/[-/\\^$*+?.()|[\]{}]/g, (match) => match === "-" ? "\\x2d" : `\\${match}`);
	/**
	* Converts a string to a humanized form.
	* @param {string} string The input string.
	* @returns {string} The humanized string.
	*/
	var humanize = (string) => capitalize(_splitString(string).join(" "));
	/**
	* Converts a string to kebab-case.
	* @param {string} string The input string.
	* @returns {string} The kebab-cased string.
	*/
	var kebabCase = (string) => _splitString(string).join("-");
	/**
	* Folds case and combining accents for text matching.
	* @param {string|number} value The input value.
	* @returns {string} The normalized search key.
	*/
	var normalizeText = (value) => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
	/**
	* Converts a string to PascalCase.
	* @param {string} string The input string.
	* @returns {string} The PascalCased string.
	*/
	var pascalCase = (string) => _splitString(string).map((word) => word.charAt(0).toUpperCase() + word.substring(1)).join("");
	/**
	* Creates a random string.
	* @param {number} [length=16] The number of characters in the output string.
	* @param {string} [chars=abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789] The non-empty Unicode characters to generate the string from.
	* @throws {TypeError} If chars is empty.
	* @returns {string} The random string.
	*/
	var randomString = (length = 16, chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789") => {
		const characters = Array.from(chars);
		if (!characters.length) throw new TypeError("chars must not be empty");
		return new Array(length).fill().map(() => characters[randomInt(characters.length)]).join("");
	};
	/**
	* Converts a string to snake_case.
	* @param {string} string The input string.
	* @returns {string} The snake_cased string.
	*/
	var snakeCase = (string) => _splitString(string).join("_");
	/**
	* Unescapes HTML entities in a string into their corresponding characters.
	* @param {string} string The input string.
	* @returns {string} The unescaped string.
	*/
	var unescape = (string) => string.replace(/&(amp|lt|gt|quot|apos);/g, (_, code) => unescapeChars[code]);

// node_modules/@fr0st/query/dist/fquery.esm.js
/**
	* Merges headers case-insensitively, preserving the last value and spelling.
	* @param {...(Record<string, string>|null|undefined)} sources The header collections, in precedence order.
	* @returns {Record<string, string>} The merged headers.
	*/
	function mergeHeaders(...sources) {
		const headers = /* @__PURE__ */ new Map();
		for (const source of sources) for (const [key, value] of Object.entries(source || {})) headers.set(key.toLowerCase(), [key, value]);
		return Object.fromEntries(headers.values());
	}
	/** @import { AjaxOptions } from './ajax/ajax-request.js'; */
	/** @import { AnimationOptions } from './animation/animation.js'; */
	var ajaxDefaults = {
		afterSend: null,
		beforeSend: null,
		cache: true,
		contentType: "application/x-www-form-urlencoded",
		data: null,
		headers: {},
		isLocal: null,
		method: "GET",
		onProgress: null,
		onUploadProgress: null,
		processData: true,
		rejectOnCancel: true,
		responseType: null,
		url: null,
		xhr: () => {
			const { XMLHttpRequest } = getWindow();
			return new XMLHttpRequest();
		}
	};
	var animationDefaults = {
		duration: 1e3,
		type: "ease-in-out",
		infinite: false,
		debug: false
	};
	var config = {
		ajaxDefaults,
		animationDefaults,
		context: null,
		useTimeout: false,
		window: null
	};
	/**
	* Gets the AJAX defaults.
	* @returns {AjaxOptions} The AJAX defaults.
	*/
	function getAjaxDefaults() {
		return ajaxDefaults;
	}
	/**
	* Gets the animation defaults.
	* @returns {AnimationOptions} The animation defaults.
	*/
	function getAnimationDefaults() {
		return animationDefaults;
	}
	/**
	* Gets the document context.
	* @returns {Document} The document context.
	*/
	function getContext() {
		return config.context;
	}
	/**
	* Gets the window.
	* @returns {Window} The window.
	*/
	function getWindow() {
		return config.window;
	}
	/**
	* Sets the AJAX defaults.
	* @param {Partial<AjaxOptions>} options The AJAX default options.
	*/
	function setAjaxDefaults(options) {
		const headers = mergeHeaders(ajaxDefaults.headers, options?.headers);
		extend(ajaxDefaults, options);
		ajaxDefaults.headers = headers;
	}
	/**
	* Sets the animation defaults.
	* @param {Partial<AnimationOptions>} options The animation default options.
	*/
	function setAnimationDefaults(options) {
		extend(animationDefaults, options);
	}
	/**
	* Sets the document context.
	* @param {Document} context The document context.
	* @throws {Error} When context is not a Document.
	*/
	function setContext(context) {
		if (!isDocument(context)) throw new Error("fQuery requires a valid Document.");
		config.context = context;
	}
	/**
	* Sets the window.
	* @param {Window} window The window.
	* @throws {Error} When window is not a Window.
	*/
	function setWindow(window) {
		if (!isWindow(window)) throw new Error("fQuery requires a valid Window.");
		config.window = window;
	}
	/**
	* Sets whether animations should use setTimeout.
	* @param {boolean} [enable=true] Whether animations should use setTimeout.
	*/
	function useTimeout(enable = true) {
		config.useTimeout = enable;
	}
	/** @typedef {{name: string, value: *}} FormEntry */
	/** @typedef {FormEntry[]|Record<string, *>} FormInput */
	/** @typedef {[string, *]} ParamEntry */
	/**
	* Appends a query string to a URL.
	* @param {string} url The input URL.
	* @param {string} key The query string key.
	* @param {string|number} value The query string value.
	* @param {string} [baseUri] The base URI. Defaults to the configured window's document base URI.
	* @returns {string} The new URL.
	*/
	function appendQueryString(url, key, value, baseUri) {
		const urlData = createUrl(url, baseUri);
		urlData.searchParams.append(key, value);
		return urlData.toString();
	}
	/**
	* Creates URLSearchParams from input data.
	* @param {*} data The input data.
	* @returns {URLSearchParams} The URLSearchParams.
	*/
	function createSearchParams(data) {
		const { URLSearchParams } = getWindow();
		return new URLSearchParams(data);
	}
	/**
	* Creates a URL from a URL string.
	* @param {string} url The URL.
	* @param {string} [baseUri] The base URI. Defaults to the configured window's document base URI.
	* @returns {URL} The URL.
	*/
	function createUrl(url, baseUri = getDomProperty(getWindow().document, "baseURI")) {
		const { URL } = getWindow();
		return new URL(url, baseUri);
	}
	/**
	* Returns a FormData object from form entries or a data object.
	* @param {FormInput} data The input data.
	* @returns {FormData} The parsed FormData object.
	*/
	function parseFormData(data) {
		const { FormData } = getWindow();
		const values = parseValues(data);
		const formData = new FormData();
		for (const [key, value] of values) formData.append(key, value);
		return formData;
	}
	/**
	* Returns a URI-encoded attribute string from form entries or a data object.
	* @param {FormInput} data The input data.
	* @returns {string} The URI-encoded attribute string.
	*/
	function parseParams(data) {
		return parseValues(data).map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`).join("&");
	}
	/**
	* Returns flattened parameter entries for a key and value.
	* @param {string} key The input key.
	* @param {*} [value] The input value.
	* @returns {ParamEntry[]} The parsed parameter entries.
	*/
	function parseValue(key, value) {
		if (value === null || isUndefined(value)) return [];
		if (isArray(value)) {
			if (key.substring(key.length - 2) !== "[]") key += "[]";
			return value.flatMap((val) => parseValue(key, val));
		}
		if (isPlainObject(value)) return Object.entries(value).flatMap(([subKey, val]) => parseValue(`${key}[${subKey}]`, val));
		return [[key, value]];
	}
	/**
	* Returns flattened parameter entries from form entries or a data object.
	* @param {FormInput} data The input data.
	* @returns {ParamEntry[]} The parsed parameter entries.
	*/
	function parseValues(data) {
		if (isArray(data)) return data.flatMap((value) => parseValue(value.name, value.value));
		if (isObject(data)) return Object.entries(data).flatMap(([key, value]) => parseValue(key, value));
		return data;
	}
	/**
	* @typedef {boolean|string|Array<*>|Record<string, *>|FormData|null} AjaxData
	*/
	/**
	* @callback AjaxHook
	* @param {XMLHttpRequest} xhr The request object.
	* @returns {void} Nothing.
	*/
	/**
	* @callback AjaxProgressCallback
	* @param {number} progress The completion ratio from 0 to 1.
	* @param {XMLHttpRequest} xhr The request object.
	* @param {ProgressEvent} event The progress event.
	* @returns {void} Nothing.
	*/
	/**
	* @typedef {object} AjaxOptions
	* @property {string} [url] The request URL. Defaults to the current location.
	* @property {string} [method='GET'] The HTTP method.
	* @property {AjaxData} [data=null] The request data.
	* @property {string|false} [contentType='application/x-www-form-urlencoded'] The request content type, or false to omit it.
	* @property {XMLHttpRequestResponseType|null} [responseType=null] The response type.
	* @property {string} [mimeType] The MIME type override.
	* @property {string} [username] The authentication username.
	* @property {string} [password] The authentication password.
	* @property {number} [timeout=0] The timeout in milliseconds.
	* @property {boolean|null} [isLocal=null] Whether to treat the request as local. Null enables automatic detection.
	* @property {boolean} [cache=true] Whether to cache the request.
	* @property {boolean} [processData=true] Whether to encode the request data.
	* @property {boolean} [rejectOnCancel=true] Whether cancellation rejects the request promise.
	* @property {Record<string, string>} [headers={}] Additional request headers.
	* @property {AjaxHook|null} [afterSend=null] The callback invoked after sending.
	* @property {AjaxHook|null} [beforeSend=null] The callback invoked before sending.
	* @property {AjaxProgressCallback|null} [onProgress=null] The download progress callback.
	* @property {AjaxProgressCallback|null} [onUploadProgress=null] The upload progress callback.
	* @property {() => XMLHttpRequest} [xhr] The request factory.
	*/
	/**
	* @typedef {object} AjaxResult
	* @property {*} response The response value.
	* @property {XMLHttpRequest} xhr The request object.
	* @property {ProgressEvent} event The load event.
	*/
	/**
	* @typedef {object} AjaxError
	* @property {number} status The HTTP status.
	* @property {XMLHttpRequest} xhr The request object.
	* @property {ProgressEvent} [event] The failure event.
	* @property {string} [reason] The cancellation reason.
	*/
	/**
	* Represents a cancellable XMLHttpRequest with Promise-compatible methods.
	*/
	var AjaxRequest = class {
		#isCancelled;
		#isRejected;
		#isResolved;
		#options;
		#promise;
		#reject;
		#resolve;
		/**
		* Creates an AJAX request.
		* @param {AjaxOptions} [options] The request options.
		*/
		constructor(options) {
			const { location } = getWindow();
			const defaults = getAjaxDefaults();
			this.#options = extend({}, defaults, options);
			this.#options.method = this.#options.method.toUpperCase();
			const isFormData = Object.prototype.toString.call(this.#options.data) === "[object FormData]";
			if (!this.#options.url) this.#options.url = location.href;
			if (!this.#options.cache) this.#options.url = appendQueryString(this.#options.url, "_", Date.now());
			if (this.#options.isLocal === null) this.#options.isLocal = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(location.protocol);
			const headers = {};
			if (!isFormData && this.#options.contentType) headers["Content-Type"] = this.#options.contentType;
			if (!this.#options.isLocal) headers["X-Requested-With"] = "XMLHttpRequest";
			this.#options.headers = mergeHeaders(headers, defaults.headers, options?.headers);
			this.#promise = new Promise((resolve, reject) => {
				this.#resolve = (value) => {
					this.#isResolved = true;
					resolve(value);
				};
				this.#reject = (error) => {
					this.#isRejected = true;
					reject(error);
				};
			});
			this.xhr = this.#options.xhr();
			if (this.#options.data !== null && this.#options.data !== void 0) {
				if (!isFormData && this.#options.processData && isObject(this.#options.data)) {
					const contentType = (Object.entries(this.#options.headers).find(([key]) => key.toLowerCase() === "content-type")?.[1] || "").split(";")[0].trim().toLowerCase();
					if (["GET", "HEAD"].includes(this.#options.method) || contentType === "application/x-www-form-urlencoded") this.#options.data = parseParams(this.#options.data);
					else if (contentType === "application/json") this.#options.data = JSON.stringify(this.#options.data);
					else this.#options.data = parseFormData(this.#options.data);
				}
				if (["GET", "HEAD"].includes(this.#options.method)) {
					const dataParams = createSearchParams(this.#options.data);
					const urlData = createUrl(this.#options.url);
					for (const [key, value] of dataParams.entries()) urlData.searchParams.append(key, value);
					urlData.search = urlData.searchParams.toString();
					this.#options.url = urlData.toString();
					this.#options.data = null;
				}
			}
			this.xhr.open(this.#options.method, this.#options.url, true, this.#options.username, this.#options.password);
			for (const [key, value] of Object.entries(this.#options.headers)) this.xhr.setRequestHeader(key, value);
			if (this.#options.responseType) this.xhr.responseType = this.#options.responseType;
			if (this.#options.mimeType) this.xhr.overrideMimeType(this.#options.mimeType);
			if (this.#options.timeout) this.xhr.timeout = this.#options.timeout;
			const rejectRequest = (event) => this.#reject({
				status: this.xhr.status,
				xhr: this.xhr,
				event
			});
			this.xhr.onload = (event) => {
				if (this.xhr.status >= 400) rejectRequest(event);
				else this.#resolve({
					response: this.xhr.response,
					xhr: this.xhr,
					event
				});
			};
			this.xhr.onabort = () => this.cancel();
			this.xhr.onerror = rejectRequest;
			this.xhr.ontimeout = rejectRequest;
			if (this.#options.onProgress) this.xhr.onprogress = (event) => this.#options.onProgress(event.loaded / event.total, this.xhr, event);
			if (this.#options.onUploadProgress) this.xhr.upload.onprogress = (event) => this.#options.onUploadProgress(event.loaded / event.total, this.xhr, event);
			if (this.#options.beforeSend) this.#options.beforeSend(this.xhr);
			this.xhr.send(this.#options.data);
			if (this.#options.afterSend) this.#options.afterSend(this.xhr);
		}
		/**
		* Cancels a pending request.
		* @param {string} [reason='Request was cancelled'] The cancellation reason.
		*/
		cancel(reason = "Request was cancelled") {
			if (this.#isResolved || this.#isRejected || this.#isCancelled) return;
			this.#isCancelled = true;
			this.xhr.abort();
			if (this.#options.rejectOnCancel) this.#reject({
				status: this.xhr.status,
				xhr: this.xhr,
				reason
			});
		}
		/**
		* Executes a callback if the request is rejected.
		* @param {((reason: AjaxError) => *)} [onRejected] The callback to execute if the request is rejected.
		* @returns {Promise<*>} The resulting promise.
		*/
		catch(onRejected) {
			return this.#promise.catch(onRejected);
		}
		/**
		* Executes a callback once the request is settled (resolved or rejected).
		* @param {(() => void)} [onFinally] The callback to execute once the request is settled.
		* @returns {Promise<AjaxResult>} The resulting promise.
		*/
		finally(onFinally) {
			return this.#promise.finally(onFinally);
		}
		/**
		* Executes a callback once the request is resolved (or optionally rejected).
		* @param {((value: AjaxResult) => *)} onFulfilled The callback to execute if the request is resolved.
		* @param {((reason: AjaxError) => *)} [onRejected] The callback to execute if the request is rejected.
		* @returns {Promise<*>} The resulting promise.
		*/
		then(onFulfilled, onRejected) {
			return this.#promise.then(onFulfilled, onRejected);
		}
	};
	Object.setPrototypeOf(AjaxRequest.prototype, Promise.prototype);
	/** @import { AjaxData } from './ajax-request.js'; */
	/** @import { AjaxOptions } from './ajax-request.js'; */
	/**
	* Performs an XHR DELETE request.
	* @param {string|null} [url] The request URL.
	* @param {AjaxOptions} [options] The request options. The method defaults to `DELETE`.
	* @returns {AjaxRequest} A new AjaxRequest that resolves when the request is completed, or rejects on failure.
	*/
	function _delete(url, options) {
		return new AjaxRequest({
			url,
			method: "DELETE",
			...options
		});
	}
	/**
	* Creates an AJAX request.
	* @param {AjaxOptions} [options] The request options.
	* @returns {AjaxRequest} A new AjaxRequest that resolves when the request is completed, or rejects on failure.
	*/
	function ajax(options) {
		return new AjaxRequest(options);
	}
	/**
	* Performs an XHR GET request.
	* @param {string|null} [url] The request URL.
	* @param {AjaxData} [data] The request data.
	* @param {AjaxOptions} [options] The request options.
	* @returns {AjaxRequest} A new AjaxRequest that resolves when the request is completed, or rejects on failure.
	*/
	function get(url, data, options) {
		return new AjaxRequest({
			url,
			data,
			method: "GET",
			...options
		});
	}
	/**
	* Performs an XHR PATCH request.
	* @param {string|null} [url] The request URL.
	* @param {AjaxData} [data] The request data.
	* @param {AjaxOptions} [options] The request options. The method defaults to `PATCH`.
	* @returns {AjaxRequest} A new AjaxRequest that resolves when the request is completed, or rejects on failure.
	*/
	function patch(url, data, options) {
		return new AjaxRequest({
			url,
			data,
			method: "PATCH",
			...options
		});
	}
	/**
	* Performs an XHR POST request.
	* @param {string|null} [url] The request URL.
	* @param {AjaxData} [data] The request data.
	* @param {AjaxOptions} [options] The request options. The method defaults to `POST`.
	* @returns {AjaxRequest} A new AjaxRequest that resolves when the request is completed, or rejects on failure.
	*/
	function post(url, data, options) {
		return new AjaxRequest({
			url,
			data,
			method: "POST",
			...options
		});
	}
	/**
	* Performs an XHR PUT request.
	* @param {string|null} [url] The request URL.
	* @param {AjaxData} [data] The request data.
	* @param {AjaxOptions} [options] The request options. The method defaults to `PUT`.
	* @returns {AjaxRequest} A new AjaxRequest that resolves when the request is completed, or rejects on failure.
	*/
	function put(url, data, options) {
		return new AjaxRequest({
			url,
			data,
			method: "PUT",
			...options
		});
	}
	/**
	* Represents an ordered, chainable collection of DOM nodes.
	*/
	var QuerySet = class QuerySet {
		#nodes;
		/**
		* Creates a QuerySet.
		* @param {Array<Node|Window>} [nodes=[]] The input nodes.
		*/
		constructor(nodes = []) {
			this.#nodes = nodes;
		}
		/**
		* Gets the number of nodes.
		* @returns {number} The number of nodes.
		*/
		get length() {
			return this.#nodes.length;
		}
		/**
		* Executes a function for each node in the set.
		* @param {((node: Node|Window, index: number) => void)} callback The callback to execute.
		* @returns {this} The current QuerySet.
		*/
		each(callback) {
			this.#nodes.forEach((v, i) => callback(v, i));
			return this;
		}
		/**
		* Retrieves the DOM node(s) contained in the QuerySet.
		* @param {number} [index=null] The index of the node.
		* @returns {Array<Node|Window>|Node|Window|undefined} The nodes, or the node at the specified index.
		*/
		get(index = null) {
			if (index === null) return this.#nodes;
			return index < 0 ? this.#nodes[index + this.#nodes.length] : this.#nodes[index];
		}
		/**
		* Executes a function for each node in the set.
		* @param {((node: Node|Window, index: number) => (Node|Window))} callback The callback to execute.
		* @returns {QuerySet} A new QuerySet object.
		*/
		map(callback) {
			const nodes = this.#nodes.map(callback);
			return new QuerySet(nodes);
		}
		/**
		* Reduces the set of matched nodes to a subset specified by a range of indices.
		* @param {number} [begin] The index to slice from.
		* @param {number} [end]  The index to slice to.
		* @returns {QuerySet} A new QuerySet object.
		*/
		slice(begin, end) {
			const nodes = this.#nodes.slice(begin, end);
			return new QuerySet(nodes);
		}
		/**
		* Returns an iterable from the nodes.
		* @returns {IterableIterator<Node|Window>} The node iterator.
		*/
		[Symbol.iterator]() {
			return this.#nodes.values();
		}
	};
	/**
	* @typedef {string|Element|Array<string|Element>|NodeList|HTMLCollection|QuerySet} ElementInput
	*/
	/**
	* @typedef {string|Node|Array<string|Node>|NodeList|HTMLCollection|QuerySet} NodeInput
	*/
	/**
	* @typedef {string|Node|Window|Array<string|Node|Window>|NodeList|HTMLCollection|QuerySet} QueryInput
	*/
	/**
	* @callback NodeFilterCallback
	* @param {Node|Window} node The node to test.
	* @returns {boolean} Whether the node matches.
	*/
	/**
	* Creates a custom event.
	* @param {string} type The event type.
	* @param {CustomEventInit} [options] The event options.
	* @returns {CustomEvent} The custom event.
	*/
	function createEvent(type, options) {
		const { CustomEvent } = getWindow();
		return new CustomEvent(type, options);
	}
	/**
	* Creates a wrapped version of a function that executes once per tick.
	* @template {(...args: any[]) => any} T
	* @param {T} callback The callback to debounce.
	* @returns {(...args: Parameters<T>) => void} The wrapped function.
	*/
	function debounce(callback) {
		let running;
		return (...args) => {
			if (running) return;
			running = true;
			Promise.resolve().then(() => {
				try {
					callback(...args);
				} finally {
					running = false;
				}
			});
		};
	}
	/**
	* Escapes a string for use as a CSS identifier.
	* @param {string} value The value to escape.
	* @returns {string} The escaped value.
	*/
	function escapeCss(value) {
		return getWindow().CSS.escape(value);
	}
	/**
	* Returns a RegExp for testing a namespaced event.
	* @param {string} event The namespaced event.
	* @returns {RegExp} The namespaced event RegExp.
	*/
	function eventNamespacedRegExp(event) {
		return new RegExp(`^${escapeRegExp(event)}(?:\\.|$)`, "i");
	}
	/**
	* Returns the first leaf element in a wrapper, or the wrapper if it has no element children.
	* @param {Element|DocumentFragment} node The wrapper node.
	* @returns {Element|DocumentFragment} The destination for wrapped nodes.
	*/
	function getWrapTarget(node) {
		let child;
		while (child = getDomProperty(node, "firstElementChild")) node = child;
		return node;
	}
	/**
	* Normalizes a CSS property name.
	* @param {string} style The CSS property name.
	* @returns {string} The normalized CSS property name.
	*/
	function normalizeCssProperty(style) {
		return style.startsWith("--") ? style : kebabCase(style);
	}
	/**
	* Normalizes a CSS property value.
	* @param {string} style The CSS property name.
	* @param {string|number} value The CSS property value.
	* @returns {string|number} The normalized CSS property value.
	*/
	function normalizeCssValue(style, value) {
		if (style.startsWith("--") || !value || !isNumeric(value)) return value;
		const { CSS } = getWindow();
		return !CSS.supports(style, value) ? `${value}px` : value;
	}
	/**
	* Returns a one-dimensional array of classes from nested arrays or space-separated strings.
	* @param {Array<string|string[]>} classList The classes to parse.
	* @returns {string[]} The parsed classes.
	*/
	function parseClasses(classList) {
		return classList.flat().flatMap((val) => val.split(" ")).filter((val) => Boolean(val));
	}
	/**
	* Normalizes a key and value, or an existing data object, into a data object.
	* @param {string|Record<string, *>} key The data key, or an object containing data.
	* @param {*} [value] The data value.
	* @param {{json?: boolean}} [options] The options for parsing data.
	* @returns {Record<string, *>} The data object.
	*/
	function parseData(key, value, { json = false } = {}) {
		const result = isString(key) ? { [key]: value } : key;
		if (!json) return result;
		return Object.fromEntries(Object.entries(result).map(([key, value]) => [key, isObject(value) || isArray(value) ? JSON.stringify(value) : value]));
	}
	/**
	* Parses a dataset string into a JavaScript value.
	* @param {string} value The input value.
	* @returns {boolean|number|Record<string, *>|Array<*>|string|null|undefined} The parsed value.
	*/
	function parseDataset(value) {
		if (isUndefined(value)) return value;
		const lower = value.toLowerCase().trim();
		if (["true", "on"].includes(lower)) return true;
		if (["false", "off"].includes(lower)) return false;
		if (lower === "null") return null;
		if (isNumeric(lower)) return Number(lower);
		if (["{", "["].includes(lower.charAt(0))) try {
			return JSON.parse(value);
		} catch {}
		return value;
	}
	/**
	* Returns the base event name from a namespaced event.
	* @param {string} event The namespaced event.
	* @returns {string} The real event.
	*/
	function parseEvent(event) {
		return event.split(".").shift();
	}
	/**
	* Returns an array of events from a space-separated string.
	* @param {string} events The events.
	* @returns {string[]} The parsed events.
	*/
	function parseEvents(events) {
		return events.split(" ");
	}
	/**
	* Resolves a single node.
	* @param {QueryInput} nodes The input node(s), or a query selector or HTML string.
	* @param {((value: string) => (Node|Window|null|undefined))} stringCallback The callback used to resolve strings.
	* @param {NodeFilterCallback} nodeFilter The callback used to filter nodes.
	* @returns {Node|Window|null|undefined} The resolved node, or `undefined` if none matches.
	*/
	function resolveNode(nodes, stringCallback, nodeFilter) {
		if (isString(nodes)) return stringCallback(nodes);
		if (nodeFilter(nodes)) return nodes;
		if (nodes instanceof QuerySet) {
			const node = nodes.get(0);
			return nodeFilter(node) ? node : void 0;
		}
		if (nodes && typeof nodes.item === "function") {
			const node = nodes.item(0);
			return nodeFilter(node) ? node : void 0;
		}
	}
	/**
	* Resolves multiple nodes.
	* @param {QueryInput} nodes The input node(s), or a query selector or HTML string.
	* @param {((value: string) => Array<Node|Window>)} stringCallback The callback used to resolve strings.
	* @param {NodeFilterCallback} nodeFilter The callback used to filter nodes.
	* @returns {Array<Node|Window>} The resolved nodes.
	*/
	function resolveNodes(nodes, stringCallback, nodeFilter) {
		if (isString(nodes)) return stringCallback(nodes);
		if (nodeFilter(nodes)) return [nodes];
		if (nodes instanceof QuerySet) return nodes.get().filter(nodeFilter);
		if (nodes && typeof nodes.item === "function") return merge([], nodes).filter(nodeFilter);
		return [];
	}
	/**
	* Creates a Document object from a string.
	* @param {string} input The input string.
	* @param {{contentType?: DOMParserSupportedType}} [options] The parsing options.
	* @returns {Document} A new Document object.
	*/
	function parseDocument(input, { contentType = "text/html" } = {}) {
		const { DOMParser } = getWindow();
		return new DOMParser().parseFromString(input, contentType);
	}
	/**
	* Creates an array containing elements parsed from an HTML string.
	* @param {string} html The HTML input string.
	* @returns {Element[]} The parsed elements.
	*/
	function parseHtml(html) {
		const childNodes = callDomMethod(getContext(), "createRange").createContextualFragment(html).children;
		return merge([], childNodes);
	}
	/** @import QuerySet from '../query/query-set.js'; */
	/**
	* @typedef {Element|Document|DocumentFragment|ShadowRoot} QueryContext
	*/
	/**
	* @typedef {string|QueryContext|Array<string|QueryContext>|NodeList|HTMLCollection|QuerySet} QueryContextInput
	* A query context, collection of query contexts, QuerySet, or selector string.
	*/
	/**
	* Resolves one or more find contexts without using the higher-level node parser.
	* @param {QueryContextInput} context The input context.
	* @returns {QueryContext[]} The resolved contexts.
	*/
	function resolveContexts(context) {
		const nodeFilter = (node) => isDocument(node) || isElement(node) || isFragment(node) || isShadow(node);
		if (!isArray(context)) return resolveNodes(context, find$1, nodeFilter);
		const results = context.flatMap((node) => resolveNodes(node, find$1, nodeFilter));
		return context.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns all nodes matching a selector.
	* @param {string} selector The query selector.
	* @param {QueryContextInput} [context=getContext()] The query context.
	* @returns {Element[]} The matching nodes.
	*/
	function find$1(selector, context = getContext()) {
		if (!selector) return [];
		const match = selector.match(/^([#.]?)([\w-]+)$/);
		if (match) {
			if (match[1] === "#") return findById$1(match[2], context);
			if (match[1] === ".") return findByClass$1(match[2], context);
			return findByTag$1(match[2], context);
		}
		if (isDocument(context) || isElement(context) || isFragment(context) || isShadow(context)) return merge([], callDomMethod(context, "querySelectorAll", selector));
		const nodes = resolveContexts(context);
		const results = [];
		for (const node of nodes) {
			const newNodes = callDomMethod(node, "querySelectorAll", selector);
			results.push(...newNodes);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns all nodes with a specific class.
	* @param {string} className The class name.
	* @param {QueryContextInput} [context=getContext()] The query context.
	* @returns {Element[]} The matching nodes.
	*/
	function findByClass$1(className, context = getContext()) {
		if (isDocument(context) || isElement(context)) return merge([], callDomMethod(context, "getElementsByClassName", className));
		const selector = `.${escapeCss(className)}`;
		if (isFragment(context) || isShadow(context)) return merge([], callDomMethod(context, "querySelectorAll", selector));
		const nodes = resolveContexts(context);
		const results = [];
		for (const node of nodes) {
			const newNodes = isFragment(node) || isShadow(node) ? callDomMethod(node, "querySelectorAll", selector) : callDomMethod(node, "getElementsByClassName", className);
			results.push(...newNodes);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns all nodes with a specific ID.
	* @param {string} id The id.
	* @param {QueryContextInput} [context=getContext()] The query context.
	* @returns {Element[]} The matching nodes.
	*/
	function findById$1(id, context = getContext()) {
		const selector = `#${escapeCss(id)}`;
		if (isDocument(context) || isElement(context) || isFragment(context) || isShadow(context)) return merge([], callDomMethod(context, "querySelectorAll", selector));
		const nodes = resolveContexts(context);
		const results = [];
		for (const node of nodes) {
			const newNodes = callDomMethod(node, "querySelectorAll", selector);
			results.push(...newNodes);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns all nodes with a specific tag.
	* @param {string} tagName The tag name.
	* @param {QueryContextInput} [context=getContext()] The query context.
	* @returns {Element[]} The matching nodes.
	*/
	function findByTag$1(tagName, context = getContext()) {
		if (isDocument(context) || isElement(context)) return merge([], callDomMethod(context, "getElementsByTagName", tagName));
		if (isFragment(context) || isShadow(context)) return merge([], callDomMethod(context, "querySelectorAll", tagName));
		const nodes = resolveContexts(context);
		const results = [];
		for (const node of nodes) {
			const newNodes = isFragment(node) || isShadow(node) ? callDomMethod(node, "querySelectorAll", tagName) : callDomMethod(node, "getElementsByTagName", tagName);
			results.push(...newNodes);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns a single node matching a selector.
	* @param {string} selector The query selector.
	* @param {QueryContextInput} [context=getContext()] The query context.
	* @returns {Element|null|undefined} The matching element, or `undefined` if none matches.
	*/
	function findOne$1(selector, context = getContext()) {
		if (!selector) return null;
		const match = selector.match(/^([#.]?)([\w-]+)$/);
		if (match) {
			if (match[1] === "#") return findOneById$1(match[2], context);
			if (match[1] === ".") return findOneByClass$1(match[2], context);
			return findOneByTag$1(match[2], context);
		}
		if (isDocument(context) || isElement(context) || isFragment(context) || isShadow(context)) return callDomMethod(context, "querySelector", selector);
		const nodes = resolveContexts(context);
		if (!nodes.length) return;
		for (const node of nodes) {
			const result = callDomMethod(node, "querySelector", selector);
			if (result) return result;
		}
		return null;
	}
	/**
	* Returns a single node with a specific class.
	* @param {string} className The class name.
	* @param {QueryContextInput} [context=getContext()] The query context.
	* @returns {Element|null|undefined} The matching element, or `undefined` if none matches.
	*/
	function findOneByClass$1(className, context = getContext()) {
		if (isDocument(context) || isElement(context)) return callDomMethod(context, "getElementsByClassName", className).item(0);
		const selector = `.${escapeCss(className)}`;
		if (isFragment(context) || isShadow(context)) return callDomMethod(context, "querySelector", selector);
		const nodes = resolveContexts(context);
		if (!nodes.length) return;
		for (const node of nodes) {
			const result = isFragment(node) || isShadow(node) ? callDomMethod(node, "querySelector", selector) : callDomMethod(node, "getElementsByClassName", className).item(0);
			if (result) return result;
		}
		return null;
	}
	/**
	* Returns a single node with a specific ID.
	* @param {string} id The id.
	* @param {QueryContextInput} [context=getContext()] The query context.
	* @returns {Element|null|undefined} The matching element, or `undefined` if none matches.
	*/
	function findOneById$1(id, context = getContext()) {
		if (isDocument(context)) return callDomMethod(context, "getElementById", id);
		const selector = `#${escapeCss(id)}`;
		if (isElement(context) || isFragment(context) || isShadow(context)) return callDomMethod(context, "querySelector", selector);
		const nodes = resolveContexts(context);
		if (!nodes.length) return;
		for (const node of nodes) {
			const result = isDocument(node) ? callDomMethod(node, "getElementById", id) : callDomMethod(node, "querySelector", selector);
			if (result) return result;
		}
		return null;
	}
	/**
	* Returns a single node with a specific tag.
	* @param {string} tagName The tag name.
	* @param {QueryContextInput} [context=getContext()] The query context.
	* @returns {Element|null|undefined} The matching element, or `undefined` if none matches.
	*/
	function findOneByTag$1(tagName, context = getContext()) {
		if (isDocument(context) || isElement(context)) return callDomMethod(context, "getElementsByTagName", tagName).item(0);
		if (isFragment(context) || isShadow(context)) return callDomMethod(context, "querySelector", tagName);
		const nodes = resolveContexts(context);
		if (!nodes.length) return;
		for (const node of nodes) {
			const result = isFragment(node) || isShadow(node) ? callDomMethod(node, "querySelector", tagName) : callDomMethod(node, "getElementsByTagName", tagName).item(0);
			if (result) return result;
		}
		return null;
	}
	/** @import { NodeFilterCallback } from './helpers.js'; */
	/** @import { NodeInput } from './helpers.js'; */
	/** @import { QueryContextInput } from './traversal/find.js'; */
	/** @import { QueryInput } from './helpers.js'; */
	/**
	* @typedef {NodeInput|NodeFilterCallback} NodeFilterInput
	*/
	/**
	* @typedef {object} NodeParseOptions
	* @property {boolean} [node=false] Whether to allow text and comment nodes.
	* @property {boolean} [fragment=false] Whether to allow DocumentFragment.
	* @property {boolean} [shadow=false] Whether to allow ShadowRoot.
	* @property {boolean} [document=false] Whether to allow Document.
	* @property {boolean} [window=false] Whether to allow Window.
	* @property {boolean} [html=false] Whether to allow HTML strings.
	* @property {QueryContextInput} [context] The query context.
	*/
	/**
	* Returns a node filter callback.
	* @param {NodeFilterInput} filter The filter node(s), a query selector string or custom filter function.
	* @param {boolean} [defaultValue=true] The default return value.
	* @returns {NodeFilterCallback} The node filter callback.
	*/
	function parseFilter(filter, defaultValue = true) {
		if (!filter) return () => defaultValue;
		if (isFunction(filter)) return filter;
		if (isString(filter)) return (node) => isElement(node) && callDomMethod(node, "matches", filter);
		if (isNode(filter) || isFragment(filter) || isShadow(filter)) return (node) => node === filter;
		filter = parseNodes(filter, {
			node: true,
			fragment: true,
			shadow: true
		});
		if (filter.length) return (node) => filter.includes(node);
		return () => !defaultValue;
	}
	/**
	* Returns a node-containment filter callback.
	* @param {NodeFilterInput} filter The filter node(s), a query selector string or custom filter function.
	* @param {boolean} [defaultValue=true] The default return value.
	* @returns {NodeFilterCallback} The node contains filter callback.
	*/
	function parseFilterContains(filter, defaultValue = true) {
		if (!filter) return (node) => defaultValue && Boolean(getDomProperty(node, "firstElementChild"));
		if (isFunction(filter)) return (node) => merge([], callDomMethod(node, "querySelectorAll", "*")).some(filter);
		if (isString(filter)) return (node) => Boolean(findOne$1(filter, node));
		if (isNode(filter) || isFragment(filter) || isShadow(filter)) return (node) => node !== filter && callDomMethod(node, "contains", filter);
		filter = parseNodes(filter, {
			node: true,
			fragment: true,
			shadow: true
		});
		if (filter.length) return (node) => filter.some((other) => node !== other && callDomMethod(node, "contains", other));
		return () => !defaultValue;
	}
	/**
	* Returns the first node matching a filter.
	* @param {QueryInput} nodes The input node(s), or a query selector or HTML string.
	* @param {NodeParseOptions} [options] The parsing options.
	* @returns {Node|Window|null|undefined} The matching node, or `undefined` if none matches.
	*/
	function parseNode(nodes, options = {}) {
		const filter = parseNodesFilter(options);
		const context = options.context || getContext();
		const stringCallback = (node) => options.html && node.trim().charAt(0) === "<" ? parseHtml(node).shift() : findOne$1(node, context);
		if (!isArray(nodes)) return resolveNode(nodes, stringCallback, filter);
		for (const node of nodes) {
			const result = resolveNode(node, stringCallback, filter);
			if (result) return result;
		}
	}
	/**
	* Returns a filtered array of nodes.
	* @param {QueryInput} nodes The input node(s), or a query selector or HTML string.
	* @param {NodeParseOptions} [options] The parsing options.
	* @returns {Array<Node|Window>} The filtered array of nodes.
	*/
	function parseNodes(nodes, options = {}) {
		const filter = parseNodesFilter(options);
		const context = options.context || getContext();
		const stringCallback = (node) => options.html && node.trim().charAt(0) === "<" ? parseHtml(node) : find$1(node, context);
		if (!isArray(nodes)) return resolveNodes(nodes, stringCallback, filter);
		const results = nodes.flatMap((node) => resolveNodes(node, stringCallback, filter));
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns a function for filtering nodes.
	* @param {NodeParseOptions} [options] The parsing options.
	* @returns {NodeFilterCallback} The node filter function.
	*/
	function parseNodesFilter({ node = false, document = false, window = false, fragment = false, shadow = false } = {}) {
		return (value) => (node ? isNode(value) : isElement(value)) || document && isDocument(value) || window && isWindow(value) || fragment && isFragment(value) || shadow && isShadow(value);
	}
	var allowedTags = {
		"*": [
			"class",
			"dir",
			"id",
			"lang",
			"role",
			/^aria-[\w-]*$/i
		],
		"a": [
			"target",
			"href",
			"title",
			"rel"
		],
		"area": [],
		"b": [],
		"br": [],
		"col": [],
		"code": [],
		"div": [],
		"dd": [],
		"dl": [],
		"dt": [],
		"em": [],
		"hr": [],
		"h1": [],
		"h2": [],
		"h3": [],
		"h4": [],
		"h5": [],
		"h6": [],
		"i": [],
		"img": [
			"src",
			"alt",
			"title",
			"width",
			"height"
		],
		"li": [],
		"ol": [],
		"p": [],
		"pre": [],
		"s": [],
		"small": [],
		"span": [],
		"sub": [],
		"sup": [],
		"strong": [],
		"u": [],
		"ul": []
	};
	var uriAttributes = /* @__PURE__ */ new Set([
		"action",
		"background",
		"cite",
		"formaction",
		"href",
		"itemtype",
		"longdesc",
		"poster",
		"src",
		"xlink:href"
	]);
	var eventLookup = {
		mousedown: ["mousemove", "mouseup"],
		touchstart: ["touchmove", "touchend touchcancel"]
	};
	var animations = /* @__PURE__ */ new Map();
	var data = /* @__PURE__ */ new WeakMap();
	var events = /* @__PURE__ */ new WeakMap();
	var queues = /* @__PURE__ */ new WeakMap();
	var styles = /* @__PURE__ */ new WeakMap();
	/** @import Animation from './animation.js'; */
	/** @import { StopAnimationOptions } from './animation.js'; */
	/**
	* Represents a Promise-compatible collection of animations.
	*/
	var AnimationSet = class {
		#animations;
		#promise;
		/**
		* Creates an animation set.
		* @param {Animation[]} animations The animations.
		*/
		constructor(animations) {
			this.#animations = animations;
			this.#promise = Promise.all(animations);
		}
		/**
		* Executes a callback if any of the animations is rejected.
		* @param {((reason: *) => *)} [onRejected] The callback to execute if an animation is rejected.
		* @returns {Promise<*>} The resulting promise.
		*/
		catch(onRejected) {
			return this.#promise.catch(onRejected);
		}
		/**
		* Executes a callback once the animation is settled (resolved or rejected).
		* @param {(() => void)} [onFinally] The callback to execute once the animation set is settled.
		* @returns {Promise<Element[]>} The resulting promise.
		*/
		finally(onFinally) {
			return this.#promise.finally(onFinally);
		}
		/**
		* Stops the animations.
		* @param {StopAnimationOptions} [options] The stopping options.
		*/
		stop({ finish = true } = {}) {
			for (const animation of this.#animations) animation.stop({ finish });
		}
		/**
		* Executes a callback once the animation is resolved (or optionally rejected).
		* @param {((value: Element[]) => *)} onFulfilled The callback to execute if the animations resolve.
		* @param {((reason: *) => *)} [onRejected] The callback to execute if an animation is rejected.
		* @returns {Promise<*>} The resulting promise.
		*/
		then(onFulfilled, onRejected) {
			return this.#promise.then(onFulfilled, onRejected);
		}
	};
	Object.setPrototypeOf(AnimationSet.prototype, Promise.prototype);
	var animating = false;
	/**
	* Gets the current time.
	* @returns {number} The current time.
	*/
	function getTime() {
		const { performance } = getWindow();
		return performance.now();
	}
	/**
	* Starts the animation loop (if not already started).
	*/
	function start() {
		if (animating) return;
		animating = true;
		update();
	}
	/**
	* Runs a single frame of all animations, and then queue up the next frame.
	*/
	function update() {
		const { requestAnimationFrame, setTimeout } = getWindow();
		const time = getTime();
		for (const [node, currentAnimations] of [...animations]) {
			const finishedAnimations = currentAnimations.slice().filter((animation) => animation.update(time));
			const otherAnimations = (animations.get(node) || []).filter((animation) => !finishedAnimations.includes(animation));
			if (!otherAnimations.length) animations.delete(node);
			else animations.set(node, otherAnimations);
		}
		if (!animations.size) animating = false;
		else if (config.useTimeout) setTimeout(update, 1e3 / 60);
		else requestAnimationFrame(update);
	}
	/**
	* @typedef {'linear'|'ease-in'|'ease-out'|'ease-in-out'} AnimationType
	*/
	/**
	* @typedef {'top'|'right'|'bottom'|'left'|(() => string)} AnimationDirection
	*/
	/**
	* @typedef {object} AnimationOptions
	* @property {number} [duration=1000] The duration in milliseconds.
	* @property {AnimationType} [type='ease-in-out'] The easing type.
	* @property {boolean} [infinite=false] Whether to repeat indefinitely.
	* @property {boolean} [debug=false] Whether to expose timing data on the element.
	* @property {AnimationDirection} [direction] The animation direction.
	* @property {number} [x=0] The X-axis rotation component.
	* @property {number} [y=1] The Y-axis rotation component.
	* @property {number} [z=0] The Z-axis rotation component.
	* @property {boolean} [inverse=false] Whether to invert the rotation.
	* @property {number} [start] The animation start time.
	*/
	/**
	* @typedef {AnimationOptions & {queueName?: string}} QueuedAnimationOptions
	*/
	/**
	* @typedef {object} StopAnimationOptions
	* @property {boolean} [finish=true] Whether to finish the animation.
	*/
	/**
	* @callback AnimationCallback
	* @this {Animation}
	* @param {Element} node The animated element.
	* @param {number} progress The animation progress from 0 to 1.
	* @param {AnimationOptions} options The resolved animation options.
	* @returns {void} Nothing.
	*/
	/**
	* @callback AnimationCleanupCallback
	* @this {Animation}
	* @param {boolean} restore Whether to restore the original state.
	* @returns {void} Nothing.
	*/
	/**
	* Represents a single Promise-compatible element animation.
	*/
	var Animation = class Animation {
		#callback;
		#cleanup;
		#isFinished;
		#isStopped;
		#isStopping;
		#node;
		#options;
		#promise;
		#reject;
		#resolve;
		/**
		* Creates an animation.
		* @param {Element} node The input node.
		* @param {AnimationCallback} callback The animation callback.
		* @param {AnimationOptions} [options] The animation options.
		* @param {AnimationCleanupCallback} [cleanup] Internal cleanup for built-in effects.
		*/
		constructor(node, callback, options, cleanup) {
			this.#node = node;
			this.#callback = callback;
			this.#cleanup = cleanup;
			this.#options = {
				...getAnimationDefaults(),
				...options
			};
			if (!("start" in this.#options)) this.#options.start = getTime();
			if (this.#options.debug) getDomProperty(this.#node, "dataset").animationStart = this.#options.start;
			this.#promise = new Promise((resolve, reject) => {
				this.#resolve = resolve;
				this.#reject = reject;
			});
			if (!animations.has(node)) animations.set(node, []);
			animations.get(node).push(this);
		}
		/**
		* Executes a callback if the animation is rejected.
		* @param {((reason: *) => *)} [onRejected] The callback to execute if the animation is rejected.
		* @returns {Promise<*>} The resulting promise.
		*/
		catch(onRejected) {
			return this.#promise.catch(onRejected);
		}
		/**
		* Clones the animation to a new node.
		* @param {Element} node The input node.
		* @returns {Animation} The cloned Animation.
		*/
		clone(node) {
			return new Animation(node, this.#callback, this.#options, this.#cleanup);
		}
		/**
		* Executes a callback once the animation is settled (resolved or rejected).
		* @param {(() => void)} [onFinally] The callback to execute once the animation is settled.
		* @returns {Promise<Element>} The resulting promise.
		*/
		finally(onFinally) {
			return this.#promise.finally(onFinally);
		}
		/**
		* Stops the animation.
		* @param {StopAnimationOptions} [options] The stopping options.
		*/
		stop({ finish = true } = {}) {
			if (this.#isStopped || this.#isStopping || this.#isFinished) return;
			this.#isStopping = true;
			const otherAnimations = animations.get(this.#node).filter((animation) => animation !== this);
			if (!otherAnimations.length) animations.delete(this.#node);
			else animations.set(this.#node, otherAnimations);
			if (finish) this.update();
			this.#isStopped = true;
			this.#isStopping = false;
			if (!finish) {
				this.#cleanup?.(false);
				this.#reject(this.#node);
			}
		}
		/**
		* Executes a callback once the animation is resolved (or optionally rejected).
		* @param {((value: Element) => *)} onFulfilled The callback to execute if the animation is resolved.
		* @param {((reason: *) => *)} [onRejected] The callback to execute if the animation is rejected.
		* @returns {Promise<*>} The resulting promise.
		*/
		then(onFulfilled, onRejected) {
			return this.#promise.then(onFulfilled, onRejected);
		}
		/**
		* Runs a single frame of the animation.
		* @param {number} [time] The current time.
		* @returns {boolean} Whether the animation is finished.
		*/
		update(time = null) {
			if (this.#isStopped || this.#isFinished) return true;
			let progress;
			if (time === null) progress = 1;
			else if (this.#options.duration === 0) progress = time >= this.#options.start ? 1 : 0;
			else {
				progress = (time - this.#options.start) / this.#options.duration;
				if (this.#options.infinite) progress = Math.max(0, progress) % 1;
				else progress = clamp(progress);
				if (this.#options.type === "ease-in") progress = progress ** 2;
				else if (this.#options.type === "ease-out") progress = Math.sqrt(progress);
				else if (this.#options.type === "ease-in-out") {
					if (progress <= .5) progress = progress ** 2 * 2;
					else progress = 1 - (1 - progress) ** 2 * 2;
				}
			}
			if (this.#options.debug) {
				const dataset = getDomProperty(this.#node, "dataset");
				dataset.animationTime = time;
				dataset.animationProgress = progress;
			}
			try {
				this.#callback(this.#node, progress, this.#options);
			} catch (error) {
				if (this.#options.debug) {
					const dataset = getDomProperty(this.#node, "dataset");
					delete dataset.animationStart;
					delete dataset.animationTime;
					delete dataset.animationProgress;
				}
				this.#isFinished = true;
				this.#cleanup?.(true);
				this.#reject(error);
				return true;
			}
			if (progress < 1) return false;
			if (this.#options.debug) {
				const dataset = getDomProperty(this.#node, "dataset");
				delete dataset.animationStart;
				delete dataset.animationTime;
				delete dataset.animationProgress;
			}
			if (!this.#isFinished) {
				this.#isFinished = true;
				this.#cleanup?.(true);
				this.#resolve(this.#node);
			}
			return true;
		}
	};
	Object.setPrototypeOf(Animation.prototype, Promise.prototype);
	/** @import { AnimationCallback } from './animation.js'; */
	/** @import { AnimationOptions } from './animation.js'; */
	/** @import { ElementInput } from '../helpers.js'; */
	/** @import { StopAnimationOptions } from './animation.js'; */
	/**
	* Adds an animation to each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationCallback} callback The animation callback.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function animate$1(selector, callback, options) {
		const newAnimations = parseNodes(selector).map((node) => new Animation(node, callback, options));
		start();
		return new AnimationSet(newAnimations);
	}
	/**
	* Stops all animations for each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {StopAnimationOptions} [options] The stopping options.
	*/
	function stop$1(selector, { finish = true } = {}) {
		const nodes = parseNodes(selector);
		for (const node of nodes) {
			if (!animations.has(node)) continue;
			const currentAnimations = animations.get(node);
			for (const animation of currentAnimations) animation.stop({ finish });
		}
	}
	/** @import { ElementInput } from '../helpers.js'; */
	var styleLocks = /* @__PURE__ */ new WeakMap();
	/**
	* @callback ReleaseStyleLock
	* @param {{restore?: boolean}} [options] Whether to restore the original declarations (defaults to true).
	* @returns {void} Nothing.
	*/
	/**
	* Checks that a node's property is available for a style lock.
	* @param {Element} node The input element.
	* @param {string} property The normalized CSS property name.
	* @throws {Error} When the property is already locked.
	*/
	function assertStyleUnlocked(node, property) {
		if (styleLocks.get(node)?.has(property)) throw new Error(`CSS property "${property}" is already locked.`);
	}
	/**
	* Temporarily sets and locks one inline style property for each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} property The longhand or custom property name. Shorthands and aliases are not supported.
	* @param {string|number} value The temporary style value.
	* @param {{important?: boolean}} [options] The style options.
	* @returns {ReleaseStyleLock} A function that releases the locks, restoring the original declarations unless restore is false. Repeated calls do nothing.
	* @throws {Error} When the property or value is unsupported, an original value cannot be restored, or any matching node already has a lock for the property.
	*/
	function setStyleLock$1(selector, property, value, { important = false } = {}) {
		property = normalizeCssProperty(property);
		value = normalizeCssValue(property, value);
		const testStyle = validateStyleLock(property, value);
		const originals = unique(parseNodes(selector)).map((node) => {
			assertStyleUnlocked(node, property);
			const style = getDomProperty(node, "style");
			const present = [...style].includes(property);
			const originalValue = style.getPropertyValue(property);
			const priority = style.getPropertyPriority(property);
			if (present && !property.startsWith("--")) {
				testStyle.cssText = style.cssText;
				const index = [...testStyle].indexOf(property);
				testStyle.setProperty(property, originalValue, priority);
				if (originalValue === "" || testStyle.item(index) !== property) throw new Error(`Cannot lock CSS property "${property}" because its original value cannot be restored.`);
			}
			return {
				node,
				style,
				present,
				value: originalValue,
				priority
			};
		});
		for (const { node } of originals) {
			if (!styleLocks.has(node)) styleLocks.set(node, /* @__PURE__ */ new Set());
			styleLocks.get(node).add(property);
		}
		for (const { style } of originals) style.setProperty(property, value, important ? "important" : "");
		let released = false;
		return ({ restore = true } = {}) => {
			if (released) return;
			released = true;
			if (restore) for (const { style, value, priority, present } of originals) {
				style.setProperty(property, value, priority);
				if (present && value === "") style.cssText += ` ${escapeCss(property)}:${priority ? "!important" : ""};`;
			}
			for (const { node } of originals) {
				const locks = styleLocks.get(node);
				locks.delete(property);
				if (!locks.size) styleLocks.delete(node);
			}
		};
	}
	/**
	* Validates a property and value before acquiring style locks.
	* @param {string} property The normalized CSS property name.
	* @param {string|number} value The normalized CSS value.
	* @returns {CSSStyleDeclaration} The detached style declaration used for validation.
	* @throws {Error} When the property or value is unsupported.
	*/
	function validateStyleLock(property, value) {
		const node = callDomMethod(getContext(), "createElementNS", "http://www.w3.org/1999/xhtml", "div");
		const style = getDomProperty(node, "style");
		style.setProperty(property, "initial");
		if (property === "all" || style.length !== 1 || style.item(0) !== property) throw new Error(`Cannot lock CSS property "${property}". Use a supported longhand or custom property.`);
		style.cssText = "";
		style.setProperty(property, value);
		if (value !== "" && !style.length) throw new Error(`Invalid value for CSS property "${property}".`);
		return style;
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/** @typedef {Record<string, string|number>} StyleValues */
	var displayLocks = /* @__PURE__ */ new WeakMap();
	/**
	* Adds classes to each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {...string|string[]} classes The classes.
	*/
	function addClass$1(selector, ...classes) {
		const nodes = parseNodes(selector);
		classes = parseClasses(classes);
		if (!classes.length) return;
		for (const node of nodes) getDomProperty(node, "classList").add(...classes);
	}
	/**
	* Gets computed CSS style value(s) for the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} [style] The CSS style name.
	* @returns {string|Record<string, string>|undefined} The CSS style value, all computed styles, or `undefined` if no element matches.
	*/
	function css$1(selector, style) {
		const node = parseNode(selector);
		if (!node) return;
		if (!styles.has(node)) styles.set(node, getWindow().getComputedStyle(node));
		const nodeStyles = styles.get(node);
		if (!style) {
			const result = {};
			for (const property of nodeStyles) result[property] = nodeStyles.getPropertyValue(property);
			return result;
		}
		style = normalizeCssProperty(style);
		return nodeStyles.getPropertyValue(style);
	}
	/**
	* Gets style properties for the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} [style] The style name.
	* @returns {string|Record<string, string>|undefined} The style value, all inline styles, or `undefined` if no element matches.
	*/
	function getStyle$1(selector, style) {
		const node = parseNode(selector);
		if (!node) return;
		if (style) {
			style = normalizeCssProperty(style);
			return getDomProperty(node, "style").getPropertyValue(style);
		}
		const styles = {};
		const inlineStyles = getDomProperty(node, "style");
		for (const style of inlineStyles) styles[style] = inlineStyles.getPropertyValue(style);
		return styles;
	}
	/**
	* Hides each node from display.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	*/
	function hide$1(selector) {
		const nodes = parseNodes(selector);
		for (const node of nodes) if (!displayLocks.has(node)) assertStyleUnlocked(node, "display");
		for (const node of nodes) {
			const style = getDomProperty(node, "style");
			const priority = style.getPropertyPriority("display");
			if (!displayLocks.has(node)) displayLocks.set(node, setStyleLock$1(node, "display", "none", { important: priority === "important" }));
			else style.setProperty("display", "none", priority);
		}
	}
	/**
	* Removes classes from each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {...string|string[]} classes The classes.
	*/
	function removeClass$1(selector, ...classes) {
		const nodes = parseNodes(selector);
		classes = parseClasses(classes);
		if (!classes.length) return;
		for (const node of nodes) getDomProperty(node, "classList").remove(...classes);
	}
	/**
	* Removes a style property from each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} style The style name.
	*/
	function removeStyle$1(selector, style) {
		const nodes = parseNodes(selector);
		style = normalizeCssProperty(style);
		for (const node of nodes) getDomProperty(node, "style").removeProperty(style);
	}
	/**
	* Sets style properties for each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string|StyleValues} style The style name, or an object containing styles.
	* @param {string|number} [value] The style value.
	* @param {{important?: boolean}} [options] The style options.
	*/
	function setStyle$1(selector, style, value, { important = false } = {}) {
		const nodes = parseNodes(selector);
		const styles = parseData(style, value);
		for (let [style, value] of Object.entries(styles)) {
			style = normalizeCssProperty(style);
			value = normalizeCssValue(style, value);
			for (const node of nodes) getDomProperty(node, "style").setProperty(style, value, important ? "important" : "");
		}
	}
	/**
	* Displays each hidden node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	*/
	function show$1(selector) {
		const nodes = parseNodes(selector);
		for (const node of nodes) {
			const release = displayLocks.get(node);
			if (release) {
				displayLocks.delete(node);
				release();
			}
			const style = getDomProperty(node, "style");
			if (style.display === "none") style.setProperty("display", "");
			if (css$1(node, "display") === "none") style.setProperty("display", "revert");
		}
	}
	/**
	* Toggles the visibility of each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {boolean} [force] Whether to show or hide. Omit to toggle the current state.
	*/
	function toggle$1(selector, force) {
		const nodes = parseNodes(selector);
		for (const node of nodes) if (force ?? (getDomProperty(node, "style").display === "none" || css$1(node, "display") === "none")) show$1(node);
		else hide$1(node);
	}
	/**
	* Toggles classes for each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {...string|string[]} classes The classes.
	*/
	function toggleClass$1(selector, ...classes) {
		const nodes = parseNodes(selector);
		classes = parseClasses(classes);
		if (!classes.length) return;
		for (const node of nodes) for (const className of classes) getDomProperty(node, "classList").toggle(className);
	}
	/** @import { AnimationOptions } from './animation.js'; */
	/** @import { ElementInput } from '../helpers.js'; */
	/**
	* @typedef {Record<string, string>} InlineStyles
	*/
	/**
	* @callback AnimationEffectCallback
	* @param {Element} node The animated element.
	* @param {number} progress The animation progress from 0 to 1.
	* @param {AnimationOptions} options The resolved animation options.
	* @param {InlineStyles} initialStyles The initial inline styles.
	* @returns {void} Nothing.
	*/
	/**
	* Drops each node into place.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function dropIn$1(selector, options) {
		return slideIn$1(selector, {
			direction: "top",
			...options
		});
	}
	/**
	* Drops each node out of place.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function dropOut$1(selector, options) {
		return slideOut$1(selector, {
			direction: "top",
			...options
		});
	}
	/**
	* Fades the opacity of each node in.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function fadeIn$1(selector, options) {
		return animateEffect(selector, ["opacity"], (node, progress) => setAnimationStyle(getDomProperty(node, "style"), "opacity", progress.toFixed(2)), options);
	}
	/**
	* Fades the opacity of each node out.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function fadeOut$1(selector, options) {
		return animateEffect(selector, ["opacity"], (node, progress) => setAnimationStyle(getDomProperty(node, "style"), "opacity", (1 - progress).toFixed(2)), options);
	}
	/**
	* Rotates each node in on an X, Y or Z.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function rotateIn$1(selector, options) {
		return animateEffect(selector, ["transform"], (node, progress, options) => {
			const amount = ((90 - progress * 90) * (options.inverse ? -1 : 1)).toFixed(2);
			setAnimationStyle(getDomProperty(node, "style"), "transform", `rotate3d(${options.x}, ${options.y}, ${options.z}, ${amount}deg)`);
		}, {
			x: 0,
			y: 1,
			z: 0,
			...options
		});
	}
	/**
	* Rotates each node out on an X, Y or Z.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function rotateOut$1(selector, options) {
		return animateEffect(selector, ["transform"], (node, progress, options) => {
			const amount = (progress * 90 * (options.inverse ? -1 : 1)).toFixed(2);
			setAnimationStyle(getDomProperty(node, "style"), "transform", `rotate3d(${options.x}, ${options.y}, ${options.z}, ${amount}deg)`);
		}, {
			x: 0,
			y: 1,
			z: 0,
			...options
		});
	}
	/**
	* Slides each node in from a direction.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function slideIn$1(selector, options) {
		return animateSlide(selector, options, false);
	}
	/**
	* Slides each node out from a direction.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function slideOut$1(selector, options) {
		return animateSlide(selector, options, true);
	}
	/**
	* Squeezes each node in from a direction.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function squeezeIn$1(selector, options) {
		return animateSqueeze(selector, options, false);
	}
	/**
	* Squeezes each node out from a direction.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function squeezeOut$1(selector, options) {
		return animateSqueeze(selector, options, true);
	}
	/**
	* Animates inline styles and restores their initial values on completion.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string[]} properties The inline style properties changed by the animation.
	* @param {AnimationEffectCallback} callback The animation callback.
	* @param {AnimationOptions} [options] The animation options.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function animateEffect(selector, properties, callback, options) {
		const animations = parseNodes(selector).map((node) => {
			const releases = /* @__PURE__ */ new WeakMap();
			let originals;
			let initialStyles;
			return new Animation(node, function(node, progress, options) {
				if (!releases.has(this)) {
					const style = getDomProperty(node, "style");
					for (const property of properties) assertStyleUnlocked(node, property);
					const declarations = originals || properties.map((property) => ({
						property,
						value: style.getPropertyValue(property),
						priority: style.getPropertyPriority(property)
					}));
					const locks = [];
					releases.set(this, locks);
					for (const { property, value, priority } of declarations) {
						if (originals) style.setProperty(property, value, priority);
						locks.push(setStyleLock$1(node, property, value, { important: priority === "important" }));
					}
					originals ??= declarations;
					initialStyles ??= Object.fromEntries(declarations.map(({ property, value }) => [property, value]));
				}
				if (progress < 1) callback(node, progress, options, initialStyles);
			}, options, function(restore) {
				const locks = releases.get(this);
				if (!locks) return;
				for (const release of locks) release({ restore });
				releases.delete(this);
			});
		});
		start();
		return new AnimationSet(animations);
	}
	/**
	* Slides each node in or out from a direction.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions|undefined} options The animation options.
	* @param {boolean} out Whether to animate out.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function animateSlide(selector, options, out) {
		options = {
			direction: "bottom",
			...options
		};
		return animateEffect(selector, ["transform"], (node, progress, options) => {
			const dir = evaluate(options.direction);
			let size;
			let axis;
			let inverse;
			if (["top", "bottom"].includes(dir)) {
				size = getDomProperty(node, "clientHeight");
				axis = "Y";
				inverse = dir === "top";
			} else {
				size = getDomProperty(node, "clientWidth");
				axis = "X";
				inverse = dir === "left";
			}
			const translateAmount = ((out ? size * progress : size - size * progress) * (inverse ? -1 : 1)).toFixed(2);
			setAnimationStyle(getDomProperty(node, "style"), "transform", `translate${axis}(${translateAmount}px)`);
		}, options);
	}
	/**
	* Squeezes each node in or out from a direction.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {AnimationOptions|undefined} options The animation options.
	* @param {boolean} out Whether to animate out.
	* @returns {AnimationSet} A new AnimationSet that resolves when the animation has completed.
	*/
	function animateSqueeze(selector, options, out) {
		options = {
			direction: "bottom",
			...options
		};
		return animateEffect(selector, [
			"height",
			"overflow-x",
			"overflow-y",
			"transform",
			"width"
		], (node, progress, options, initialStyles) => {
			const style = getDomProperty(node, "style");
			setAnimationStyle(style, "height", initialStyles.height);
			setAnimationStyle(style, "width", initialStyles.width);
			setAnimationStyle(style, "overflow-x", "hidden");
			setAnimationStyle(style, "overflow-y", "hidden");
			const dir = evaluate(options.direction);
			let size;
			let sizeStyle;
			let axis;
			if (["top", "bottom"].includes(dir)) {
				size = Number.parseFloat(css$1(node, "height")) || 0;
				sizeStyle = "height";
				if (dir === "top") axis = "Y";
			} else {
				size = Number.parseFloat(css$1(node, "width")) || 0;
				sizeStyle = "width";
				if (dir === "left") axis = "X";
			}
			const amount = (out ? size - size * progress : size * progress).toFixed(2);
			setAnimationStyle(style, sizeStyle, `${amount}px`);
			if (axis) {
				const translateAmount = (size - amount).toFixed(2);
				setAnimationStyle(style, "transform", `translate${axis}(${translateAmount}px)`);
			}
		}, options);
	}
	/**
	* Sets an animated style value while preserving its current inline priority.
	* @param {CSSStyleDeclaration} style The inline style declaration.
	* @param {string} property The CSS property name.
	* @param {string} value The animated value.
	*/
	function setAnimationStyle(style, property, value) {
		style.setProperty(property, value, style.getPropertyPriority(property));
	}
	/** @import { EventCallback } from './event-handlers.js'; */
	/**
	* Returns the closest matching delegate before the container boundary.
	* @param {Element|ShadowRoot|Document} node The delegation container.
	* @param {EventTarget|null} target The event target to test.
	* @param {string} selector The delegate query selector.
	* @param {boolean} scoped Whether the selector uses the container as its scope.
	* @returns {Element|undefined} The matching delegate element, or no match.
	*/
	function getDelegate(node, target, selector, scoped) {
		const matches = scoped ? merge([], callDomMethod(node, "querySelectorAll", selector)) : null;
		while (target && target !== node) {
			if (isElement(target) && (matches ? matches.includes(target) : callDomMethod(target, "matches", selector))) return target;
			target = getDomProperty(target, "parentNode");
		}
	}
	/**
	* Returns a wrapped event callback that executes on a delegate selector.
	* @param {Element|ShadowRoot|Document|Window} node The input node.
	* @param {string} selector The delegate query selector.
	* @param {EventCallback} callback The event callback.
	* @returns {EventCallback} The delegated event callback.
	*/
	function delegateFactory(node, selector, callback) {
		const context = isWindow(node) ? node.document : node;
		const scoped = /:scope\b/i.test(selector);
		return (event) => {
			if (node === event.target) return;
			const delegate = getDelegate(context, event.target, selector, scoped);
			if (!delegate) return;
			Object.defineProperty(event, "currentTarget", {
				configurable: true,
				enumerable: true,
				value: delegate
			});
			Object.defineProperty(event, "delegateTarget", {
				configurable: true,
				enumerable: true,
				value: node
			});
			try {
				return callback(event);
			} finally {
				delete event.currentTarget;
				delete event.delegateTarget;
			}
		};
	}
	/**
	* Returns a wrapped event callback that checks for a namespace match.
	* @param {string} eventName The namespaced event name.
	* @param {EventCallback} callback The callback to execute.
	* @returns {EventCallback} The wrapped event callback.
	*/
	function namespaceFactory(eventName, callback) {
		return (event) => {
			if ("namespaceRegExp" in event && !event.namespaceRegExp.test(eventName)) return;
			return callback(event);
		};
	}
	/**
	* Returns a wrapped event callback that prevents the default action when the callback returns false.
	* @param {EventCallback} callback The callback to execute.
	* @returns {EventCallback} The wrapped event callback.
	*/
	function preventFactory(callback) {
		return (event) => {
			if (callback(event) === false) event.preventDefault();
		};
	}
	/**
	* Returns a wrapped callback that performs cleanup before its first execution.
	* @param {EventCallback} callback The callback to execute.
	* @param {() => void} cleanup The cleanup callback.
	* @returns {EventCallback} The wrapped event callback.
	*/
	function selfDestructCallbackFactory(callback, cleanup) {
		return (event) => {
			cleanup();
			return callback(event);
		};
	}
	/** @import QuerySet from '../query/query-set.js'; */
	/**
	* @typedef {Element|Document|ShadowRoot|Window} EventTargetNode
	*/
	/**
	* @typedef {string|EventTargetNode|Array<string|EventTargetNode>|NodeList|HTMLCollection|QuerySet} EventTargetInput
	*/
	/**
	* @callback EventCallback
	* @param {Event} event The event object.
	* @returns {*} The callback result.
	*/
	/**
	* @typedef {object} EventOptions
	* @property {boolean} [capture=false] Whether to use event capture.
	* @property {string|null} [delegate=null] The delegate selector.
	* @property {boolean} [passive=false] Whether to use a passive listener.
	* @property {boolean} [selfDestruct=false] Whether to remove the listener before its first execution.
	*/
	/**
	* @typedef {object} RemoveEventOptions
	* @property {boolean|null} [capture=null] Whether to match event capture. Null matches either mode.
	* @property {string|null} [delegate=null] The delegate selector.
	*/
	/**
	* @typedef {object} TriggerEventOptions
	* @property {Record<string, *>} [data={}] Additional data assigned to the event.
	* @property {*} [detail] Additional event details.
	* @property {boolean} [bubbles=true] Whether the event bubbles.
	* @property {boolean} [cancelable=true] Whether the event can be cancelled.
	*/
	/**
	* Adds events to each node.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {string} eventNames The event names.
	* @param {EventCallback} callback The callback to execute.
	* @param {EventOptions} [options] The event options.
	*/
	function addEvent$1(selector, eventNames, callback, { capture = false, delegate = null, passive = false, selfDestruct = false } = {}) {
		const nodes = parseNodes(selector, {
			shadow: true,
			document: true,
			window: true
		});
		eventNames = parseEvents(eventNames);
		for (const eventName of eventNames) {
			const realEventName = parseEvent(eventName);
			for (const node of nodes) {
				if (!events.has(node)) events.set(node, Object.create(null));
				const nodeEvents = events.get(node);
				let realCallback = callback;
				if (selfDestruct) realCallback = selfDestructCallbackFactory(realCallback, () => removeEvent$1(node, eventName, realCallback, {
					capture,
					delegate
				}));
				realCallback = preventFactory(realCallback);
				if (delegate) realCallback = delegateFactory(node, delegate, realCallback);
				realCallback = namespaceFactory(eventName, realCallback);
				if (!nodeEvents[realEventName]) nodeEvents[realEventName] = [];
				nodeEvents[realEventName].push({
					callback,
					delegate,
					selfDestruct,
					capture,
					passive,
					realCallback,
					eventName,
					realEventName
				});
				callDomMethod(node, "addEventListener", realEventName, realCallback, {
					capture,
					passive
				});
			}
		}
	}
	/**
	* Adds delegated events to each node.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {string} events The event names.
	* @param {string} delegate The delegate selector.
	* @param {EventCallback} callback The callback to execute.
	* @param {EventOptions} [options] The event options.
	*/
	function addEventDelegate$1(selector, events, delegate, callback, { capture = false, passive = false } = {}) {
		addEvent$1(selector, events, callback, {
			capture,
			delegate,
			passive
		});
	}
	/**
	* Adds self-destructing delegated events to each node.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {string} events The event names.
	* @param {string} delegate The delegate selector.
	* @param {EventCallback} callback The callback to execute.
	* @param {EventOptions} [options] The event options.
	*/
	function addEventDelegateOnce$1(selector, events, delegate, callback, { capture = false, passive = false } = {}) {
		addEvent$1(selector, events, callback, {
			capture,
			delegate,
			passive,
			selfDestruct: true
		});
	}
	/**
	* Adds self-destructing events to each node.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {string} events The event names.
	* @param {EventCallback} callback The callback to execute.
	* @param {EventOptions} [options] The event options.
	*/
	function addEventOnce$1(selector, events, callback, { capture = false, passive = false } = {}) {
		addEvent$1(selector, events, callback, {
			capture,
			passive,
			selfDestruct: true
		});
	}
	/**
	* Clones all events from each node to other nodes.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {EventTargetInput} otherSelector The other node(s), or a query selector string.
	*/
	function cloneEvents$1(selector, otherSelector) {
		const sourceEvents = parseNodes(selector, {
			shadow: true,
			document: true,
			window: true
		}).flatMap((node) => Object.values(events.get(node) || {}).flat());
		for (const eventData of sourceEvents) addEvent$1(otherSelector, eventData.eventName, eventData.callback, eventData);
	}
	/**
	* Removes events from each node.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {string} [eventNames] The event names.
	* @param {EventCallback} [callback] The callback to remove.
	* @param {RemoveEventOptions} [options] The removal options.
	*/
	function removeEvent$1(selector, eventNames, callback, { capture = null, delegate = null } = {}) {
		const nodes = parseNodes(selector, {
			shadow: true,
			document: true,
			window: true
		});
		let eventLookup;
		if (eventNames) {
			eventNames = parseEvents(eventNames);
			eventLookup = Object.create(null);
			for (const eventName of eventNames) {
				const realEventName = parseEvent(eventName);
				if (!(realEventName in eventLookup)) eventLookup[realEventName] = [];
				eventLookup[realEventName].push(eventNamespacedRegExp(eventName));
			}
		}
		for (const node of nodes) {
			if (!events.has(node)) continue;
			const nodeEvents = events.get(node);
			for (const [realEventName, realEvents] of Object.entries(nodeEvents)) {
				if (eventLookup && !(realEventName in eventLookup)) continue;
				const otherEvents = realEvents.filter((eventData) => {
					if (eventLookup && !eventLookup[realEventName].some((regExp) => regExp.test(eventData.eventName))) return true;
					if (callback && callback !== eventData.callback && callback !== eventData.realCallback) return true;
					if (delegate && delegate !== eventData.delegate) return true;
					if (capture !== null && capture !== eventData.capture) return true;
					callDomMethod(node, "removeEventListener", realEventName, eventData.realCallback, eventData.capture);
					return false;
				});
				if (!otherEvents.length) delete nodeEvents[realEventName];
				else nodeEvents[realEventName] = otherEvents;
			}
			if (!Object.keys(nodeEvents).length) events.delete(node);
		}
	}
	/**
	* Removes delegated events from each node.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {string} [events] The event names.
	* @param {string} [delegate] The delegate selector.
	* @param {EventCallback} [callback] The callback to remove.
	* @param {RemoveEventOptions} [options] The removal options.
	*/
	function removeEventDelegate$1(selector, events, delegate, callback, { capture = null } = {}) {
		removeEvent$1(selector, events, callback, {
			capture,
			delegate
		});
	}
	/**
	* Triggers events on each node.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {string} events The event names.
	* @param {TriggerEventOptions} [options] The event options.
	*/
	function triggerEvent$1(selector, events, { data = null, detail = null, bubbles = true, cancelable = true } = {}) {
		const nodes = parseNodes(selector, {
			shadow: true,
			document: true,
			window: true
		});
		events = parseEvents(events);
		for (const event of events) for (const node of nodes) triggerOne$1(node, event, {
			data,
			detail,
			bubbles,
			cancelable
		});
	}
	/**
	* Triggers an event for the first node.
	* @param {EventTargetInput} selector The input node(s), or a query selector string.
	* @param {string} event The event name.
	* @param {TriggerEventOptions} [options] The event options.
	* @returns {boolean|undefined} Whether the event was dispatched without cancellation, or `undefined` if no node matches.
	*/
	function triggerOne$1(selector, event, { data = null, detail = null, bubbles = true, cancelable = true } = {}) {
		const node = parseNode(selector, {
			shadow: true,
			document: true,
			window: true
		});
		if (!node) return;
		const realEvent = parseEvent(event);
		const eventData = createEvent(realEvent, {
			detail,
			bubbles,
			cancelable
		});
		if (data) Object.assign(eventData, data);
		if (realEvent !== event) {
			eventData.namespace = event.substring(realEvent.length + 1);
			eventData.namespaceRegExp = eventNamespacedRegExp(event);
		}
		return callDomMethod(node, "dispatchEvent", eventData);
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/**
	* @typedef {object} CreateOptions
	* @property {string} [html] The HTML contents.
	* @property {string} [text] The text contents.
	* @property {string|string[]} [class] The classes.
	* @property {Record<string, string|number>} [style] The style properties.
	* @property {*} [value] The value.
	* @property {Record<string, *>} [attributes] The attributes.
	* @property {Record<string, *>} [properties] The properties.
	* @property {Record<string, *>} [dataset] The dataset values.
	*/
	/**
	* Attaches a shadow DOM tree to the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {{open?: boolean}} [options] The shadow DOM options.
	* @returns {ShadowRoot|undefined} The new ShadowRoot, or `undefined` if no element matches.
	*/
	function attachShadow$1(selector, { open = true } = {}) {
		const node = parseNode(selector);
		if (!node) return;
		return callDomMethod(node, "attachShadow", { mode: open ? "open" : "closed" });
	}
	/**
	* Creates a new DOM element.
	* @param {string} [tagName='div'] The type of HTML element to create.
	* @param {CreateOptions} [options] The element options.
	* @returns {HTMLElement} The new HTMLElement.
	*/
	function create(tagName = "div", options = {}) {
		const node = callDomMethod(getContext(), "createElement", tagName);
		if ("html" in options) node.innerHTML = options.html;
		else if ("text" in options) node.textContent = options.text;
		if ("class" in options) {
			const classes = parseClasses(wrap$2(options.class));
			getDomProperty(node, "classList").add(...classes);
		}
		if ("style" in options) for (let [style, value] of Object.entries(options.style)) {
			style = normalizeCssProperty(style);
			value = normalizeCssValue(style, value);
			getDomProperty(node, "style").setProperty(style, value);
		}
		if ("value" in options) node.value = options.value;
		if ("attributes" in options) for (const [key, value] of Object.entries(options.attributes)) callDomMethod(node, "setAttribute", key, value);
		if ("properties" in options) for (const [key, value] of Object.entries(options.properties)) node[key] = value;
		if ("dataset" in options) {
			const dataset = parseData(options.dataset, null, { json: true });
			for (let [key, value] of Object.entries(dataset)) {
				key = camelCase(key);
				getDomProperty(node, "dataset")[key] = value;
			}
		}
		return node;
	}
	/**
	* Creates a new comment node.
	* @param {string} comment The comment contents.
	* @returns {Node} The new comment node.
	*/
	function createComment(comment) {
		return callDomMethod(getContext(), "createComment", comment);
	}
	/**
	* Creates a new document fragment.
	* @returns {DocumentFragment} The new DocumentFragment.
	*/
	function createFragment() {
		return callDomMethod(getContext(), "createDocumentFragment");
	}
	/**
	* Creates a new range object.
	* @returns {Range} The new Range.
	*/
	function createRange() {
		return callDomMethod(getContext(), "createRange");
	}
	/**
	* Creates a new text node.
	* @param {string} text The text contents.
	* @returns {Node} The new text node.
	*/
	function createText(text) {
		return callDomMethod(getContext(), "createTextNode", text);
	}
	/** @import { NodeInput } from '../helpers.js'; */
	/**
	* @typedef {object} CloneOptions
	* @property {boolean} [deep=true] Whether to also clone all descendant nodes.
	* @property {boolean} [events=false] Whether to also clone events.
	* @property {boolean} [data=false] Whether to also clone custom data.
	* @property {boolean} [animations=false] Whether to also clone animations.
	*/
	/**
	* Clones each node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {CloneOptions} [options] The cloning options.
	* @returns {Node[]} The cloned nodes.
	*/
	function clone$1(selector, { deep = true, events = false, data = false, animations = false } = {}) {
		return parseNodes(selector, {
			node: true,
			fragment: true
		}).map((node) => {
			const clone = callDomMethod(node, "cloneNode", deep);
			if (events || data || animations) deepClone(node, clone, {
				deep,
				events,
				data,
				animations
			});
			return clone;
		});
	}
	/**
	* Deep-clones a single node.
	* @param {Node|DocumentFragment} node The node.
	* @param {Node|DocumentFragment} clone The clone.
	* @param {CloneOptions} [options] The cloning options.
	*/
	function deepClone(node, clone, { deep = true, events: events$1 = false, data: data$1 = false, animations: animations$1 = false } = {}) {
		if (events$1 && events.has(node)) {
			const nodeEvents = events.get(node);
			for (const realEvents of Object.values(nodeEvents)) for (const eventData of realEvents) addEvent$1(clone, eventData.eventName, eventData.callback, eventData);
		}
		if (data$1 && data.has(node)) {
			const nodeData = data.get(node);
			data.set(clone, Object.assign(Object.create(null), nodeData));
		}
		if (animations$1 && animations.has(node)) {
			const nodeAnimations = animations.get(node);
			for (const animation of nodeAnimations) animation.clone(clone);
		}
		if (deep) {
			for (const [i, child] of getDomProperty(node, "childNodes").entries()) deepClone(child, getDomProperty(clone, "childNodes").item(i), {
				deep,
				events: events$1,
				data: data$1,
				animations: animations$1
			});
			const content = getDomProperty(node, "content");
			if (isFragment(content)) deepClone(content, getDomProperty(clone, "content"), {
				deep,
				events: events$1,
				data: data$1,
				animations: animations$1
			});
		}
	}
	/**
	* Detaches each node from the DOM.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {Node[]} The detached nodes.
	*/
	function detach$1(selector) {
		const nodes = parseNodes(selector, { node: true });
		for (const node of nodes) callDomMethod(node, "remove");
		return nodes;
	}
	/**
	* Removes all children of each node from the DOM.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	*/
	function empty$1(selector) {
		const nodes = parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true
		});
		for (const node of nodes) {
			const childNodes = merge([], getDomProperty(node, "childNodes"));
			for (const child of childNodes) {
				if (isElement(child) || isFragment(child) || isShadow(child)) removeNode(child);
				callDomMethod(child, "remove");
			}
		}
	}
	/**
	* Removes each node from the DOM.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	*/
	function remove$1(selector) {
		const nodes = parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		});
		for (const node of nodes) {
			if (isElement(node) || isFragment(node) || isShadow(node)) removeNode(node);
			if (isNode(node)) callDomMethod(node, "remove");
		}
	}
	/**
	* Removes all data for a single node.
	* @param {Node} node The node.
	*/
	function removeNode(node) {
		if (events.has(node)) {
			const nodeEvents = events.get(node);
			if ("remove" in nodeEvents) {
				const eventData = createEvent("remove", {
					bubbles: false,
					cancelable: false
				});
				callDomMethod(node, "dispatchEvent", eventData);
			}
			for (const [realEventName, realEvents] of Object.entries(nodeEvents)) for (const eventData of realEvents) callDomMethod(node, "removeEventListener", realEventName, eventData.realCallback, { capture: eventData.capture });
			events.delete(node);
		}
		if (queues.has(node)) queues.delete(node);
		if (animations.has(node)) {
			const nodeAnimations = animations.get(node);
			for (const animation of nodeAnimations) animation.stop();
		}
		if (styles.has(node)) styles.delete(node);
		if (data.has(node)) data.delete(node);
		const childNodes = merge([], getDomProperty(node, "children"));
		for (const child of childNodes) removeNode(child);
		const shadowRoot = getDomProperty(node, "shadowRoot");
		if (shadowRoot) removeNode(shadowRoot);
		const content = getDomProperty(node, "content");
		if (isFragment(content)) removeNode(content);
	}
	/**
	* Replaces each other node with nodes.
	* @param {NodeInput} selector The input node(s), or a query selector or HTML string.
	* @param {NodeInput} otherSelector The input node(s), or a query selector string.
	*/
	function replaceAll$1(selector, otherSelector) {
		replaceWith$1(otherSelector, selector);
	}
	/**
	* Replaces each node with other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The input node(s), or a query selector or HTML string.
	*/
	function replaceWith$1(selector, otherSelector) {
		let nodes = parseNodes(selector, { node: true });
		let others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			html: true
		});
		const isReplacementTarget = (node) => getDomProperty(node, "parentNode") && !others.includes(node) && !nodes.some((other) => other !== node && callDomMethod(other, "contains", node));
		if (!nodes.some(isReplacementTarget)) return;
		const fragment = createFragment();
		for (const other of others) fragment.insertBefore(other, null);
		others = merge([], fragment.childNodes);
		nodes = nodes.filter(isReplacementTarget);
		for (const [i, node] of nodes.entries()) {
			const parent = getDomProperty(node, "parentNode");
			if (!parent) continue;
			let clones;
			if (i === nodes.length - 1) clones = others;
			else clones = clone$1(others, {
				events: true,
				data: true,
				animations: true
			});
			for (const clone of clones) callDomMethod(parent, "insertBefore", clone, node);
		}
		remove$1(nodes);
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/**
	* @typedef {Record<string, *>} AttributeValues
	*/
	/**
	* Gets attribute value(s) for the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} [attribute] The attribute name.
	* @returns {string|null|Record<string, string|null>|undefined} The attribute value, all attributes, or `undefined` if no element matches.
	*/
	function getAttribute$1(selector, attribute) {
		const node = parseNode(selector);
		if (!node) return;
		if (attribute) return callDomMethod(node, "getAttribute", attribute);
		return Object.fromEntries(merge([], getDomProperty(node, "attributes")).map((attribute) => [attribute.nodeName, attribute.nodeValue]));
	}
	/**
	* Gets dataset value(s) for the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} [key] The dataset key.
	* @returns {*|undefined} The dataset value, all dataset values, or `undefined` if no element matches.
	*/
	function getDataset$1(selector, key) {
		const node = parseNode(selector);
		if (!node) return;
		if (key) {
			key = camelCase(key);
			const dataset = getDomProperty(node, "dataset");
			return Object.hasOwn(dataset, key) ? parseDataset(dataset[key]) : void 0;
		}
		return Object.fromEntries(Object.entries(getDomProperty(node, "dataset")).map(([key, value]) => [key, parseDataset(value)]));
	}
	/**
	* Gets the HTML contents of the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {string|undefined} The HTML contents, or `undefined` if no element matches.
	*/
	function getHtml$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		return getDomProperty(node, "innerHTML");
	}
	/**
	* Gets a property value for the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} property The property name.
	* @returns {*|undefined} The property value, or `undefined` if no element matches.
	*/
	function getProperty$1(selector, property) {
		const node = parseNode(selector);
		if (!node) return;
		return node[property];
	}
	/**
	* Reads selected values in document order, including disabled options.
	* @param {ElementInput} selector The select element(s) or a query selector.
	* @returns {string[]|undefined} The first select's values, or undefined for a missing or non-select node.
	*/
	function getSelectedValues$1(selector) {
		const node = parseNode(selector);
		if (!node || getDomProperty(node, "localName") !== "select") return;
		const options = getDomProperty(node, "selectedOptions");
		return Array.from(options, (option) => getDomProperty(option, "value"));
	}
	/**
	* Gets the text contents of the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {string|null|undefined} The text contents, or `undefined` if no element matches.
	*/
	function getText$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		return getDomProperty(node, "textContent");
	}
	/**
	* Gets the value property of the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {*|undefined} The value, or `undefined` if no element matches.
	*/
	function getValue$1(selector) {
		return getProperty$1(selector, "value");
	}
	/**
	* Removes an attribute from each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} attribute The attribute name.
	*/
	function removeAttribute$1(selector, attribute) {
		const nodes = parseNodes(selector);
		for (const node of nodes) callDomMethod(node, "removeAttribute", attribute);
	}
	/**
	* Removes a dataset value from each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} key The dataset key.
	*/
	function removeDataset$1(selector, key) {
		const nodes = parseNodes(selector);
		for (const node of nodes) {
			key = camelCase(key);
			delete getDomProperty(node, "dataset")[key];
		}
	}
	/**
	* Removes a property from each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} property The property name.
	*/
	function removeProperty$1(selector, property) {
		const nodes = parseNodes(selector);
		for (const node of nodes) delete node[property];
	}
	/**
	* Sets an attribute value for each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string|AttributeValues} attribute The attribute name, or an object containing attributes.
	* @param {*} [value] The attribute value.
	*/
	function setAttribute$1(selector, attribute, value) {
		const nodes = parseNodes(selector);
		const attributes = parseData(attribute, value);
		for (const [key, value] of Object.entries(attributes)) for (const node of nodes) callDomMethod(node, "setAttribute", key, value);
	}
	/**
	* Sets a dataset value for each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string|Record<string, *>} key The dataset key, or an object containing dataset values.
	* @param {*} [value] The dataset value.
	*/
	function setDataset$1(selector, key, value) {
		const nodes = parseNodes(selector);
		const dataset = parseData(key, value, { json: true });
		for (let [key, value] of Object.entries(dataset)) {
			key = camelCase(key);
			for (const node of nodes) getDomProperty(node, "dataset")[key] = value;
		}
	}
	/**
	* Sets the HTML contents of each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} html The HTML contents.
	*/
	function setHtml$1(selector, html) {
		const nodes = parseNodes(selector);
		for (const node of nodes) {
			const content = getDomProperty(node, "content");
			const target = isFragment(content) ? content : node;
			const childNodes = merge([], getDomProperty(target, "children"));
			for (const child of childNodes) removeNode(child);
			node.innerHTML = html;
		}
	}
	/**
	* Sets a property value for each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string|Record<string, *>} property The property name, or an object containing properties.
	* @param {*} [value] The property value.
	*/
	function setProperty$1(selector, property, value) {
		const nodes = parseNodes(selector);
		const properties = parseData(property, value);
		for (const [key, value] of Object.entries(properties)) for (const node of nodes) node[key] = value;
	}
	/**
	* Selects matching options without dispatching events. An empty selection clears the control.
	* @param {ElementInput} selector The select element(s) or a query selector.
	* @param {Array<string|number>} values The selected values.
	*/
	function setSelectedValues$1(selector, values) {
		const selected = new Set(values.map(String));
		for (const node of parseNodes(selector)) {
			if (getDomProperty(node, "localName") !== "select") continue;
			const multiple = getDomProperty(node, "multiple");
			node.selectedIndex = -1;
			for (const option of getDomProperty(node, "options")) if (selected.has(getDomProperty(option, "value"))) {
				option.selected = true;
				if (!multiple) break;
			}
		}
	}
	/**
	* Sets the text contents of each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} text The text contents.
	*/
	function setText$1(selector, text) {
		const nodes = parseNodes(selector);
		for (const node of nodes) {
			const childNodes = merge([], getDomProperty(node, "children"));
			for (const child of childNodes) removeNode(child);
			node.textContent = text;
		}
	}
	/**
	* Sets the value property of each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} value The value.
	*/
	function setValue$1(selector, value) {
		const nodes = parseNodes(selector);
		for (const node of nodes) node.value = value;
	}
	/** @import { QueryInput } from '../helpers.js'; */
	/**
	* Clones custom data from each node to each other node.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {QueryInput} otherSelector The other node(s), or a query selector string.
	*/
	function cloneData$1(selector, otherSelector) {
		const nodes = parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true,
			window: true
		});
		const others = parseNodes(otherSelector, {
			fragment: true,
			shadow: true,
			document: true,
			window: true
		});
		const sourceData = nodes.filter((node) => data.has(node)).map((node) => ({ ...data.get(node) }));
		for (const nodeData of sourceData) setData$1(others, nodeData);
	}
	/**
	* Gets custom data for the first node.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {string} [key] The data key.
	* @returns {*|undefined} The data value, all custom data, or `undefined` if none exists.
	*/
	function getData$1(selector, key) {
		const node = parseNode(selector, {
			fragment: true,
			shadow: true,
			document: true,
			window: true
		});
		if (!node || !data.has(node)) return;
		const nodeData = data.get(node);
		return key ? nodeData[key] : nodeData;
	}
	/**
	* Removes custom data from each node.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {string} [key] The data key.
	*/
	function removeData$1(selector, key) {
		const nodes = parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true,
			window: true
		});
		for (const node of nodes) {
			if (!data.has(node)) continue;
			const nodeData = data.get(node);
			if (key) delete nodeData[key];
			if (!key || !Object.keys(nodeData).length) data.delete(node);
		}
	}
	/**
	* Sets custom data for each node.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {string|Record<string, *>} key The data key, or an object containing data.
	* @param {*} [value] The data value.
	*/
	function setData$1(selector, key, value) {
		const nodes = parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true,
			window: true
		});
		const newData = parseData(key, value);
		for (const node of nodes) {
			if (!data.has(node)) data.set(node, Object.create(null));
			const nodeData = data.get(node);
			Object.assign(nodeData, newData);
		}
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/**
	* @typedef {object} Coordinates
	* @property {number} x The X co-ordinate.
	* @property {number} y The Y co-ordinate.
	*/
	/**
	* @typedef {object} OffsetOptions
	* @property {boolean} [offset=false] Whether to offset from the top-left of the Document.
	*/
	/**
	* @typedef {OffsetOptions & {clamp?: boolean}} PercentOptions
	*/
	/**
	* Gets the X,Y co-ordinates for the center of the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {Coordinates|undefined} The center co-ordinates, or `undefined` if no element matches.
	*/
	function center$1(selector, { offset = false } = {}) {
		const nodeBox = rect$1(selector, { offset });
		if (!nodeBox) return;
		return {
			x: nodeBox.left + nodeBox.width / 2,
			y: nodeBox.top + nodeBox.height / 2
		};
	}
	/**
	* Constrains each node to a container node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {ElementInput} containerSelector The container node, or a query selector string.
	*/
	function constrain$1(selector, containerSelector) {
		const containerBox = rect$1(containerSelector);
		if (!containerBox) return;
		const nodes = parseNodes(selector);
		const documentElement = getDomProperty(getContext(), "documentElement");
		const window = getWindow();
		const getScrollX = () => getDomProperty(documentElement, "scrollHeight") > window.outerHeight;
		const getScrollY = () => getDomProperty(documentElement, "scrollWidth") > window.outerWidth;
		const preScrollX = getScrollX();
		const preScrollY = getScrollY();
		for (const node of nodes) {
			const contentBox = css$1(node, "box-sizing") === "content-box";
			let nodeBox = rect$1(node);
			let resized = false;
			if (nodeBox.height > containerBox.height) {
				let height = containerBox.height;
				if (contentBox) {
					height -= Number.parseFloat(css$1(node, "padding-top"));
					height -= Number.parseFloat(css$1(node, "padding-bottom"));
					height -= Number.parseFloat(css$1(node, "border-top-width"));
					height -= Number.parseFloat(css$1(node, "border-bottom-width"));
				}
				getDomProperty(node, "style").setProperty("height", `${Math.max(0, height)}px`);
				resized = true;
			}
			if (nodeBox.width > containerBox.width) {
				let width = containerBox.width;
				if (contentBox) {
					width -= Number.parseFloat(css$1(node, "padding-left"));
					width -= Number.parseFloat(css$1(node, "padding-right"));
					width -= Number.parseFloat(css$1(node, "border-left-width"));
					width -= Number.parseFloat(css$1(node, "border-right-width"));
				}
				getDomProperty(node, "style").setProperty("width", `${Math.max(0, width)}px`);
				resized = true;
			}
			if (resized) nodeBox = rect$1(node);
			let leftOffset;
			if (nodeBox.left - containerBox.left < 0) leftOffset = nodeBox.left - containerBox.left;
			else if (nodeBox.right - containerBox.right > 0) leftOffset = nodeBox.right - containerBox.right;
			if (leftOffset) {
				const oldLeft = css$1(node, "left");
				const trueLeft = oldLeft && oldLeft !== "auto" ? Number.parseFloat(oldLeft) : 0;
				getDomProperty(node, "style").setProperty("left", `${trueLeft - leftOffset}px`);
			}
			let topOffset;
			if (nodeBox.top - containerBox.top < 0) topOffset = nodeBox.top - containerBox.top;
			else if (nodeBox.bottom - containerBox.bottom > 0) topOffset = nodeBox.bottom - containerBox.bottom;
			if (topOffset) {
				const oldTop = css$1(node, "top");
				const trueTop = oldTop && oldTop !== "auto" ? Number.parseFloat(oldTop) : 0;
				getDomProperty(node, "style").setProperty("top", `${trueTop - topOffset}px`);
			}
			if (css$1(node, "position") === "static") getDomProperty(node, "style").setProperty("position", "relative");
		}
		const postScrollX = getScrollX();
		const postScrollY = getScrollY();
		if (preScrollX !== postScrollX || preScrollY !== postScrollY) constrain$1(nodes, containerSelector);
	}
	/**
	* Gets the distance of a node to an X,Y position in the Window.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {number} x The X co-ordinate.
	* @param {number} y The Y co-ordinate.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {number|undefined} The distance to the element, or `undefined` if no element matches.
	*/
	function distTo$1(selector, x, y, { offset = false } = {}) {
		const nodeCenter = center$1(selector, { offset });
		if (!nodeCenter) return;
		return dist(nodeCenter.x, nodeCenter.y, x, y);
	}
	/**
	* Gets the distance between two nodes.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {ElementInput} otherSelector The node to compare, or a query selector string.
	* @returns {number|undefined} The distance between the nodes, or `undefined` if either element does not match.
	*/
	function distToNode$1(selector, otherSelector) {
		const otherCenter = center$1(otherSelector);
		if (!otherCenter) return;
		return distTo$1(selector, otherCenter.x, otherCenter.y);
	}
	/**
	* Gets the nearest node to a point.
	* @param {ElementInput} selector The candidate nodes.
	* @param {number} x The X co-ordinate.
	* @param {number} y The Y co-ordinate.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {Element|undefined} The nearest node, if any.
	*/
	function nearestTo$1(selector, x, y, options) {
		return nearestToWithRect(selector, x, y, options)?.node;
	}
	/**
	* Gets the nearest node and the rectangle measured during the search.
	* @param {ElementInput} selector The candidate nodes.
	* @param {number} x The X co-ordinate.
	* @param {number} y The Y co-ordinate.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {{node: Element, rect: DOMRect}|undefined} The nearest match, if any.
	*/
	function nearestToWithRect(selector, x, y, { offset = false } = {}) {
		let closest;
		let bounds;
		let closestDistance = 1e400;
		for (const node of parseNodes(selector)) {
			const box = rect$1(node, { offset });
			const dx = box.left + box.width / 2 - x;
			const dy = box.top + box.height / 2 - y;
			const squared = dx * dx + dy * dy;
			if (squared < closestDistance) {
				closestDistance = squared;
				closest = node;
				bounds = box;
			}
		}
		return closest ? {
			node: closest,
			rect: bounds
		} : void 0;
	}
	/**
	* Gets the nearest node to another node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {ElementInput} otherSelector The node to compare, or a query selector string.
	* @returns {Element|undefined} The nearest element, or `undefined` if none matches.
	*/
	function nearestToNode$1(selector, otherSelector) {
		const otherCenter = center$1(otherSelector);
		if (!otherCenter) return;
		return nearestTo$1(selector, otherCenter.x, otherCenter.y);
	}
	/**
	* Gets the percentage of an X co-ordinate relative to a node's width.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {number} x The X co-ordinate.
	* @param {PercentOptions} [options] The percentage options.
	* @returns {number|undefined} The percentage, or `undefined` if no element matches.
	*/
	function percentX$1(selector, x, { offset = false, clamp = true } = {}) {
		const nodeBox = rect$1(selector, { offset });
		if (!nodeBox) return;
		const percent = (x - nodeBox.left) / nodeBox.width * 100;
		return clamp ? clampPercent(percent) : percent;
	}
	/**
	* Gets the percentage of a Y co-ordinate relative to a node's height.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {number} y The Y co-ordinate.
	* @param {PercentOptions} [options] The percentage options.
	* @returns {number|undefined} The percentage, or `undefined` if no element matches.
	*/
	function percentY$1(selector, y, { offset = false, clamp = true } = {}) {
		const nodeBox = rect$1(selector, { offset });
		if (!nodeBox) return;
		const percent = (y - nodeBox.top) / nodeBox.height * 100;
		return clamp ? clampPercent(percent) : percent;
	}
	/**
	* Gets the position of the first node relative to the Window or Document.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {Coordinates|undefined} The co-ordinates, or `undefined` if no element matches.
	*/
	function position$1(selector, { offset = false } = {}) {
		const node = parseNode(selector);
		if (!node) return;
		const result = {
			x: getDomProperty(node, "offsetLeft"),
			y: getDomProperty(node, "offsetTop")
		};
		if (offset) {
			let offsetParent = node;
			while (offsetParent = getDomProperty(offsetParent, "offsetParent")) {
				result.x += getDomProperty(offsetParent, "offsetLeft") + getDomProperty(offsetParent, "clientLeft");
				result.y += getDomProperty(offsetParent, "offsetTop") + getDomProperty(offsetParent, "clientTop");
			}
		}
		return result;
	}
	/**
	* Gets the computed bounding rectangle of the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {DOMRect|undefined} The computed bounding rectangle, or `undefined` if no element matches.
	*/
	function rect$1(selector, { offset = false } = {}) {
		const node = parseNode(selector);
		if (!node) return;
		const result = callDomMethod(node, "getBoundingClientRect");
		if (offset) {
			const window = getWindow();
			result.x += window.scrollX;
			result.y += window.scrollY;
		}
		return result;
	}
	/** @import { QueryInput } from '../helpers.js'; */
	/**
	* Gets the scroll X position of the first node.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @returns {number|undefined} The scroll X position, or `undefined` if no node matches.
	*/
	function getScrollX$1(selector) {
		const node = parseNode(selector, {
			document: true,
			window: true
		});
		if (!node) return;
		if (isWindow(node)) return node.scrollX;
		if (isDocument(node)) {
			const scrollingElement = getDomProperty(node, "scrollingElement");
			return scrollingElement ? getDomProperty(scrollingElement, "scrollLeft") : getDomProperty(node, "defaultView")?.scrollX ?? 0;
		}
		return getDomProperty(node, "scrollLeft");
	}
	/**
	* Gets the scroll Y position of the first node.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @returns {number|undefined} The scroll Y position, or `undefined` if no node matches.
	*/
	function getScrollY$1(selector) {
		const node = parseNode(selector, {
			document: true,
			window: true
		});
		if (!node) return;
		if (isWindow(node)) return node.scrollY;
		if (isDocument(node)) {
			const scrollingElement = getDomProperty(node, "scrollingElement");
			return scrollingElement ? getDomProperty(scrollingElement, "scrollTop") : getDomProperty(node, "defaultView")?.scrollY ?? 0;
		}
		return getDomProperty(node, "scrollTop");
	}
	/**
	* Scrolls each node to an X,Y position.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {number} x The scroll X position.
	* @param {number} y The scroll Y position.
	*/
	function setScroll$1(selector, x, y) {
		const nodes = parseNodes(selector, {
			document: true,
			window: true
		});
		for (const node of nodes) if (isWindow(node)) node.scroll(x, y);
		else if (isDocument(node)) {
			const scrollingElement = getDomProperty(node, "scrollingElement");
			if (scrollingElement) {
				scrollingElement.scrollLeft = x;
				scrollingElement.scrollTop = y;
			} else getDomProperty(node, "defaultView")?.scroll(x, y);
		} else {
			node.scrollLeft = x;
			node.scrollTop = y;
		}
	}
	/**
	* Scrolls each node to an X position.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {number} x The scroll X position.
	*/
	function setScrollX$1(selector, x) {
		const nodes = parseNodes(selector, {
			document: true,
			window: true
		});
		for (const node of nodes) if (isWindow(node)) node.scroll(x, node.scrollY);
		else if (isDocument(node)) {
			const scrollingElement = getDomProperty(node, "scrollingElement");
			if (scrollingElement) scrollingElement.scrollLeft = x;
			else {
				const window = getDomProperty(node, "defaultView");
				window?.scroll(x, window.scrollY);
			}
		} else node.scrollLeft = x;
	}
	/**
	* Scrolls each node to a Y position.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {number} y The scroll Y position.
	*/
	function setScrollY$1(selector, y) {
		const nodes = parseNodes(selector, {
			document: true,
			window: true
		});
		for (const node of nodes) if (isWindow(node)) node.scroll(node.scrollX, y);
		else if (isDocument(node)) {
			const scrollingElement = getDomProperty(node, "scrollingElement");
			if (scrollingElement) scrollingElement.scrollTop = y;
			else {
				const window = getDomProperty(node, "defaultView");
				window?.scroll(window.scrollX, y);
			}
		} else node.scrollTop = y;
	}
	/** @import { QueryInput } from '../helpers.js'; */
	/**
	* @typedef {object} SizeOptions
	* @property {number} [boxSize=PADDING_BOX] The box sizing to calculate.
	* @property {boolean} [outer=false] Whether to use the Window outer dimension.
	*/
	/**
	* Gets the computed height of the first node.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {SizeOptions} [options] The sizing options.
	* @returns {number|undefined} The height, or `undefined` if no node matches.
	*/
	function height$1(selector, { boxSize = 1, outer = false } = {}) {
		let node = parseNode(selector, {
			document: true,
			window: true
		});
		if (!node) return;
		if (isWindow(node)) return outer ? node.outerHeight : node.innerHeight;
		if (isDocument(node)) node = getDomProperty(node, "documentElement");
		if (boxSize >= 4) return getDomProperty(node, "scrollHeight");
		let result = getDomProperty(node, "clientHeight");
		if (boxSize <= 0) {
			result -= Number.parseInt(css$1(node, "padding-top"));
			result -= Number.parseInt(css$1(node, "padding-bottom"));
			result = Math.max(0, result);
		}
		if (boxSize >= 2) result = getDomProperty(node, "offsetHeight") ?? result + Number.parseInt(css$1(node, "border-top-width")) + Number.parseInt(css$1(node, "border-bottom-width"));
		if (boxSize >= 3) {
			result += Number.parseInt(css$1(node, "margin-top"));
			result += Number.parseInt(css$1(node, "margin-bottom"));
		}
		return result;
	}
	/**
	* Gets the computed width of the first node.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {SizeOptions} [options] The sizing options.
	* @returns {number|undefined} The width, or `undefined` if no node matches.
	*/
	function width$1(selector, { boxSize = 1, outer = false } = {}) {
		let node = parseNode(selector, {
			document: true,
			window: true
		});
		if (!node) return;
		if (isWindow(node)) return outer ? node.outerWidth : node.innerWidth;
		if (isDocument(node)) node = getDomProperty(node, "documentElement");
		if (boxSize >= 4) return getDomProperty(node, "scrollWidth");
		let result = getDomProperty(node, "clientWidth");
		if (boxSize <= 0) {
			result -= Number.parseInt(css$1(node, "padding-left"));
			result -= Number.parseInt(css$1(node, "padding-right"));
			result = Math.max(0, result);
		}
		if (boxSize >= 2) result = getDomProperty(node, "offsetWidth") ?? result + Number.parseInt(css$1(node, "border-left-width")) + Number.parseInt(css$1(node, "border-right-width"));
		if (boxSize >= 3) {
			result += Number.parseInt(css$1(node, "margin-left"));
			result += Number.parseInt(css$1(node, "margin-right"));
		}
		return result;
	}
	/**
	* Gets a cookie value.
	* @param {string} name The cookie name.
	* @returns {string|null} The cookie value, or `null` if it does not exist.
	*/
	function getCookie(name) {
		const prefix = `${name}=`;
		const cookie = getDomProperty(getContext(), "cookie").split(";").find((cookie) => cookie.trimStart().startsWith(prefix));
		if (!cookie) return null;
		return decodeURIComponent(cookie.trimStart().substring(prefix.length));
	}
	/**
	* Removes a cookie.
	* @param {string} name The cookie name.
	* @param {{path?: string, secure?: boolean}} [options] The cookie options.
	*/
	function removeCookie(name, { path = null, secure = false } = {}) {
		if (!name) return;
		let cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC`;
		if (path) cookie += `;path=${path}`;
		if (secure) cookie += ";secure";
		getContext().cookie = cookie;
	}
	/**
	* Sets a cookie value.
	* @param {string} name The cookie name.
	* @param {*} value The cookie value.
	* @param {{expires?: number, path?: string, secure?: boolean}} [options] The cookie options.
	*/
	function setCookie(name, value, { expires = null, path = null, secure = false } = {}) {
		if (!name) return;
		let cookie = `${name}=${encodeURIComponent(value)}`;
		if (expires) {
			const date = /* @__PURE__ */ new Date();
			date.setTime(date.getTime() + expires * 1e3);
			cookie += `;expires=${date.toUTCString()}`;
		}
		if (path) cookie += `;path=${path}`;
		if (secure) cookie += ";secure";
		getContext().cookie = cookie;
	}
	/** @import { EventCallback } from './event-handlers.js'; */
	/**
	* Returns a wrapped mouse drag event (optionally debounced).
	* @param {EventCallback} down The callback to execute on mousedown.
	* @param {EventCallback} move The callback to execute on mousemove.
	* @param {EventCallback} up The callback to execute on mouseup.
	* @param {{debounce?: boolean, passive?: boolean, preventDefault?: boolean, touches?: number}} [options] The mouse drag options.
	* @returns {EventCallback} The mouse drag event callback.
	*/
	function mouseDragFactory(down, move, up, { debounce: debounce$1 = true, passive = true, preventDefault = true, touches = 1 } = {}) {
		if (move && debounce$1) {
			move = debounce(move);
			if (up) up = debounce(up);
		}
		return (event) => {
			const isTouch = event.type === "touchstart";
			if (isTouch && event.touches.length !== touches) return;
			if (down && down(event) === false) return;
			if (preventDefault) event.preventDefault();
			if (!move && !up) return;
			const window = getWindow();
			const [moveEvent, upEvent] = event.type in eventLookup ? eventLookup[event.type] : eventLookup.mousedown;
			const realMove = (event) => {
				if (isTouch && event.touches.length !== touches) return;
				if (preventDefault && !passive) event.preventDefault();
				if (!move) return;
				move(event);
			};
			const realUp = (event) => {
				const isCancelled = event.type === "touchcancel";
				if (isTouch && !isCancelled && event.touches.length >= touches) return;
				if (up && up(event) === false && !isCancelled) return;
				if (preventDefault) event.preventDefault();
				removeEvent$1(window, moveEvent, realMove);
				removeEvent$1(window, upEvent, realUp);
			};
			addEvent$1(window, moveEvent, realMove, { passive });
			addEvent$1(window, upEvent, realUp);
		};
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/** @import { EventCallback } from './event-handlers.js'; */
	/**
	* Triggers a blur event on the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	*/
	function blur$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		callDomMethod(node, "blur");
	}
	/**
	* Triggers a click event on the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	*/
	function click$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		callDomMethod(node, "click");
	}
	/**
	* Triggers a focus event on the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	*/
	function focus$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		callDomMethod(node, "focus");
	}
	/**
	* Adds a function to the ready queue.
	* @param {EventCallback} callback The callback to execute.
	*/
	function ready(callback) {
		if (getDomProperty(getContext(), "readyState") !== "loading") callback();
		else getWindow().addEventListener("DOMContentLoaded", callback, { once: true });
	}
	/** @import { AnimationCallback } from '../../animation/animation.js'; */
	/** @import QuerySet from '../query-set.js'; */
	/** @import { QueuedAnimationOptions } from '../../animation/animation.js'; */
	/** @import { StopAnimationOptions } from '../../animation/animation.js'; */
	/**
	* Adds an animation to the queue for each node.
	* @param {AnimationCallback} callback The animation callback.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function animate(callback, { queueName = "default", ...options } = {}) {
		return this.queue((node) => animate$1(node, callback, options), { queueName });
	}
	/**
	* Stops all animations and clears the queue of each node.
	* @param {StopAnimationOptions} [options] The stopping options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function stop({ finish = true } = {}) {
		this.clearQueue({ queueName: null });
		stop$1(this, { finish });
		return this;
	}
	/** @import QuerySet from '../query-set.js'; */
	/** @import { QueuedAnimationOptions } from '../../animation/animation.js'; */
	/**
	* Adds a drop in animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function dropIn({ queueName = "default", ...options } = {}) {
		return this.queue((node) => dropIn$1(node, options), { queueName });
	}
	/**
	* Adds a drop out animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function dropOut({ queueName = "default", ...options } = {}) {
		return this.queue((node) => dropOut$1(node, options), { queueName });
	}
	/**
	* Adds a fade in animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function fadeIn({ queueName = "default", ...options } = {}) {
		return this.queue((node) => fadeIn$1(node, options), { queueName });
	}
	/**
	* Adds a fade out animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function fadeOut({ queueName = "default", ...options } = {}) {
		return this.queue((node) => fadeOut$1(node, options), { queueName });
	}
	/**
	* Adds a rotate in animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function rotateIn({ queueName = "default", ...options } = {}) {
		return this.queue((node) => rotateIn$1(node, options), { queueName });
	}
	/**
	* Adds a rotate out animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function rotateOut({ queueName = "default", ...options } = {}) {
		return this.queue((node) => rotateOut$1(node, options), { queueName });
	}
	/**
	* Adds a slide in animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function slideIn({ queueName = "default", ...options } = {}) {
		return this.queue((node) => slideIn$1(node, options), { queueName });
	}
	/**
	* Adds a slide out animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function slideOut({ queueName = "default", ...options } = {}) {
		return this.queue((node) => slideOut$1(node, options), { queueName });
	}
	/**
	* Adds a squeeze in animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function squeezeIn({ queueName = "default", ...options } = {}) {
		return this.queue((node) => squeezeIn$1(node, options), { queueName });
	}
	/**
	* Adds a squeeze out animation to the queue for each node.
	* @param {QueuedAnimationOptions} [options] The queued animation options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function squeezeOut({ queueName = "default", ...options } = {}) {
		return this.queue((node) => squeezeOut$1(node, options), { queueName });
	}
	/** @import { AttributeValues } from '../../attributes/attributes.js'; */
	/** @import QuerySet from '../query-set.js'; */
	/**
	* Gets attribute value(s) for the first node.
	* @param {string} [attribute] The attribute name.
	* @returns {string|null|Record<string, string|null>|undefined} The attribute value, all attributes, or `undefined` if no element matches.
	*/
	function getAttribute(attribute) {
		return getAttribute$1(this, attribute);
	}
	/**
	* Gets dataset value(s) for the first node.
	* @param {string} [key] The dataset key.
	* @returns {*|undefined} The dataset value, all dataset values, or `undefined` if no element matches.
	*/
	function getDataset$2(key) {
		return getDataset$1(this, key);
	}
	/**
	* Gets the HTML contents of the first node.
	* @returns {string|undefined} The HTML contents, or `undefined` if no element matches.
	*/
	function getHtml() {
		return getHtml$1(this);
	}
	/**
	* Gets a property value for the first node.
	* @param {string} property The property name.
	* @returns {*|undefined} The property value, or `undefined` if no element matches.
	*/
	function getProperty(property) {
		return getProperty$1(this, property);
	}
	/**
	* @returns {string[]|undefined} The first select's values in document order.
	*/
	function getSelectedValues() {
		return getSelectedValues$1(this);
	}
	/**
	* Gets the text contents of the first node.
	* @returns {string|null|undefined} The text contents, or `undefined` if no element matches.
	*/
	function getText() {
		return getText$1(this);
	}
	/**
	* Gets the value property of the first node.
	* @returns {*|undefined} The value, or `undefined` if no element matches.
	*/
	function getValue() {
		return getValue$1(this);
	}
	/**
	* Removes an attribute from each node.
	* @param {string} attribute The attribute name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function removeAttribute(attribute) {
		removeAttribute$1(this, attribute);
		return this;
	}
	/**
	* Removes a dataset value from each node.
	* @param {string} key The dataset key.
	* @returns {QuerySet} The QuerySet object.
	*/
	function removeDataset(key) {
		removeDataset$1(this, key);
		return this;
	}
	/**
	* Removes a property from each node.
	* @param {string} property The property name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function removeProperty(property) {
		removeProperty$1(this, property);
		return this;
	}
	/**
	* Sets an attribute value for each node.
	* @param {string|AttributeValues} attribute The attribute name, or an object containing attributes.
	* @param {*} [value] The attribute value.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setAttribute(attribute, value) {
		setAttribute$1(this, attribute, value);
		return this;
	}
	/**
	* Sets a dataset value for each node.
	* @param {string|Record<string, *>} key The dataset key, or an object containing dataset values.
	* @param {*} [value] The dataset value.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setDataset(key, value) {
		setDataset$1(this, key, value);
		return this;
	}
	/**
	* Sets the HTML contents of each node.
	* @param {string} html The HTML contents.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setHtml(html) {
		setHtml$1(this, html);
		return this;
	}
	/**
	* Sets a property value for each node.
	* @param {string|Record<string, *>} property The property name, or an object containing properties.
	* @param {*} [value] The property value.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setProperty(property, value) {
		setProperty$1(this, property, value);
		return this;
	}
	/**
	* @param {Array<string|number>} values The selected option values.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setSelectedValues(values) {
		setSelectedValues$1(this, values);
		return this;
	}
	/**
	* Sets the text contents of each node.
	* @param {string} text The text contents.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setText(text) {
		setText$1(this, text);
		return this;
	}
	/**
	* Sets the value property of each node.
	* @param {string} value The value.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setValue(value) {
		setValue$1(this, value);
		return this;
	}
	/** @import { QueryInput } from '../../helpers.js'; */
	/** @import QuerySet from '../query-set.js'; */
	/**
	* Clones custom data from each node to each other node.
	* @param {QueryInput} otherSelector The other node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function cloneData(otherSelector) {
		cloneData$1(this, otherSelector);
		return this;
	}
	/**
	* Gets custom data for the first node.
	* @param {string} [key] The data key.
	* @returns {*|undefined} The data value, all custom data, or `undefined` if none exists.
	*/
	function getData(key) {
		return getData$1(this, key);
	}
	/**
	* Removes custom data from each node.
	* @param {string} [key] The data key.
	* @returns {QuerySet} The QuerySet object.
	*/
	function removeData(key) {
		removeData$1(this, key);
		return this;
	}
	/**
	* Sets custom data for each node.
	* @param {string|Record<string, *>} key The data key, or an object containing data.
	* @param {*} [value] The data value.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setData(key, value) {
		setData$1(this, key, value);
		return this;
	}
	/** @import { Coordinates } from '../../attributes/position.js'; */
	/** @import { ElementInput } from '../../helpers.js'; */
	/** @import { OffsetOptions } from '../../attributes/position.js'; */
	/** @import { PercentOptions } from '../../attributes/position.js'; */
	/**
	* Gets the X,Y co-ordinates for the center of the first node.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {Coordinates|undefined} The center co-ordinates, or `undefined` if no element matches.
	*/
	function center({ offset = false } = {}) {
		return center$1(this, { offset });
	}
	/**
	* Constrains each node to a container node.
	* @param {ElementInput} container The container node, or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function constrain(container) {
		constrain$1(this, container);
		return this;
	}
	/**
	* Gets the distance of a node to an X,Y position in the Window.
	* @param {number} x The X co-ordinate.
	* @param {number} y The Y co-ordinate.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {number|undefined} The distance to the node, or `undefined` if no element matches.
	*/
	function distTo(x, y, { offset = false } = {}) {
		return distTo$1(this, x, y, { offset });
	}
	/**
	* Gets the distance between two nodes.
	* @param {ElementInput} otherSelector The node to compare, or a query selector string.
	* @returns {number|undefined} The distance between the nodes, or `undefined` if either element does not match.
	*/
	function distToNode(otherSelector) {
		return distToNode$1(this, otherSelector);
	}
	/**
	* Gets the nearest node to an X,Y position in the Window.
	* @param {number} x The X co-ordinate.
	* @param {number} y The Y co-ordinate.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {QuerySet} A new QuerySet object.
	*/
	function nearestTo(x, y, { offset = false } = {}) {
		const node = nearestTo$1(this, x, y, { offset });
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Gets the nearest node to another node.
	* @param {ElementInput} otherSelector The node to compare, or a query selector string.
	* @returns {QuerySet} A new QuerySet object.
	*/
	function nearestToNode(otherSelector) {
		const node = nearestToNode$1(this, otherSelector);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Gets the percentage of an X co-ordinate relative to a node's width.
	* @param {number} x The X co-ordinate.
	* @param {PercentOptions} [options] The percentage options.
	* @returns {number|undefined} The percentage, or `undefined` if no element matches.
	*/
	function percentX(x, { offset = false, clamp = true } = {}) {
		return percentX$1(this, x, {
			offset,
			clamp
		});
	}
	/**
	* Gets the percentage of a Y co-ordinate relative to a node's height.
	* @param {number} y The Y co-ordinate.
	* @param {PercentOptions} [options] The percentage options.
	* @returns {number|undefined} The percentage, or `undefined` if no element matches.
	*/
	function percentY(y, { offset = false, clamp = true } = {}) {
		return percentY$1(this, y, {
			offset,
			clamp
		});
	}
	/**
	* Gets the position of the first node relative to the Window or Document.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {Coordinates|undefined} The co-ordinates, or `undefined` if no element matches.
	*/
	function position({ offset = false } = {}) {
		return position$1(this, { offset });
	}
	/**
	* Gets the computed bounding rectangle of the first node.
	* @param {OffsetOptions} [options] The positioning options.
	* @returns {DOMRect|undefined} The computed bounding rectangle, or `undefined` if no element matches.
	*/
	function rect({ offset = false } = {}) {
		return rect$1(this, { offset });
	}
	/** @import QuerySet from '../query-set.js'; */
	/**
	* Gets the scroll X position of the first node.
	* @returns {number|undefined} The scroll X position, or `undefined` if no node matches.
	*/
	function getScrollX() {
		return getScrollX$1(this);
	}
	/**
	* Gets the scroll Y position of the first node.
	* @returns {number|undefined} The scroll Y position, or `undefined` if no node matches.
	*/
	function getScrollY() {
		return getScrollY$1(this);
	}
	/**
	* Scrolls each node to an X,Y position.
	* @param {number} x The scroll X position.
	* @param {number} y The scroll Y position.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setScroll(x, y) {
		setScroll$1(this, x, y);
		return this;
	}
	/**
	* Scrolls each node to an X position.
	* @param {number} x The scroll X position.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setScrollX(x) {
		setScrollX$1(this, x);
		return this;
	}
	/**
	* Scrolls each node to a Y position.
	* @param {number} y The scroll Y position.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setScrollY(y) {
		setScrollY$1(this, y);
		return this;
	}
	/** @import { SizeOptions } from '../../attributes/size.js'; */
	/**
	* Gets the computed height of the first node.
	* @param {SizeOptions} [options] The sizing options.
	* @returns {number|undefined} The height, or `undefined` if no node matches.
	*/
	function height({ boxSize = 1, outer = false } = {}) {
		return height$1(this, {
			boxSize,
			outer
		});
	}
	/**
	* Gets the computed width of the first node.
	* @param {SizeOptions} [options] The sizing options.
	* @returns {number|undefined} The width, or `undefined` if no node matches.
	*/
	function width({ boxSize = 1, outer = false } = {}) {
		return width$1(this, {
			boxSize,
			outer
		});
	}
	/** @import QuerySet from '../query-set.js'; */
	/** @import { ReleaseStyleLock } from '../../attributes/style-locks.js'; */
	/** @import { StyleValues } from '../../attributes/styles.js'; */
	/**
	* Adds classes to each node.
	* @param {...string|string[]} classes The classes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function addClass(...classes) {
		addClass$1(this, ...classes);
		return this;
	}
	/**
	* Gets computed CSS style values for the first node.
	* @param {string} [style] The CSS style name.
	* @returns {string|Record<string, string>|undefined} The CSS style value, all computed styles, or `undefined` if no element matches.
	*/
	function css(style) {
		return css$1(this, style);
	}
	/**
	* Gets style properties for the first node.
	* @param {string} [style] The style name.
	* @returns {string|Record<string, string>|undefined} The style value, all inline styles, or `undefined` if no element matches.
	*/
	function getStyle(style) {
		return getStyle$1(this, style);
	}
	/**
	* Hides each node from display.
	* @returns {QuerySet} The QuerySet object.
	*/
	function hide() {
		hide$1(this);
		return this;
	}
	/**
	* Removes classes from each node.
	* @param {...string|string[]} classes The classes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function removeClass(...classes) {
		removeClass$1(this, ...classes);
		return this;
	}
	/**
	* Removes a style property from each node.
	* @param {string} style The style name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function removeStyle(style) {
		removeStyle$1(this, style);
		return this;
	}
	/**
	* Sets style properties for each node.
	* @param {string|StyleValues} style The style name, or an object containing styles.
	* @param {string|number} [value] The style value.
	* @param {{important?: boolean}} [options] The style options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function setStyle(style, value, { important = false } = {}) {
		setStyle$1(this, style, value, { important });
		return this;
	}
	/**
	* Temporarily sets and locks one inline style property for each node.
	* @param {string} property The longhand or custom property name. Shorthands and aliases are not supported.
	* @param {string|number} value The temporary style value.
	* @param {{important?: boolean}} [options] The style options.
	* @returns {ReleaseStyleLock} A function that releases the locks, restoring the original declarations unless restore is false. Repeated calls do nothing.
	* @throws {Error} When the property or value is unsupported, an original value cannot be restored, or any matching node already has a lock for the property.
	*/
	function setStyleLock(property, value, { important = false } = {}) {
		return setStyleLock$1(this, property, value, { important });
	}
	/**
	* Displays each hidden node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function show() {
		show$1(this);
		return this;
	}
	/**
	* Toggles the visibility of each node.
	* @param {boolean} [force] Whether to show or hide. Omit to toggle the current state.
	* @returns {QuerySet} The QuerySet object.
	*/
	function toggle(force) {
		toggle$1(this, force);
		return this;
	}
	/**
	* Toggles classes for each node.
	* @param {...string|string[]} classes The classes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function toggleClass(...classes) {
		toggleClass$1(this, ...classes);
		return this;
	}
	/** @import { EventCallback } from '../../events/event-handlers.js'; */
	/** @import { EventOptions } from '../../events/event-handlers.js'; */
	/** @import { EventTargetInput } from '../../events/event-handlers.js'; */
	/** @import QuerySet from '../query-set.js'; */
	/** @import { RemoveEventOptions } from '../../events/event-handlers.js'; */
	/** @import { TriggerEventOptions } from '../../events/event-handlers.js'; */
	/**
	* Adds an event to each node.
	* @param {string} events The event names.
	* @param {EventCallback} callback The callback to execute.
	* @param {EventOptions} [options] The event options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function addEvent(events, callback, { capture = false, passive = false } = {}) {
		addEvent$1(this, events, callback, {
			capture,
			passive
		});
		return this;
	}
	/**
	* Adds a delegated event to each node.
	* @param {string} events The event names.
	* @param {string} delegate The delegate selector.
	* @param {EventCallback} callback The callback to execute.
	* @param {EventOptions} [options] The event options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function addEventDelegate(events, delegate, callback, { capture = false, passive = false } = {}) {
		addEventDelegate$1(this, events, delegate, callback, {
			capture,
			passive
		});
		return this;
	}
	/**
	* Adds a self-destructing delegated event to each node.
	* @param {string} events The event names.
	* @param {string} delegate The delegate selector.
	* @param {EventCallback} callback The callback to execute.
	* @param {EventOptions} [options] The event options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function addEventDelegateOnce(events, delegate, callback, { capture = false, passive = false } = {}) {
		addEventDelegateOnce$1(this, events, delegate, callback, {
			capture,
			passive
		});
		return this;
	}
	/**
	* Adds a self-destructing event to each node.
	* @param {string} events The event names.
	* @param {EventCallback} callback The callback to execute.
	* @param {EventOptions} [options] The event options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function addEventOnce(events, callback, { capture = false, passive = false } = {}) {
		addEventOnce$1(this, events, callback, {
			capture,
			passive
		});
		return this;
	}
	/**
	* Clones all events from each node to other nodes.
	* @param {EventTargetInput} otherSelector The other node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function cloneEvents(otherSelector) {
		cloneEvents$1(this, otherSelector);
		return this;
	}
	/**
	* Removes events from each node.
	* @param {string} [events] The event names.
	* @param {EventCallback} [callback] The callback to remove.
	* @param {RemoveEventOptions} [options] The removal options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function removeEvent(events, callback, { capture = null } = {}) {
		removeEvent$1(this, events, callback, { capture });
		return this;
	}
	/**
	* Removes delegated events from each node.
	* @param {string} [events] The event names.
	* @param {string} [delegate] The delegate selector.
	* @param {EventCallback} [callback] The callback to remove.
	* @param {RemoveEventOptions} [options] The removal options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function removeEventDelegate(events, delegate, callback, { capture = null } = {}) {
		removeEventDelegate$1(this, events, delegate, callback, { capture });
		return this;
	}
	/**
	* Triggers events on each node.
	* @param {string} events The event names.
	* @param {TriggerEventOptions} [options] The event options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function triggerEvent(events, { data = null, detail = null, bubbles = true, cancelable = true } = {}) {
		triggerEvent$1(this, events, {
			data,
			detail,
			bubbles,
			cancelable
		});
		return this;
	}
	/**
	* Triggers an event for the first node.
	* @param {string} event The event name.
	* @param {TriggerEventOptions} [options] The event options.
	* @returns {boolean|undefined} Whether the event was dispatched without cancellation, or `undefined` if no node matches.
	*/
	function triggerOne(event, { data = null, detail = null, bubbles = true, cancelable = true } = {}) {
		return triggerOne$1(this, event, {
			data,
			detail,
			bubbles,
			cancelable
		});
	}
	/** @import QuerySet from '../query-set.js'; */
	/**
	* Triggers a blur event on the first node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function blur() {
		blur$1(this);
		return this;
	}
	/**
	* Triggers a click event on the first node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function click() {
		click$1(this);
		return this;
	}
	/**
	* Triggers a focus event on the first node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function focus() {
		focus$1(this);
		return this;
	}
	/**
	* Attaches a shadow DOM tree to the first node.
	* @param {{open?: boolean}} [options] The shadow DOM options.
	* @returns {QuerySet} A new QuerySet object.
	*/
	function attachShadow({ open = true } = {}) {
		const shadow = attachShadow$1(this, { open });
		return new QuerySet(shadow ? [shadow] : []);
	}
	/** @import { CloneOptions } from '../../manipulation/manipulation.js'; */
	/** @import { NodeInput } from '../../helpers.js'; */
	/**
	* Clones each node.
	* @param {CloneOptions} [options] The cloning options.
	* @returns {QuerySet} A new QuerySet object.
	*/
	function clone(options) {
		return new QuerySet(clone$1(this, options));
	}
	/**
	* Detaches each node from the DOM.
	* @returns {QuerySet} The QuerySet object.
	*/
	function detach() {
		detach$1(this);
		return this;
	}
	/**
	* Removes all children of each node from the DOM.
	* @returns {QuerySet} The QuerySet object.
	*/
	function empty() {
		empty$1(this);
		return this;
	}
	/**
	* Removes each node from the DOM.
	* @returns {QuerySet} The QuerySet object.
	*/
	function remove() {
		remove$1(this);
		return this;
	}
	/**
	* Replaces each other node with nodes.
	* @param {NodeInput} otherSelector The input node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function replaceAll(otherSelector) {
		replaceAll$1(this, otherSelector);
		return this;
	}
	/**
	* Replaces each node with other nodes.
	* @param {NodeInput} otherSelector The input node(s), or a query selector or HTML string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function replaceWith(otherSelector) {
		replaceWith$1(this, otherSelector);
		return this;
	}
	/** @import { NodeInput } from '../helpers.js'; */
	/**
	* Preserves browser state for moves within a connected document.
	* @param {ParentNode} parent The destination.
	* @param {Node} node The node or fragment to insert.
	* @param {Node|null} reference The following sibling, or null to append.
	*/
	function insertNode(parent, node, reference) {
		if (node === reference || getDomProperty(node, "parentNode") === parent && getDomProperty(node, "nextSibling") === reference) return;
		if (getDomProperty(node, "isConnected") && getDomProperty(parent, "isConnected") && getDomProperty(node, "ownerDocument") === getDomProperty(parent, "ownerDocument") && typeof getDomProperty(parent, "moveBefore") === "function") callDomMethod(parent, "moveBefore", node, reference);
		else callDomMethod(parent, "insertBefore", node, reference);
	}
	/**
	* Inserts each other node after each node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	*/
	function after$1(selector, otherSelector) {
		const nodes = parseNodes(selector, { node: true }).filter((node) => getDomProperty(node, "parentNode"));
		const others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			html: true
		}).reverse();
		for (const [i, node] of nodes.entries()) {
			const parent = getDomProperty(node, "parentNode");
			if (!parent) continue;
			let clones;
			if (i === nodes.length - 1) clones = others;
			else clones = clone$1(others, {
				events: true,
				data: true,
				animations: true
			});
			for (const clone of clones) insertNode(parent, clone, getDomProperty(node, "nextSibling"));
		}
	}
	/**
	* Appends each other node to each node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	*/
	function append$1(selector, otherSelector) {
		const nodes = parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true
		});
		const others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			html: true
		});
		for (const [i, node] of nodes.entries()) {
			let clones;
			if (i === nodes.length - 1) clones = others;
			else clones = clone$1(others, {
				events: true,
				data: true,
				animations: true
			});
			for (const clone of clones) insertNode(node, clone, null);
		}
	}
	/**
	* Appends each node to each other node.
	* @param {NodeInput} selector The input node(s), or a query selector or HTML string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	*/
	function appendTo$1(selector, otherSelector) {
		append$1(otherSelector, selector);
	}
	/**
	* Inserts each other node before each node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	*/
	function before$1(selector, otherSelector) {
		const nodes = parseNodes(selector, { node: true }).filter((node) => getDomProperty(node, "parentNode"));
		const others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			html: true
		});
		for (const [i, node] of nodes.entries()) {
			const parent = getDomProperty(node, "parentNode");
			if (!parent) continue;
			let clones;
			if (i === nodes.length - 1) clones = others;
			else clones = clone$1(others, {
				events: true,
				data: true,
				animations: true
			});
			for (const clone of clones) insertNode(parent, clone, node);
		}
	}
	/**
	* Inserts each node after each other node.
	* @param {NodeInput} selector The input node(s), or a query selector or HTML string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	*/
	function insertAfter$1(selector, otherSelector) {
		after$1(otherSelector, selector);
	}
	/**
	* Inserts each node before each other node.
	* @param {NodeInput} selector The input node(s), or a query selector or HTML string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	*/
	function insertBefore$1(selector, otherSelector) {
		before$1(otherSelector, selector);
	}
	/**
	* Prepends each other node to each node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	*/
	function prepend$1(selector, otherSelector) {
		const nodes = parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true
		});
		const others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			html: true
		}).reverse();
		for (const [i, node] of nodes.entries()) {
			let clones;
			if (i === nodes.length - 1) clones = others;
			else clones = clone$1(others, {
				events: true,
				data: true,
				animations: true
			});
			for (const clone of clones) insertNode(node, clone, getDomProperty(node, "firstChild"));
		}
	}
	/**
	* Prepends each node to each other node.
	* @param {NodeInput} selector The input node(s), or a query selector or HTML string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	*/
	function prependTo$1(selector, otherSelector) {
		prepend$1(otherSelector, selector);
	}
	/** @import { NodeInput } from '../../helpers.js'; */
	/** @import QuerySet from '../query-set.js'; */
	/**
	* Inserts each other node after the first node.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function after(otherSelector) {
		after$1(this, otherSelector);
		return this;
	}
	/**
	* Appends each other node to the first node.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function append(otherSelector) {
		append$1(this, otherSelector);
		return this;
	}
	/**
	* Appends each node to the first other node.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function appendTo(otherSelector) {
		appendTo$1(this, otherSelector);
		return this;
	}
	/**
	* Inserts each other node before the first node.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function before(otherSelector) {
		before$1(this, otherSelector);
		return this;
	}
	/**
	* Inserts each node after the first other node.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function insertAfter(otherSelector) {
		insertAfter$1(this, otherSelector);
		return this;
	}
	/**
	* Inserts each node before the first other node.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function insertBefore(otherSelector) {
		insertBefore$1(this, otherSelector);
		return this;
	}
	/**
	* Prepends each other node to the first node.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function prepend(otherSelector) {
		prepend$1(this, otherSelector);
		return this;
	}
	/**
	* Prepends each node to the first other node.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function prependTo(otherSelector) {
		prependTo$1(this, otherSelector);
		return this;
	}
	/** @import { NodeFilterInput } from '../filters.js'; */
	/** @import { NodeInput } from '../helpers.js'; */
	/**
	* Unwraps each node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	*/
	function unwrap$1(selector, nodeFilter) {
		const nodes = parseNodes(selector, { node: true });
		nodeFilter = parseFilter(nodeFilter);
		const parents = [];
		for (const node of nodes) {
			const parent = getDomProperty(node, "parentNode");
			if (!parent || !getDomProperty(parent, "parentNode")) continue;
			if (parents.includes(parent)) continue;
			if (!nodeFilter(parent)) continue;
			parents.push(parent);
		}
		for (const parent of parents) {
			const outerParent = getDomProperty(parent, "parentNode");
			if (!outerParent) continue;
			const children = merge([], getDomProperty(parent, "childNodes"));
			for (const child of children) callDomMethod(outerParent, "insertBefore", child, parent);
		}
		remove$1(parents);
	}
	/**
	* Wraps each nodes with other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	*/
	function wrap$1(selector, otherSelector) {
		const nodes = parseNodes(selector, { node: true });
		const others = parseNodes(otherSelector, {
			fragment: true,
			html: true
		});
		for (const node of nodes) {
			const parent = getDomProperty(node, "parentNode");
			if (!parent) continue;
			const clones = clone$1(others, {
				events: true,
				data: true,
				animations: true
			});
			const firstClone = clones[0];
			const firstCloneNode = isFragment(firstClone) ? getDomProperty(firstClone, "firstElementChild") : firstClone;
			if (!firstCloneNode) continue;
			const deepest = getWrapTarget(firstCloneNode);
			for (const clone of clones) callDomMethod(parent, "insertBefore", clone, node);
			callDomMethod(deepest, "insertBefore", node, null);
		}
	}
	/**
	* Wraps all nodes with other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	*/
	function wrapAll$1(selector, otherSelector) {
		const nodes = parseNodes(selector, { node: true });
		const clones = clone$1(parseNodes(otherSelector, {
			fragment: true,
			html: true
		}), {
			events: true,
			data: true,
			animations: true
		});
		const firstNode = nodes[0];
		if (!firstNode) return;
		const parent = getDomProperty(firstNode, "parentNode");
		if (!parent) return;
		const firstClone = clones[0];
		const firstCloneNode = isFragment(firstClone) ? getDomProperty(firstClone, "firstElementChild") : firstClone;
		if (!firstCloneNode) return;
		const deepest = getWrapTarget(firstCloneNode);
		for (const clone of clones) callDomMethod(parent, "insertBefore", clone, firstNode);
		for (const node of nodes) callDomMethod(deepest, "insertBefore", node, null);
	}
	/**
	* Wraps the contents of each node with other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	*/
	function wrapInner$1(selector, otherSelector) {
		const nodes = parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		});
		const others = parseNodes(otherSelector, {
			fragment: true,
			html: true
		});
		for (const node of nodes) {
			const children = merge([], getDomProperty(node, "childNodes"));
			const clones = clone$1(others, {
				events: true,
				data: true,
				animations: true
			});
			const firstClone = clones[0];
			const firstCloneNode = isFragment(firstClone) ? getDomProperty(firstClone, "firstElementChild") : firstClone;
			if (!firstCloneNode) continue;
			const deepest = getWrapTarget(firstCloneNode);
			for (const clone of clones) callDomMethod(node, "insertBefore", clone, null);
			for (const child of children) callDomMethod(deepest, "insertBefore", child, null);
		}
	}
	/** @import { NodeFilterInput } from '../../filters.js'; */
	/** @import { NodeInput } from '../../helpers.js'; */
	/** @import QuerySet from '../query-set.js'; */
	/**
	* Unwraps each node.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function unwrap(nodeFilter) {
		unwrap$1(this, nodeFilter);
		return this;
	}
	/**
	* Wraps each nodes with other nodes.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function wrap(otherSelector) {
		wrap$1(this, otherSelector);
		return this;
	}
	/**
	* Wraps all nodes with other nodes.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function wrapAll(otherSelector) {
		wrapAll$1(this, otherSelector);
		return this;
	}
	/**
	* Wraps the contents of each node with other nodes.
	* @param {NodeInput} otherSelector The other node(s), or a query selector or HTML string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function wrapInner(otherSelector) {
		wrapInner$1(this, otherSelector);
		return this;
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/**
	* @callback QueueCallback
	* @param {Element} node The queued element.
	* @returns {*|Promise<*>} The callback result.
	*/
	/**
	* @typedef {object} QueueOptions
	* @property {string} [queueName='default'] The queue name.
	*/
	/**
	* @typedef {object} ClearQueueOptions
	* @property {string|null} [queueName='default'] The queue name. Null addresses every queue.
	*/
	/**
	* Clears the queue of each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {ClearQueueOptions} [options] The queue clearing options.
	*/
	function clearQueue$1(selector, { queueName = "default" } = {}) {
		const nodes = parseNodes(selector);
		for (const node of nodes) {
			if (!queues.has(node)) continue;
			const queue = queues.get(node);
			if (queueName !== null) queue.delete(queueName);
			if (queueName === null || !queue.size) queues.delete(node);
		}
	}
	/**
	* Runs the next callback for a single node.
	* @param {Element} node The input node.
	* @param {QueueOptions} [options] The queue options.
	*/
	function dequeue(node, { queueName = "default" } = {}) {
		const queue = queues.get(node);
		if (!queue || !queue.has(queueName)) return;
		const callbacks = queue.get(queueName);
		const next = callbacks.shift();
		if (!next) {
			queue.delete(queueName);
			if (!queue.size && queues.get(node) === queue) queues.delete(node);
			return;
		}
		Promise.resolve(next(node)).then(() => {
			if (queues.get(node) === queue && queue.get(queueName) === callbacks) dequeue(node, { queueName });
		}).catch(() => {
			if (queues.get(node) === queue && queue.get(queueName) === callbacks) {
				queue.delete(queueName);
				if (!queue.size) queues.delete(node);
			}
		});
	}
	/**
	* Queues a callback on each node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {QueueCallback} callback The callback to queue.
	* @param {QueueOptions} [options] The queue options.
	*/
	function queue$1(selector, callback, { queueName = "default" } = {}) {
		const { setTimeout } = getWindow();
		const nodes = parseNodes(selector);
		for (const node of nodes) {
			if (!queues.has(node)) queues.set(node, /* @__PURE__ */ new Map());
			const queue = queues.get(node);
			const runningQueue = queue.has(queueName);
			if (!runningQueue) queue.set(queueName, [() => new Promise((resolve) => {
				setTimeout(resolve, 1);
			})]);
			queue.get(queueName).push(callback);
			if (!runningQueue) dequeue(node, { queueName });
		}
	}
	/** @import QuerySet from '../query-set.js'; */
	/** @import { QueueCallback } from '../../queue/queue.js'; */
	/** @import { QueueOptions } from '../../queue/queue.js'; */
	/**
	* Clears the queue of each node.
	* @param {QueueOptions} [options] The queue options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function clearQueue({ queueName = "default" } = {}) {
		clearQueue$1(this, { queueName });
		return this;
	}
	/**
	* Delays execution of subsequent items in the queue for each node.
	* @param {number} duration The number of milliseconds to delay execution by.
	* @param {QueueOptions} [options] The queue options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function delay(duration, { queueName = "default" } = {}) {
		const { setTimeout } = getWindow();
		return this.queue(() => new Promise((resolve) => setTimeout(resolve, duration)), { queueName });
	}
	/**
	* Queues a callback on each node.
	* @param {QueueCallback} callback The callback to queue.
	* @param {QueueOptions} [options] The queue options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function queue(callback, { queueName = "default" } = {}) {
		queue$1(this, callback, { queueName });
		return this;
	}
	/** @import { NodeFilterInput } from '../filters.js'; */
	/** @import { NodeInput } from '../helpers.js'; */
	/**
	* Returns the first child of each node (optionally matching a filter).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node[]} The matching nodes.
	*/
	function child$1(selector, nodeFilter) {
		return children$1(selector, nodeFilter, { first: true });
	}
	/**
	* Returns all children of each node (optionally matching a filter).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {{first?: boolean, elementsOnly?: boolean}} [options] The filtering options.
	* @returns {Node[]} The matching nodes.
	*/
	function children$1(selector, nodeFilter, { first = false, elementsOnly = true } = {}) {
		nodeFilter = parseFilter(nodeFilter);
		const nodes = parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true
		});
		const results = [];
		for (const node of nodes) {
			const childNodes = elementsOnly ? merge([], getDomProperty(node, "children")) : merge([], getDomProperty(node, "childNodes"));
			for (const child of childNodes) {
				if (!nodeFilter(child)) continue;
				results.push(child);
				if (first) break;
			}
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns the closest ancestor to each node (optionally matching a filter, and before a limit).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {NodeFilterInput} [limitFilter] The limit node(s), a query selector string or custom filter function.
	* @returns {Node[]} The matching nodes.
	*/
	function closest$1(selector, nodeFilter, limitFilter) {
		return parents$1(selector, nodeFilter, limitFilter, { first: true });
	}
	/**
	* Returns the common ancestor of all nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {Node|undefined} The common ancestor, or `undefined` if it cannot be resolved.
	*/
	function commonAncestor$1(selector) {
		const nodes = parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true,
			document: true,
			window: true
		});
		if (!nodes.length) return;
		if (nodes.some((node) => !getDomProperty(node, "parentNode"))) return;
		let ancestor = getDomProperty(nodes[0], "parentNode");
		while (ancestor) {
			if (nodes.every((node) => node !== ancestor && callDomMethod(ancestor, "contains", node))) return ancestor;
			ancestor = getDomProperty(ancestor, "parentNode");
		}
	}
	/**
	* Returns all children of each node (including text and comment nodes).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {Node[]} The matching nodes.
	*/
	function contents$1(selector) {
		return children$1(selector, false, { elementsOnly: false });
	}
	/**
	* Returns the DocumentFragment of the first node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {DocumentFragment|undefined} The DocumentFragment, or `undefined` if none exists.
	*/
	function fragment$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		const content = getDomProperty(node, "content");
		if (isFragment(content)) return content;
	}
	/**
	* Returns the next sibling for each node (optionally matching a filter).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node[]} The matching nodes.
	*/
	function next$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		const nodes = parseNodes(selector, { node: true });
		const results = [];
		for (let node of nodes) {
			node = getDomProperty(node, "nextElementSibling");
			if (node && nodeFilter(node)) results.push(node);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns all next siblings for each node (optionally matching a filter, and before a limit).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {NodeFilterInput} [limitFilter] The limit node(s), a query selector string or custom filter function.
	* @param {{first?: boolean}} [options] The filtering options.
	* @returns {Node[]} The matching nodes.
	*/
	function nextAll$1(selector, nodeFilter, limitFilter, { first = false } = {}) {
		nodeFilter = parseFilter(nodeFilter);
		limitFilter = parseFilter(limitFilter, false);
		const nodes = parseNodes(selector, { node: true });
		const results = [];
		for (let node of nodes) while (node = getDomProperty(node, "nextElementSibling")) {
			if (limitFilter(node)) break;
			if (!nodeFilter(node)) continue;
			results.push(node);
			if (first) break;
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns the offset parent (relatively positioned) of the first node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {Element|null|undefined} The offset parent, or `undefined` if no node matches.
	*/
	function offsetParent$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		return getDomProperty(node, "offsetParent");
	}
	/**
	* Returns the parent of each node (optionally matching a filter).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node[]} The matching nodes.
	*/
	function parent$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		const nodes = parseNodes(selector, { node: true });
		const results = [];
		for (let node of nodes) {
			node = getDomProperty(node, "parentNode");
			if (!node) continue;
			if (!nodeFilter(node)) continue;
			results.push(node);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns all parents of each node (optionally matching a filter, and before a limit).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {NodeFilterInput} [limitFilter] The limit node(s), a query selector string or custom filter function.
	* @param {{first?: boolean}} [options] The filtering options.
	* @returns {Node[]} The matching nodes.
	*/
	function parents$1(selector, nodeFilter, limitFilter, { first = false } = {}) {
		nodeFilter = parseFilter(nodeFilter);
		limitFilter = parseFilter(limitFilter, false);
		const nodes = parseNodes(selector, { node: true });
		const results = [];
		for (let node of nodes) {
			const parents = [];
			while (node = getDomProperty(node, "parentNode")) {
				if (isDocument(node)) break;
				if (limitFilter(node)) break;
				if (!nodeFilter(node)) continue;
				parents.unshift(node);
				if (first) break;
			}
			results.push(...parents);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns the previous sibling for each node (optionally matching a filter).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node[]} The matching nodes.
	*/
	function prev$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		const nodes = parseNodes(selector, { node: true });
		const results = [];
		for (let node of nodes) {
			node = getDomProperty(node, "previousElementSibling");
			if (node && nodeFilter(node)) results.push(node);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns all previous siblings for each node (optionally matching a filter, and before a limit).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {NodeFilterInput} [limitFilter] The limit node(s), a query selector string or custom filter function.
	* @param {{first?: boolean}} [options] The filtering options.
	* @returns {Node[]} The matching nodes.
	*/
	function prevAll$1(selector, nodeFilter, limitFilter, { first = false } = {}) {
		nodeFilter = parseFilter(nodeFilter);
		limitFilter = parseFilter(limitFilter, false);
		const nodes = parseNodes(selector, { node: true });
		const results = [];
		for (let node of nodes) {
			const siblings = [];
			while (node = getDomProperty(node, "previousElementSibling")) {
				if (limitFilter(node)) break;
				if (!nodeFilter(node)) continue;
				siblings.unshift(node);
				if (first) break;
			}
			results.push(...siblings);
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/**
	* Returns the ShadowRoot of the first node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {ShadowRoot|null|undefined} The ShadowRoot, or `undefined` if no node matches.
	*/
	function shadow$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		return getDomProperty(node, "shadowRoot");
	}
	/**
	* Returns all siblings for each node (optionally matching a filter).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {{elementsOnly?: boolean}} [options] The filtering options.
	* @returns {Node[]} The matching nodes.
	*/
	function siblings$1(selector, nodeFilter, { elementsOnly = true } = {}) {
		nodeFilter = parseFilter(nodeFilter);
		const nodes = parseNodes(selector, { node: true });
		const results = [];
		for (const node of nodes) {
			const parent = getDomProperty(node, "parentNode");
			if (!parent) continue;
			const siblings = elementsOnly ? getDomProperty(parent, "children") : getDomProperty(parent, "childNodes");
			let sibling;
			for (sibling of siblings) {
				if (node === sibling) continue;
				if (!nodeFilter(sibling)) continue;
				results.push(sibling);
			}
		}
		return nodes.length > 1 && results.length > 1 ? unique(results) : results;
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/** @import { NodeFilterInput } from '../filters.js'; */
	/** @import { NodeInput } from '../helpers.js'; */
	/** @import { QueryInput } from '../helpers.js'; */
	/**
	* Returns all nodes connected to the DOM.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {Node[]} The filtered nodes.
	*/
	function connected$1(selector) {
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).filter((node) => getDomProperty(node, "isConnected"));
	}
	/**
	* Returns all nodes considered equal to any of the other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {Node[]} The filtered nodes.
	*/
	function equal$1(selector, otherSelector) {
		const others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			shadow: true
		});
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).filter((node) => others.some((other) => callDomMethod(node, "isEqualNode", other)));
	}
	/**
	* Returns all nodes matching a filter.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node[]} The filtered nodes.
	*/
	function filter$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).filter(nodeFilter);
	}
	/**
	* Returns the first node matching a filter.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node|null} The matching node, or null when none matches.
	*/
	function filterOne$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).find(nodeFilter) || null;
	}
	/**
	* Returns all "fixed" nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {Node[]} The filtered nodes.
	*/
	function fixed$1(selector) {
		return parseNodes(selector, { node: true }).filter((node) => isElement(node) && css$1(node, "position") === "fixed" || closest$1(node, (parent) => isElement(parent) && css$1(parent, "position") === "fixed").length);
	}
	/**
	* Returns all hidden nodes.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @returns {Array<Node|Window>} The filtered nodes.
	*/
	function hidden$1(selector) {
		return parseNodes(selector, {
			node: true,
			document: true,
			window: true
		}).filter((node) => {
			if (isWindow(node)) return getDomProperty(node.document, "visibilityState") !== "visible";
			if (isDocument(node)) return getDomProperty(node, "visibilityState") !== "visible";
			return !isElement(node) || callDomMethod(node, "getClientRects").length === 0;
		});
	}
	/**
	* Returns all nodes not matching a filter.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node[]} The filtered nodes.
	*/
	function not$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).filter((node, index) => !nodeFilter(node, index));
	}
	/**
	* Returns the first node not matching a filter.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node|null} The matching node, or null when none matches.
	*/
	function notOne$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).find((node, index) => !nodeFilter(node, index)) || null;
	}
	/**
	* Returns all nodes considered identical to any of the other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {Node[]} The filtered nodes.
	*/
	function same$1(selector, otherSelector) {
		const others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			shadow: true
		});
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).filter((node) => others.includes(node));
	}
	/**
	* Returns all visible nodes.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @returns {Array<Node|Window>} The filtered nodes.
	*/
	function visible$1(selector) {
		return parseNodes(selector, {
			node: true,
			document: true,
			window: true
		}).filter((node) => {
			if (isWindow(node)) return getDomProperty(node.document, "visibilityState") === "visible";
			if (isDocument(node)) return getDomProperty(node, "visibilityState") === "visible";
			return isElement(node) && callDomMethod(node, "getClientRects").length > 0;
		});
	}
	/**
	* Returns all nodes with an animation.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {Node[]} The filtered nodes.
	*/
	function withAnimation$1(selector) {
		return parseNodes(selector).filter((node) => animations.has(node));
	}
	/**
	* Returns all nodes with a specified attribute.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} attribute The attribute name.
	* @returns {Node[]} The filtered nodes.
	*/
	function withAttribute$1(selector, attribute) {
		return parseNodes(selector).filter((node) => callDomMethod(node, "hasAttribute", attribute));
	}
	/**
	* Returns all nodes with child elements.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {Node[]} The filtered nodes.
	*/
	function withChildren$1(selector) {
		return parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true
		}).filter((node) => Boolean(getDomProperty(node, "childElementCount")));
	}
	/**
	* Returns all nodes with any of the specified classes.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {...string|string[]} classes The classes.
	* @returns {Node[]} The filtered nodes.
	*/
	function withClass$1(selector, ...classes) {
		classes = parseClasses(classes);
		return parseNodes(selector).filter((node) => classes.some((className) => getDomProperty(node, "classList").contains(className)));
	}
	/**
	* Returns all nodes with a CSS animation.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {Node[]} The filtered nodes.
	*/
	function withCssAnimation$1(selector) {
		return parseNodes(selector).filter((node) => css$1(node, "animation-duration").split(",").some((duration) => Number.parseFloat(duration)));
	}
	/**
	* Returns all nodes with a CSS transition.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {Node[]} The filtered nodes.
	*/
	function withCssTransition$1(selector) {
		return parseNodes(selector).filter((node) => css$1(node, "transition-duration").split(",").some((duration) => Number.parseFloat(duration)));
	}
	/**
	* Returns all nodes with custom data.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {string} [key] The data key.
	* @returns {Array<Node|Window>} The filtered nodes.
	*/
	function withData$1(selector, key) {
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true,
			document: true,
			window: true
		}).filter((node) => {
			if (!data.has(node)) return false;
			if (!key) return true;
			const nodeData = data.get(node);
			return Object.hasOwn(nodeData, key);
		});
	}
	/**
	* Returns all nodes with a descendant matching a filter.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {Node[]} The filtered nodes.
	*/
	function withDescendant$1(selector, nodeFilter) {
		nodeFilter = parseFilterContains(nodeFilter);
		return parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true
		}).filter(nodeFilter);
	}
	/**
	* Returns all nodes with a specified property.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} property The property name.
	* @returns {Node[]} The filtered nodes.
	*/
	function withProperty$1(selector, property) {
		return parseNodes(selector).filter((node) => Object.hasOwn(node, property));
	}
	/** @import { NodeFilterInput } from '../../filters.js'; */
	/** @import { NodeInput } from '../../helpers.js'; */
	/**
	* Returns all nodes connected to the DOM.
	* @returns {QuerySet} The QuerySet object.
	*/
	function connected() {
		return new QuerySet(connected$1(this));
	}
	/**
	* Returns all nodes considered equal to any of the other nodes.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function equal(otherSelector) {
		return new QuerySet(equal$1(this, otherSelector));
	}
	/**
	* Returns all nodes matching a filter.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function filter(nodeFilter) {
		return new QuerySet(filter$1(this, nodeFilter));
	}
	/**
	* Returns the first node matching a filter.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function filterOne(nodeFilter) {
		const node = filterOne$1(this, nodeFilter);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns all "fixed" nodes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function fixed() {
		return new QuerySet(fixed$1(this));
	}
	/**
	* Returns all hidden nodes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function hidden() {
		return new QuerySet(hidden$1(this));
	}
	/**
	* Returns all nodes not matching a filter.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function not(nodeFilter) {
		return new QuerySet(not$1(this, nodeFilter));
	}
	/**
	* Returns the first node not matching a filter.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function notOne(nodeFilter) {
		const node = notOne$1(this, nodeFilter);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns all nodes considered identical to any of the other nodes.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {QuerySet} The QuerySet object.
	*/
	function same(otherSelector) {
		return new QuerySet(same$1(this, otherSelector));
	}
	/**
	* Returns all visible nodes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function visible() {
		return new QuerySet(visible$1(this));
	}
	/**
	* Returns all nodes with an animation.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withAnimation() {
		return new QuerySet(withAnimation$1(this));
	}
	/**
	* Returns all nodes with a specified attribute.
	* @param {string} attribute The attribute name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withAttribute(attribute) {
		return new QuerySet(withAttribute$1(this, attribute));
	}
	/**
	* Returns all nodes with child elements.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withChildren() {
		return new QuerySet(withChildren$1(this));
	}
	/**
	* Returns all nodes with any of the specified classes.
	* @param {...string|string[]} classes The classes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withClass(...classes) {
		return new QuerySet(withClass$1(this, ...classes));
	}
	/**
	* Returns all nodes with a CSS animation.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withCssAnimation() {
		return new QuerySet(withCssAnimation$1(this));
	}
	/**
	* Returns all nodes with a CSS transition.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withCssTransition() {
		return new QuerySet(withCssTransition$1(this));
	}
	/**
	* Returns all nodes with custom data.
	* @param {string} [key] The data key.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withData(key) {
		return new QuerySet(withData$1(this, key));
	}
	/**
	* Returns all elements with a descendant matching a filter.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withDescendant(nodeFilter) {
		return new QuerySet(withDescendant$1(this, nodeFilter));
	}
	/**
	* Returns all nodes with a specified property.
	* @param {string} property The property name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function withProperty(property) {
		return new QuerySet(withProperty$1(this, property));
	}
	/**
	* Returns all descendant nodes matching a selector.
	* @param {string} selector The query selector.
	* @returns {QuerySet} The QuerySet object.
	*/
	function find(selector) {
		return new QuerySet(find$1(selector, this));
	}
	/**
	* Returns all descendant nodes with a specific class.
	* @param {string} className The class name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function findByClass(className) {
		return new QuerySet(findByClass$1(className, this));
	}
	/**
	* Returns all descendant nodes with a specific ID.
	* @param {string} id The id.
	* @returns {QuerySet} The QuerySet object.
	*/
	function findById(id) {
		return new QuerySet(findById$1(id, this));
	}
	/**
	* Returns all descendant nodes with a specific tag.
	* @param {string} tagName The tag name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function findByTag(tagName) {
		return new QuerySet(findByTag$1(tagName, this));
	}
	/**
	* Returns a single descendant node matching a selector.
	* @param {string} selector The query selector.
	* @returns {QuerySet} The QuerySet object.
	*/
	function findOne(selector) {
		const node = findOne$1(selector, this);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns a single descendant node with a specific class.
	* @param {string} className The class name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function findOneByClass(className) {
		const node = findOneByClass$1(className, this);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns a single descendant node with a specific ID.
	* @param {string} id The id.
	* @returns {QuerySet} The QuerySet object.
	*/
	function findOneById(id) {
		const node = findOneById$1(id, this);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns a single descendant node with a specific tag.
	* @param {string} tagName The tag name.
	* @returns {QuerySet} The QuerySet object.
	*/
	function findOneByTag(tagName) {
		const node = findOneByTag$1(tagName, this);
		return new QuerySet(node ? [node] : []);
	}
	/** @import { NodeFilterInput } from '../../filters.js'; */
	/**
	* Returns the first child of each node (optionally matching a filter).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function child(nodeFilter) {
		return new QuerySet(child$1(this, nodeFilter));
	}
	/**
	* Returns all children of each node (optionally matching a filter).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {{elementsOnly?: boolean}} [options] The filtering options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function children(nodeFilter, { elementsOnly = true } = {}) {
		return new QuerySet(children$1(this, nodeFilter, { elementsOnly }));
	}
	/**
	* Returns the closest ancestor to each node (optionally matching a filter, and before a limit).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {NodeFilterInput} [limitFilter] The limit node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function closest(nodeFilter, limitFilter) {
		return new QuerySet(closest$1(this, nodeFilter, limitFilter));
	}
	/**
	* Returns the common ancestor of all nodes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function commonAncestor() {
		const node = commonAncestor$1(this);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns all children of each node (including text and comment nodes).
	* @returns {QuerySet} The QuerySet object.
	*/
	function contents() {
		return new QuerySet(contents$1(this));
	}
	/**
	* Returns the DocumentFragment of the first node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function fragment() {
		const node = fragment$1(this);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns the next sibling for each node (optionally matching a filter).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function next(nodeFilter) {
		return new QuerySet(next$1(this, nodeFilter));
	}
	/**
	* Returns all next siblings for each node (optionally matching a filter, and before a limit).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {NodeFilterInput} [limitFilter] The limit node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function nextAll(nodeFilter, limitFilter) {
		return new QuerySet(nextAll$1(this, nodeFilter, limitFilter));
	}
	/**
	* Returns the offset parent (relatively positioned) of the first node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function offsetParent() {
		const node = offsetParent$1(this);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns the parent of each node (optionally matching a filter).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function parent(nodeFilter) {
		return new QuerySet(parent$1(this, nodeFilter));
	}
	/**
	* Returns all parents of each node (optionally matching a filter, and before a limit).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {NodeFilterInput} [limitFilter] The limit node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function parents(nodeFilter, limitFilter) {
		return new QuerySet(parents$1(this, nodeFilter, limitFilter));
	}
	/**
	* Returns the previous sibling for each node (optionally matching a filter).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function prev(nodeFilter) {
		return new QuerySet(prev$1(this, nodeFilter));
	}
	/**
	* Returns all previous siblings for each node (optionally matching a filter, and before a limit).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {NodeFilterInput} [limitFilter] The limit node(s), a query selector string or custom filter function.
	* @returns {QuerySet} The QuerySet object.
	*/
	function prevAll(nodeFilter, limitFilter) {
		return new QuerySet(prevAll$1(this, nodeFilter, limitFilter));
	}
	/**
	* Returns the ShadowRoot of the first node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function shadow() {
		const node = shadow$1(this);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Returns all siblings for each node (optionally matching a filter).
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @param {{elementsOnly?: boolean}} [options] The filtering options.
	* @returns {QuerySet} The QuerySet object.
	*/
	function siblings(nodeFilter, { elementsOnly = true } = {}) {
		return new QuerySet(siblings$1(this, nodeFilter, { elementsOnly }));
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/** @import { NodeFilterInput } from '../filters.js'; */
	/** @import { NodeInput } from '../helpers.js'; */
	/** @import { QueryInput } from '../helpers.js'; */
	/**
	* Executes a command in the document context.
	* @param {string} command The command to execute.
	* @param {string} [value] The value to give the command.
	* @returns {boolean} Whether the command was executed.
	*/
	function exec(command, value = null) {
		return callDomMethod(getContext(), "execCommand", command, false, value);
	}
	/**
	* Gets the index of the first node relative to its parent.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {number|undefined} The index, or `undefined` if no node or parent matches.
	*/
	function index$1(selector) {
		const node = parseNode(selector, { node: true });
		const parent = node && getDomProperty(node, "parentNode");
		if (!parent) return;
		return merge([], getDomProperty(parent, "children")).indexOf(node);
	}
	/**
	* Gets the index of the first node matching a filter.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {number} The index.
	*/
	function indexOf$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).findIndex(nodeFilter);
	}
	/**
	* Normalizes nodes (remove empty text nodes, and join adjacent text nodes).
	* @param {NodeInput} selector The input node(s), or a query selector string.
	*/
	function normalize$1(selector) {
		const nodes = parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true,
			document: true
		});
		for (const node of nodes) callDomMethod(node, "normalize");
	}
	/**
	* Returns a serialized string containing names and values of all form nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {string} The serialized string.
	*/
	function serialize$1(selector) {
		return parseParams(serializeArray$1(selector).map(({ name, value }) => ({
			name: name.replace(/\r\n|\r|\n/g, "\r\n"),
			value: value.replace(/\r\n|\r|\n/g, "\r\n")
		})));
	}
	/**
	* Returns a serialized array containing names and values of all form nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {Array<{name: string, value: string}>} The serialized entries.
	*/
	function serializeArray$1(selector) {
		const nodes = parseNodes(selector, {
			fragment: true,
			shadow: true
		}).flatMap((node) => {
			if (isFragment(node) || isShadow(node)) return merge([], callDomMethod(node, "querySelectorAll", "input, select, textarea"));
			if (callDomMethod(node, "matches", "form")) return merge([], getDomProperty(node, "elements"));
			return [node];
		});
		const values = [];
		for (const node of nodes) {
			if (callDomMethod(node, "matches", ":not(input, select, textarea), :disabled, datalist *, input:is([type=button], [type=submit], [type=reset], [type=file], [type=image]), input:is([type=radio], [type=checkbox]):not(:checked)")) continue;
			const name = callDomMethod(node, "getAttribute", "name");
			if (!name) continue;
			if (callDomMethod(node, "matches", "select")) for (const option of node.selectedOptions) {
				if (option.matches(":disabled")) continue;
				values.push({
					name,
					value: option.value || ""
				});
			}
			else values.push({
				name,
				value: node.value || ""
			});
		}
		return values;
	}
	/**
	* Sorts nodes by their position in the document.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @returns {Array<Node|Window>} The sorted nodes.
	*/
	function sort$1(selector) {
		const { Node } = getWindow();
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true,
			document: true,
			window: true
		}).sort((node, other) => {
			if (isWindow(node)) return 1;
			if (isWindow(other)) return -1;
			if (isDocument(node)) return 1;
			if (isDocument(other)) return -1;
			if (isFragment(other)) return 1;
			if (isFragment(node)) return -1;
			const isNodeShadow = isShadow(node);
			const isOtherShadow = isShadow(other);
			if (isNodeShadow) node = node.host;
			if (isOtherShadow) other = other.host;
			const nodeConnected = getDomProperty(node, "isConnected");
			const otherConnected = getDomProperty(other, "isConnected");
			if (!nodeConnected || !otherConnected) {
				if (nodeConnected !== otherConnected) {
					if (isNodeShadow && !nodeConnected) return 1;
					if (isOtherShadow && !otherConnected) return -1;
					return nodeConnected ? 1 : -1;
				}
				if (callDomMethod(node, "getRootNode") !== callDomMethod(other, "getRootNode")) return 0;
			}
			if (node === other) return 0;
			const pos = callDomMethod(node, "compareDocumentPosition", other);
			if (pos & Node.DOCUMENT_POSITION_FOLLOWING || pos & Node.DOCUMENT_POSITION_CONTAINED_BY) return -1;
			if (pos & Node.DOCUMENT_POSITION_PRECEDING || pos & Node.DOCUMENT_POSITION_CONTAINS) return 1;
			return 0;
		});
	}
	/**
	* Returns the tag name (lowercase) of the first node.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {string|undefined} The node's lowercase tag name, or `undefined` if no element matches.
	*/
	function tagName$1(selector) {
		const node = parseNode(selector);
		if (!node) return;
		return getDomProperty(node, "tagName").toLowerCase();
	}
	/** @import { NodeInput } from '../helpers.js'; */
	/**
	* Inserts each node after the selection.
	* @param {NodeInput} selector The input node(s), or a query selector or HTML string.
	*/
	function afterSelection$1(selector) {
		const nodes = parseNodes(selector, {
			node: true,
			fragment: true,
			html: true
		}).reverse();
		const selection = getWindow().getSelection();
		if (!nodes.length || !selection.rangeCount) return;
		const range = selection.getRangeAt(0);
		selection.removeAllRanges();
		range.collapse();
		for (const node of nodes) range.insertNode(node);
	}
	/**
	* Inserts each node before the selection.
	* @param {NodeInput} selector The input node(s), or a query selector or HTML string.
	*/
	function beforeSelection$1(selector) {
		const nodes = parseNodes(selector, {
			node: true,
			fragment: true,
			html: true
		}).reverse();
		const selection = getWindow().getSelection();
		if (!nodes.length || !selection.rangeCount) return;
		const range = selection.getRangeAt(0);
		selection.removeAllRanges();
		for (const node of nodes) range.insertNode(node);
	}
	/**
	* Extracts selected nodes from the DOM.
	* @returns {Node[]} The selected nodes.
	*/
	function extractSelection() {
		const selection = getWindow().getSelection();
		if (!selection.rangeCount) return [];
		const range = selection.getRangeAt(0);
		selection.removeAllRanges();
		const fragment = range.extractContents();
		return merge([], fragment.childNodes);
	}
	/**
	* Returns all selected nodes.
	* @returns {Node[]} The selected nodes.
	*/
	function getSelection() {
		const selection = getWindow().getSelection();
		if (!selection.rangeCount) return [];
		const range = selection.getRangeAt(0);
		if (range.collapsed) return [];
		const commonAncestor = range.commonAncestorContainer;
		const nodes = merge([], getDomProperty(commonAncestor, "childNodes"));
		if (!nodes.length) return [commonAncestor];
		return nodes.filter((node) => range.intersectsNode(node));
	}
	/**
	* Creates a selection on the first node.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	*/
	function select$1(selector) {
		const node = parseNode(selector, { node: true });
		const select = node && getDomProperty(node, "select");
		if (typeof select === "function") {
			select.call(node);
			return;
		}
		const selection = getWindow().getSelection();
		if (selection.rangeCount > 0) selection.removeAllRanges();
		if (!node) return;
		const range = createRange();
		range.selectNode(node);
		selection.addRange(range);
	}
	/**
	* Creates a selection containing all of the nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	*/
	function selectAll$1(selector) {
		let nodes = sort$1(selector);
		nodes = nodes.filter((node) => !nodes.some((other) => other !== node && callDomMethod(other, "contains", node)));
		const selection = getWindow().getSelection();
		if (selection.rangeCount) selection.removeAllRanges();
		if (!nodes.length) return;
		const range = createRange();
		if (nodes.length === 1) range.selectNode(nodes.shift());
		else {
			range.setStartBefore(nodes.shift());
			range.setEndAfter(nodes.pop());
		}
		selection.addRange(range);
	}
	/**
	* Wraps selected nodes with other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector or HTML string.
	*/
	function wrapSelection$1(selector) {
		const nodes = parseNodes(selector, {
			fragment: true,
			html: true
		});
		const selection = getWindow().getSelection();
		if (!nodes.length || !selection.rangeCount) return;
		const range = selection.getRangeAt(0);
		selection.removeAllRanges();
		const deepest = getWrapTarget(nodes[0]);
		const fragment = range.extractContents();
		callDomMethod(deepest, "appendChild", fragment);
		for (const node of nodes.reverse()) range.insertNode(node);
	}
	/** @import QuerySet from '../query-set.js'; */
	/**
	* Inserts each node after the selection.
	* @returns {QuerySet} The QuerySet object.
	*/
	function afterSelection() {
		afterSelection$1(this);
		return this;
	}
	/**
	* Inserts each node before the selection.
	* @returns {QuerySet} The QuerySet object.
	*/
	function beforeSelection() {
		beforeSelection$1(this);
		return this;
	}
	/**
	* Creates a selection on the first node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function select() {
		select$1(this);
		return this;
	}
	/**
	* Creates a selection containing all of the nodes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function selectAll() {
		selectAll$1(this);
		return this;
	}
	/**
	* Wraps selected nodes with other nodes.
	* @returns {QuerySet} The QuerySet object.
	*/
	function wrapSelection() {
		wrapSelection$1(this);
		return this;
	}
	/** @import { ElementInput } from '../helpers.js'; */
	/** @import { NodeFilterInput } from '../filters.js'; */
	/** @import { NodeInput } from '../helpers.js'; */
	/** @import { QueryInput } from '../helpers.js'; */
	/**
	* Tests inclusive containment, including text nodes and detached trees.
	* @param {Node|null|undefined} parent The candidate ancestor.
	* @param {Node|null|undefined} node The candidate descendant.
	* @returns {boolean} Whether parent equals or contains node.
	*/
	function containsNode(parent, node) {
		return Boolean(parent && node) && callDomMethod(parent, "contains", node);
	}
	/**
	* Checks whether any of the nodes has an animation.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes has an animation.
	*/
	function hasAnimation$1(selector) {
		return parseNodes(selector).some((node) => animations.has(node));
	}
	/**
	* Checks whether any of the nodes has a specified attribute.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} attribute The attribute name.
	* @returns {boolean} Whether any of the nodes has the attribute.
	*/
	function hasAttribute$1(selector, attribute) {
		return parseNodes(selector).some((node) => callDomMethod(node, "hasAttribute", attribute));
	}
	/**
	* Checks whether any of the nodes has child nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes has child nodes.
	*/
	function hasChildren$1(selector) {
		return parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true
		}).some((node) => getDomProperty(node, "childElementCount"));
	}
	/**
	* Checks whether any of the nodes has any of the specified classes.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {...string|string[]} classes The classes.
	* @returns {boolean} Whether any of the nodes has any of the classes.
	*/
	function hasClass$1(selector, ...classes) {
		classes = parseClasses(classes);
		return parseNodes(selector).some((node) => classes.some((className) => getDomProperty(node, "classList").contains(className)));
	}
	/**
	* Checks whether any of the nodes has a CSS animation.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes has a CSS animation.
	*/
	function hasCssAnimation$1(selector) {
		return parseNodes(selector).some((node) => css$1(node, "animation-duration").split(",").some((duration) => Number.parseFloat(duration)));
	}
	/**
	* Checks whether any of the nodes has a CSS transition.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes has a CSS transition.
	*/
	function hasCssTransition$1(selector) {
		return parseNodes(selector).some((node) => css$1(node, "transition-duration").split(",").some((duration) => Number.parseFloat(duration)));
	}
	/**
	* Checks whether any of the nodes has custom data.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {string} [key] The data key.
	* @returns {boolean} Whether any of the nodes has custom data.
	*/
	function hasData$1(selector, key) {
		return parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true,
			window: true
		}).some((node) => {
			if (!data.has(node)) return false;
			if (!key) return true;
			const nodeData = data.get(node);
			return Object.hasOwn(nodeData, key);
		});
	}
	/**
	* Checks whether any of the nodes has the specified dataset value.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @param {string} [key] The dataset key.
	* @returns {boolean} Whether any of the nodes has the dataset value.
	*/
	function hasDataset$1(selector, key) {
		key = camelCase(key);
		return parseNodes(selector).some((node) => Object.hasOwn(getDomProperty(node, "dataset"), key));
	}
	/**
	* Checks whether any of the nodes contains a descendant matching a filter.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {boolean} Whether any of the nodes contains a descendant matching the filter.
	*/
	function hasDescendant$1(selector, nodeFilter) {
		nodeFilter = parseFilterContains(nodeFilter);
		return parseNodes(selector, {
			fragment: true,
			shadow: true,
			document: true
		}).some(nodeFilter);
	}
	/**
	* Checks whether any of the nodes has a DocumentFragment.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes has a DocumentFragment.
	*/
	function hasFragment$1(selector) {
		return parseNodes(selector).some((node) => isFragment(getDomProperty(node, "content")));
	}
	/**
	* Checks whether any of the nodes has a specified property.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @param {string} property The property name.
	* @returns {boolean} Whether any of the nodes has the property.
	*/
	function hasProperty$1(selector, property) {
		return parseNodes(selector).some((node) => Object.hasOwn(node, property));
	}
	/**
	* Checks whether any of the nodes has a ShadowRoot.
	* @param {ElementInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes has a ShadowRoot.
	*/
	function hasShadow$1(selector) {
		return parseNodes(selector).some((node) => getDomProperty(node, "shadowRoot"));
	}
	/**
	* Checks whether any of the nodes matches a filter.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {boolean} Whether any of the nodes matches the filter.
	*/
	function is$1(selector, nodeFilter) {
		nodeFilter = parseFilter(nodeFilter);
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).some(nodeFilter);
	}
	/**
	* Checks whether any of the nodes is connected to the DOM.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes is connected to the DOM.
	*/
	function isConnected$1(selector) {
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).some((node) => getDomProperty(node, "isConnected"));
	}
	/**
	* Checks whether any of the nodes is considered equal to any of the other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @param {{shallow?: boolean}} [options] The comparison options.
	* @returns {boolean} Whether any of the nodes is considered equal to any of the other nodes.
	*/
	function isEqual$1(selector, otherSelector, { shallow = false } = {}) {
		let nodes = parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		});
		let others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			shadow: true
		});
		if (shallow) {
			nodes = clone$1(nodes, { deep: false });
			others = clone$1(others, { deep: false });
		}
		return nodes.some((node) => others.some((other) => callDomMethod(node, "isEqualNode", other)));
	}
	/**
	* Checks whether any of the nodes or a parent of any of the nodes is "fixed".
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes is "fixed".
	*/
	function isFixed$1(selector) {
		return parseNodes(selector, { node: true }).some((node) => isElement(node) && css$1(node, "position") === "fixed" || closest$1(node, (parent) => isElement(parent) && css$1(parent, "position") === "fixed").length);
	}
	/**
	* Checks whether any of the nodes is hidden.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes is hidden.
	*/
	function isHidden$1(selector) {
		return parseNodes(selector, {
			node: true,
			document: true,
			window: true
		}).some((node) => {
			if (isWindow(node)) return getDomProperty(node.document, "visibilityState") !== "visible";
			if (isDocument(node)) return getDomProperty(node, "visibilityState") !== "visible";
			return !isElement(node) || callDomMethod(node, "getClientRects").length === 0;
		});
	}
	/**
	* Checks whether any of the nodes is considered identical to any of the other nodes.
	* @param {NodeInput} selector The input node(s), or a query selector string.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes is considered identical to any of the other nodes.
	*/
	function isSame$1(selector, otherSelector) {
		const others = parseNodes(otherSelector, {
			node: true,
			fragment: true,
			shadow: true
		});
		return parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true
		}).some((node) => others.includes(node));
	}
	/**
	* Checks whether any of the nodes is visible.
	* @param {QueryInput} selector The input node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes is visible.
	*/
	function isVisible$1(selector) {
		return parseNodes(selector, {
			node: true,
			document: true,
			window: true
		}).some((node) => {
			if (isWindow(node)) return getDomProperty(node.document, "visibilityState") === "visible";
			if (isDocument(node)) return getDomProperty(node, "visibilityState") === "visible";
			return isElement(node) && callDomMethod(node, "getClientRects").length > 0;
		});
	}
	/** @import { NodeFilterInput } from '../../filters.js'; */
	/** @import { NodeInput } from '../../helpers.js'; */
	/** @import QuerySet from '../query-set.js'; */
	/**
	* Checks whether any of the nodes has an animation.
	* @returns {boolean} Whether any of the nodes has an animation.
	*/
	function hasAnimation() {
		return hasAnimation$1(this);
	}
	/**
	* Checks whether any of the nodes has a specified attribute.
	* @param {string} attribute The attribute name.
	* @returns {boolean} Whether any of the nodes has the attribute.
	*/
	function hasAttribute(attribute) {
		return hasAttribute$1(this, attribute);
	}
	/**
	* Checks whether any of the nodes has child nodes.
	* @returns {boolean} Whether any of the nodes has child nodes.
	*/
	function hasChildren() {
		return hasChildren$1(this);
	}
	/**
	* Checks whether any of the nodes has any of the specified classes.
	* @param {...string|string[]} classes The classes.
	* @returns {boolean} Whether any of the nodes has any of the classes.
	*/
	function hasClass(...classes) {
		return hasClass$1(this, ...classes);
	}
	/**
	* Checks whether any of the nodes has a CSS animation.
	* @returns {boolean} Whether any of the nodes has a CSS animation.
	*/
	function hasCssAnimation() {
		return hasCssAnimation$1(this);
	}
	/**
	* Checks whether any of the nodes has a CSS transition.
	* @returns {boolean} Whether any of the nodes has a CSS transition.
	*/
	function hasCssTransition() {
		return hasCssTransition$1(this);
	}
	/**
	* Checks whether any of the nodes has custom data.
	* @param {string} [key] The data key.
	* @returns {boolean} Whether any of the nodes has custom data.
	*/
	function hasData(key) {
		return hasData$1(this, key);
	}
	/**
	* Checks whether any of the nodes has the specified dataset value.
	* @param {string} [key] The dataset key.
	* @returns {boolean} Whether any of the nodes has the dataset value.
	*/
	function hasDataset(key) {
		return hasDataset$1(this, key);
	}
	/**
	* Checks whether any of the nodes contains a descendant matching a filter.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {boolean} Whether any of the nodes contains a descendant matching the filter.
	*/
	function hasDescendant(nodeFilter) {
		return hasDescendant$1(this, nodeFilter);
	}
	/**
	* Checks whether any of the nodes has a DocumentFragment.
	* @returns {boolean} Whether any of the nodes has a DocumentFragment.
	*/
	function hasFragment() {
		return hasFragment$1(this);
	}
	/**
	* Checks whether any of the nodes has a specified property.
	* @param {string} property The property name.
	* @returns {boolean} Whether any of the nodes has the property.
	*/
	function hasProperty(property) {
		return hasProperty$1(this, property);
	}
	/**
	* Checks whether any of the nodes has a ShadowRoot.
	* @returns {boolean} Whether any of the nodes has a ShadowRoot.
	*/
	function hasShadow() {
		return hasShadow$1(this);
	}
	/**
	* Checks whether any of the nodes matches a filter.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {boolean} Whether any of the nodes matches the filter.
	*/
	function is(nodeFilter) {
		return is$1(this, nodeFilter);
	}
	/**
	* Checks whether any of the nodes is connected to the DOM.
	* @returns {boolean} Whether any of the nodes is connected to the DOM.
	*/
	function isConnected() {
		return isConnected$1(this);
	}
	/**
	* Checks whether any of the nodes is considered equal to any of the other nodes.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @param {{shallow?: boolean}} [options] The comparison options.
	* @returns {boolean} Whether any of the nodes is considered equal to any of the other nodes.
	*/
	function isEqual(otherSelector, { shallow = false } = {}) {
		return isEqual$1(this, otherSelector, { shallow });
	}
	/**
	* Checks whether any of the elements or a parent of any of the elements is "fixed".
	* @returns {boolean} Whether any of the nodes is "fixed".
	*/
	function isFixed() {
		return isFixed$1(this);
	}
	/**
	* Checks whether any of the nodes is hidden.
	* @returns {boolean} Whether any of the nodes is hidden.
	*/
	function isHidden() {
		return isHidden$1(this);
	}
	/**
	* Checks whether any of the nodes is considered identical to any of the other nodes.
	* @param {NodeInput} otherSelector The other node(s), or a query selector string.
	* @returns {boolean} Whether any of the nodes is considered identical to any of the other nodes.
	*/
	function isSame(otherSelector) {
		return isSame$1(this, otherSelector);
	}
	/**
	* Checks whether any of the nodes is visible.
	* @returns {boolean} Whether any of the nodes is visible.
	*/
	function isVisible() {
		return isVisible$1(this);
	}
	/** @import { NodeFilterInput } from '../../filters.js'; */
	/** @import { QueryContextInput } from '../../traversal/find.js'; */
	/** @import { QueryInput } from '../../helpers.js'; */
	/**
	* Merges with new nodes and sorts the results.
	* @param {QueryInput} selector The input selector.
	* @param {QueryContextInput} [context] The context to search in.
	* @returns {QuerySet} The QuerySet object.
	*/
	function add(selector, context = null) {
		const otherNodes = parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true,
			document: true,
			window: true,
			html: true,
			context: context || getContext()
		});
		return new QuerySet(sort$1(unique(merge([], this.get(), otherNodes))));
	}
	/**
	* Reduces the set of nodes to the one at the specified index.
	* @param {number} index The index of the node.
	* @returns {QuerySet} The QuerySet object.
	*/
	function eq(index) {
		const node = this.get(index);
		return new QuerySet(node ? [node] : []);
	}
	/**
	* Reduces the set of nodes to the first.
	* @returns {QuerySet} The QuerySet object.
	*/
	function first() {
		return this.eq(0);
	}
	/**
	* Gets the index of the first node relative to its parent node.
	* @returns {number|undefined} The index, or `undefined` if no node or parent matches.
	*/
	function index() {
		return index$1(this);
	}
	/**
	* Gets the index of the first node matching a filter.
	* @param {NodeFilterInput} [nodeFilter] The filter node(s), a query selector string or custom filter function.
	* @returns {number} The index.
	*/
	function indexOf(nodeFilter) {
		return indexOf$1(this, nodeFilter);
	}
	/**
	* Reduces the set of nodes to the last.
	* @returns {QuerySet} The QuerySet object.
	*/
	function last() {
		return this.eq(-1);
	}
	/**
	* Normalizes nodes (remove empty text nodes, and join adjacent text nodes).
	* @returns {QuerySet} The QuerySet object.
	*/
	function normalize() {
		normalize$1(this);
		return this;
	}
	/**
	* Returns a serialized string containing names and values of all form nodes.
	* @returns {string} The serialized string.
	*/
	function serialize() {
		return serialize$1(this);
	}
	/**
	* Returns a serialized array containing names and values of all form nodes.
	* @returns {Array<{name: string, value: string}>} The serialized entries.
	*/
	function serializeArray() {
		return serializeArray$1(this);
	}
	/**
	* Sorts nodes by their position in the document.
	* @returns {QuerySet} The QuerySet object.
	*/
	function sort() {
		return new QuerySet(sort$1(this));
	}
	/**
	* Returns the tag name (lowercase) of the first node.
	* @returns {string|undefined} The node's lowercase tag name, or `undefined` if no element matches.
	*/
	function tagName() {
		return tagName$1(this);
	}
	var methods = {
		add,
		addClass,
		addEvent,
		addEventDelegate,
		addEventDelegateOnce,
		addEventOnce,
		after,
		afterSelection,
		animate,
		append,
		appendTo,
		attachShadow,
		before,
		beforeSelection,
		blur,
		center,
		child,
		children,
		clearQueue,
		click,
		clone,
		cloneData,
		cloneEvents,
		closest,
		commonAncestor,
		connected,
		constrain,
		contents,
		css,
		delay,
		detach,
		distTo,
		distToNode,
		dropIn,
		dropOut,
		empty,
		eq,
		equal,
		fadeIn,
		fadeOut,
		filter,
		filterOne,
		find,
		findByClass,
		findById,
		findByTag,
		findOne,
		findOneByClass,
		findOneById,
		findOneByTag,
		first,
		fixed,
		focus,
		fragment,
		getAttribute,
		getData,
		getDataset: getDataset$2,
		getHtml,
		getProperty,
		getScrollX,
		getScrollY,
		getStyle,
		getSelectedValues,
		getText,
		getValue,
		hasAnimation,
		hasAttribute,
		hasChildren,
		hasClass,
		hasCssAnimation,
		hasCssTransition,
		hasData,
		hasDataset,
		hasDescendant,
		hasFragment,
		hasProperty,
		hasShadow,
		height,
		hidden,
		hide,
		index,
		indexOf,
		insertAfter,
		insertBefore,
		is,
		isConnected,
		isEqual,
		isFixed,
		isHidden,
		isSame,
		isVisible,
		last,
		nearestTo,
		nearestToNode,
		next,
		nextAll,
		normalize,
		not,
		notOne,
		offsetParent,
		parent,
		parents,
		percentX,
		percentY,
		position,
		prepend,
		prependTo,
		prev,
		prevAll,
		queue,
		rect,
		remove,
		removeAttribute,
		removeClass,
		removeData,
		removeDataset,
		removeEvent,
		removeEventDelegate,
		removeProperty,
		removeStyle,
		replaceAll,
		replaceWith,
		rotateIn,
		rotateOut,
		same,
		select,
		selectAll,
		serialize,
		serializeArray,
		setAttribute,
		setData,
		setDataset,
		setHtml,
		setProperty,
		setScroll,
		setScrollX,
		setScrollY,
		setStyle,
		setStyleLock,
		setSelectedValues,
		setText,
		setValue,
		shadow,
		show,
		siblings,
		slideIn,
		slideOut,
		sort,
		squeezeIn,
		squeezeOut,
		stop,
		tagName,
		toggle,
		toggleClass,
		triggerEvent,
		triggerOne,
		unwrap,
		visible,
		width,
		withAnimation,
		withAttribute,
		withChildren,
		withClass,
		withCssAnimation,
		withCssTransition,
		withData,
		withDescendant,
		withProperty,
		wrap,
		wrapAll,
		wrapInner,
		wrapSelection
	};
	for (const [name, method] of Object.entries(methods)) Object.defineProperty(QuerySet.prototype, name, {
		configurable: true,
		enumerable: false,
		value: method,
		writable: true
	});
	var query_set_default = QuerySet;
	/** @import { QueryContextInput } from '../traversal/find.js'; */
	/** @import { QueryInput } from '../helpers.js'; */
	/**
	* Adds a function to the ready queue or returns a QuerySet.
	* @param {(() => void)|QueryInput} selector The ready callback or input selector.
	* @param {QueryContextInput} [context] The context to search in.
	* @returns {QuerySet|undefined} A new QuerySet, or `undefined` when registering a ready callback.
	*/
	function query(selector, context = null) {
		if (isFunction(selector)) return ready(selector);
		return new query_set_default(parseNodes(selector, {
			node: true,
			fragment: true,
			shadow: true,
			document: true,
			window: true,
			html: true,
			context: context || getContext()
		}));
	}
	/**
	* Returns a QuerySet for the first node.
	* @param {QueryInput} selector The input selector.
	* @param {QueryContextInput} [context] The context to search in.
	* @returns {QuerySet} The new QuerySet object.
	*/
	function queryOne(selector, context = null) {
		const node = parseNode(selector, {
			node: true,
			fragment: true,
			shadow: true,
			document: true,
			window: true,
			html: true,
			context: context || getContext()
		});
		return new query_set_default(node ? [node] : []);
	}
	var previousDollar;
	var registeredWindow;
	/**
	* Restores the previous $ if fQuery still owns it.
	*/
	function noConflict() {
		if (registeredWindow?.$ === query) registeredWindow.$ = previousDollar;
		registeredWindow = null;
		previousDollar = void 0;
	}
	/**
	* Installs the browser aliases, preserving an existing fQuery namespace.
	*/
	function registerGlobals() {
		const window = getWindow();
		if (!("fQuery" in window)) window.fQuery = query;
		if (window.$ !== query) {
			registeredWindow = window;
			previousDollar = window.$;
			window.$ = query;
		}
	}
	/** @typedef {Record<string, *>} ScriptAttributes */
	/** @typedef {string|ScriptAttributes} ScriptSource */
	/**
	* @typedef {object} ScriptLoadOptions
	* @property {boolean} [cache=true] Whether to cache the request.
	* @property {Document} [context] The document context. Defaults to the configured context.
	*/
	/**
	* Checks whether a boolean attribute should be enabled.
	* @param {*} value The attribute value.
	* @returns {boolean} True if the attribute should be enabled.
	*/
	function isEnabled(value) {
		return value !== false && value !== null && typeof value !== "undefined";
	}
	/**
	* Applies a script attribute if it should be serialized.
	* @param {HTMLScriptElement} script The script element.
	* @param {string} key The attribute key.
	* @param {*} value The attribute value.
	*/
	function setScriptAttribute(script, key, value) {
		if (key === "async" || !isEnabled(value)) return;
		script.setAttribute(key, value === true ? "" : value);
	}
	/**
	* Loads and executes a JavaScript file.
	* @param {string|null} url The URL of the script.
	* @param {ScriptAttributes} [attributes] Additional attributes to set on the script element.
	* @param {ScriptLoadOptions} [options] The loading options.
	* @returns {Promise<void>} A promise that resolves when the script loads, or rejects on failure.
	*/
	function loadScript(url, attributes, { cache = true, context = getContext() } = {}) {
		attributes = {
			src: url,
			type: "text/javascript",
			...attributes
		};
		if (!cache) attributes.src = appendQueryString(attributes.src, "_", Date.now(), getDomProperty(context, "baseURI"));
		const script = callDomMethod(context, "createElement", "script");
		script.async = "async" in attributes ? isEnabled(attributes.async) : false;
		for (const [key, value] of Object.entries(attributes)) setScriptAttribute(script, key, value);
		getDomProperty(context, "head").appendChild(script);
		return new Promise((resolve, reject) => {
			script.onload = () => resolve();
			script.onerror = (error) => reject(error);
		});
	}
	/**
	* Loads and executes multiple JavaScript files (in order).
	* @param {ScriptSource[]} urls The script URLs or attribute objects.
	* @param {ScriptLoadOptions} [options] The loading options.
	* @returns {Promise<void[]>} A promise that resolves when every script loads, or rejects on failure.
	*/
	function loadScripts(urls, { cache = true, context = getContext() } = {}) {
		return Promise.all(urls.map((url) => isString(url) ? loadScript(url, null, {
			cache,
			context
		}) : loadScript(null, url, {
			cache,
			context
		})));
	}
	/** @typedef {Record<string, *>} StyleAttributes */
	/** @typedef {string|StyleAttributes} StyleSource */
	/**
	* @typedef {object} StyleLoadOptions
	* @property {boolean} [cache=true] Whether to cache the request.
	* @property {Document} [context] The document context. Defaults to the configured context.
	*/
	/**
	* Imports a CSS stylesheet.
	* @param {string|null} url The URL of the stylesheet.
	* @param {StyleAttributes} [attributes] Additional attributes to set on the link element.
	* @param {StyleLoadOptions} [options] The loading options.
	* @returns {Promise<void>} A promise that resolves when the stylesheet loads, or rejects on failure.
	*/
	function loadStyle(url, attributes, { cache = true, context = getContext() } = {}) {
		attributes = {
			href: url,
			rel: "stylesheet",
			...attributes
		};
		if (!cache) attributes.href = appendQueryString(attributes.href, "_", Date.now(), getDomProperty(context, "baseURI"));
		const link = callDomMethod(context, "createElement", "link");
		for (const [key, value] of Object.entries(attributes)) link.setAttribute(key, value);
		getDomProperty(context, "head").appendChild(link);
		return new Promise((resolve, reject) => {
			link.onload = () => resolve();
			link.onerror = (error) => reject(error);
		});
	}
	/**
	* Imports multiple CSS stylesheets.
	* @param {StyleSource[]} urls The stylesheet URLs or attribute objects.
	* @param {StyleLoadOptions} [options] The loading options.
	* @returns {Promise<void[]>} A promise that resolves when every stylesheet loads, or rejects on failure.
	*/
	function loadStyles(urls, { cache = true, context = getContext() } = {}) {
		return Promise.all(urls.map((url) => isString(url) ? loadStyle(url, null, {
			cache,
			context
		}) : loadStyle(null, url, {
			cache,
			context
		})));
	}
	/** @typedef {Record<string, Array<string|RegExp>>} AllowedTags */
	/**
	* Sanitizes a HTML string.
	* @param {string} html The input HTML string.
	* @param {AllowedTags} [allowedTags] The allowed tags and attributes.
	* @returns {string} The sanitized HTML string.
	*/
	function sanitize(html, allowedTags$1 = allowedTags) {
		const template = callDomMethod(getContext(), "createElement", "template");
		template.innerHTML = html;
		const fragment = template.content;
		const childNodes = merge([], fragment.children);
		for (const child of childNodes) sanitizeNode(child, allowedTags$1);
		return template.innerHTML;
	}
	/**
	* Checks whether an attribute is allowed.
	* @param {Attr} attribute The input attribute.
	* @param {Array<string|RegExp>} allowedAttributes The allowed attributes.
	* @returns {boolean} Whether the attribute is allowed.
	*/
	function isAllowedAttribute(attribute, allowedAttributes) {
		const name = attribute.nodeName.toLowerCase();
		const isAllowed = allowedAttributes.some((test) => typeof test === "string" ? test === name : test instanceof RegExp && test.test(name));
		if (!isAllowed || !uriAttributes.has(name)) return isAllowed;
		try {
			const { URL } = getWindow();
			return new URL(attribute.nodeValue, getDomProperty(getContext(), "baseURI")).protocol !== "javascript:";
		} catch {
			return false;
		}
	}
	/**
	* Sanitizes a single node.
	* @param {Element} node The input node.
	* @param {AllowedTags} [allowedTags] The allowed tags and attributes.
	*/
	function sanitizeNode(node, allowedTags$2 = allowedTags) {
		const name = getDomProperty(node, "tagName").toLowerCase();
		if (!Object.hasOwn(allowedTags$2, name)) {
			callDomMethod(node, "remove");
			return;
		}
		const allowedAttributes = [];
		if (Object.hasOwn(allowedTags$2, "*")) allowedAttributes.push(...allowedTags$2["*"]);
		allowedAttributes.push(...allowedTags$2[name]);
		const attributes = merge([], getDomProperty(node, "attributes"));
		for (const attribute of attributes) if (!isAllowedAttribute(attribute, allowedAttributes)) callDomMethod(node, "removeAttribute", attribute.nodeName);
		const content = getDomProperty(node, "content");
		const childNodes = merge([], isFragment(content) ? content.children : getDomProperty(node, "children"));
		for (const child of childNodes) sanitizeNode(child, allowedTags$2);
	}
	Object.assign(query, {
		BORDER_BOX: 2,
		CONTENT_BOX: 0,
		MARGIN_BOX: 3,
		PADDING_BOX: 1,
		SCROLL_BOX: 4,
		Animation,
		AnimationSet,
		QuerySet: query_set_default,
		addClass: addClass$1,
		addEvent: addEvent$1,
		addEventDelegate: addEventDelegate$1,
		addEventDelegateOnce: addEventDelegateOnce$1,
		addEventOnce: addEventOnce$1,
		after: after$1,
		afterSelection: afterSelection$1,
		ajax,
		animate: animate$1,
		append: append$1,
		appendTo: appendTo$1,
		attachShadow: attachShadow$1,
		before: before$1,
		beforeSelection: beforeSelection$1,
		blur: blur$1,
		center: center$1,
		child: child$1,
		children: children$1,
		clearQueue: clearQueue$1,
		click: click$1,
		clone: clone$1,
		cloneData: cloneData$1,
		cloneEvents: cloneEvents$1,
		closest: closest$1,
		commonAncestor: commonAncestor$1,
		connected: connected$1,
		constrain: constrain$1,
		containsNode,
		contents: contents$1,
		create,
		createComment,
		createFragment,
		createRange,
		createText,
		css: css$1,
		debounce,
		delete: _delete,
		detach: detach$1,
		distTo: distTo$1,
		distToNode: distToNode$1,
		dropIn: dropIn$1,
		dropOut: dropOut$1,
		empty: empty$1,
		equal: equal$1,
		exec,
		extractSelection,
		fadeIn: fadeIn$1,
		fadeOut: fadeOut$1,
		filter: filter$1,
		filterOne: filterOne$1,
		find: find$1,
		findByClass: findByClass$1,
		findById: findById$1,
		findByTag: findByTag$1,
		findOne: findOne$1,
		findOneByClass: findOneByClass$1,
		findOneById: findOneById$1,
		findOneByTag: findOneByTag$1,
		fixed: fixed$1,
		focus: focus$1,
		fragment: fragment$1,
		get,
		getAjaxDefaults,
		getAnimationDefaults,
		getAttribute: getAttribute$1,
		getContext,
		getCookie,
		getData: getData$1,
		getDataset: getDataset$1,
		getHtml: getHtml$1,
		getProperty: getProperty$1,
		getScrollX: getScrollX$1,
		getScrollY: getScrollY$1,
		getSelection,
		getStyle: getStyle$1,
		getSelectedValues: getSelectedValues$1,
		getText: getText$1,
		getValue: getValue$1,
		getWindow,
		hasAnimation: hasAnimation$1,
		hasAttribute: hasAttribute$1,
		hasCssAnimation: hasCssAnimation$1,
		hasCssTransition: hasCssTransition$1,
		hasChildren: hasChildren$1,
		hasClass: hasClass$1,
		hasData: hasData$1,
		hasDataset: hasDataset$1,
		hasDescendant: hasDescendant$1,
		hasFragment: hasFragment$1,
		hasProperty: hasProperty$1,
		hasShadow: hasShadow$1,
		height: height$1,
		hidden: hidden$1,
		hide: hide$1,
		index: index$1,
		indexOf: indexOf$1,
		insertAfter: insertAfter$1,
		insertBefore: insertBefore$1,
		is: is$1,
		isConnected: isConnected$1,
		isEqual: isEqual$1,
		isFixed: isFixed$1,
		isHidden: isHidden$1,
		isSame: isSame$1,
		isVisible: isVisible$1,
		loadScript,
		loadScripts,
		loadStyle,
		loadStyles,
		mouseDragFactory,
		nearestTo: nearestTo$1,
		nearestToNode: nearestToNode$1,
		nearestToWithRect,
		next: next$1,
		nextAll: nextAll$1,
		noConflict,
		normalize: normalize$1,
		not: not$1,
		notOne: notOne$1,
		offsetParent: offsetParent$1,
		parent: parent$1,
		parents: parents$1,
		parseDocument,
		parseFormData,
		parseHtml,
		parseParams,
		patch,
		percentX: percentX$1,
		percentY: percentY$1,
		position: position$1,
		post,
		prepend: prepend$1,
		prependTo: prependTo$1,
		prev: prev$1,
		prevAll: prevAll$1,
		put,
		query,
		queryOne,
		queue: queue$1,
		ready,
		rect: rect$1,
		registerGlobals,
		remove: remove$1,
		removeAttribute: removeAttribute$1,
		removeClass: removeClass$1,
		removeCookie,
		removeData: removeData$1,
		removeDataset: removeDataset$1,
		removeEvent: removeEvent$1,
		removeEventDelegate: removeEventDelegate$1,
		removeProperty: removeProperty$1,
		removeStyle: removeStyle$1,
		replaceAll: replaceAll$1,
		replaceWith: replaceWith$1,
		rotateIn: rotateIn$1,
		rotateOut: rotateOut$1,
		same: same$1,
		sanitize,
		select: select$1,
		selectAll: selectAll$1,
		serialize: serialize$1,
		serializeArray: serializeArray$1,
		setAjaxDefaults,
		setAnimationDefaults,
		setAttribute: setAttribute$1,
		setContext,
		setCookie,
		setData: setData$1,
		setDataset: setDataset$1,
		setHtml: setHtml$1,
		setProperty: setProperty$1,
		setScroll: setScroll$1,
		setScrollX: setScrollX$1,
		setScrollY: setScrollY$1,
		setStyle: setStyle$1,
		setStyleLock: setStyleLock$1,
		setSelectedValues: setSelectedValues$1,
		setText: setText$1,
		setValue: setValue$1,
		setWindow,
		shadow: shadow$1,
		show: show$1,
		siblings: siblings$1,
		slideIn: slideIn$1,
		slideOut: slideOut$1,
		sort: sort$1,
		squeezeIn: squeezeIn$1,
		squeezeOut: squeezeOut$1,
		stop: stop$1,
		tagName: tagName$1,
		toggle: toggle$1,
		toggleClass: toggleClass$1,
		triggerEvent: triggerEvent$1,
		triggerOne: triggerOne$1,
		unwrap: unwrap$1,
		useTimeout,
		visible: visible$1,
		width: width$1,
		withAnimation: withAnimation$1,
		withAttribute: withAttribute$1,
		withCssAnimation: withCssAnimation$1,
		withCssTransition: withCssTransition$1,
		withChildren: withChildren$1,
		withClass: withClass$1,
		withData: withData$1,
		withDescendant: withDescendant$1,
		withProperty: withProperty$1,
		wrap: wrap$1,
		wrapAll: wrapAll$1,
		wrapInner: wrapInner$1,
		wrapSelection: wrapSelection$1
	});
	for (const [key, value] of Object.entries(frost_core_esm_exports)) query[`_${key}`] = value;
	var fquery_default = query;
	/**
	* Initializes the DOM context without installing browser globals.
	* @param {Window} window The window to use.
	* @param {Document} [document] The document context.
	* @returns {typeof $} The configured query function.
	*/
	function initialize(window, document) {
		setWindow(window);
		setContext(document || window.document);
		return fquery_default;
	}
	var src_default = isWindow(globalThis) ? initialize(globalThis) : initialize;

// src/js/globals.js
	var document = src_default.getContext();
	var window$1 = src_default.getWindow();

// src/js/helpers/component.js
/** @import BaseComponent from '../base-component.js'; */
	/**
	* Associates a floating description with a trigger while preserving other IDs.
	* @param {HTMLElement} trigger The element being described.
	* @param {HTMLElement} panel The description element.
	* @param {string} prefix The component name.
	* @returns {{refresh: () => void, release: () => void}} Restores or removes just this panel's ID.
	*/
	function describeWith(trigger, panel, prefix) {
		const id = generateId(prefix);
		src_default.setAttribute(panel, { id });
		const sync = (visible) => {
			const ids = (src_default.getAttribute(trigger, "aria-describedby") || "").split(/\s+/).filter(Boolean);
			if (ids.includes(id) === visible) return;
			const next = visible ? [...ids, id] : ids.filter((value) => value !== id);
			if (next.length) src_default.setAttribute(trigger, { "aria-describedby": next.join(" ") });
			else src_default.removeAttribute(trigger, "aria-describedby");
		};
		sync(true);
		return {
			refresh: () => sync(true),
			release: () => sync(false)
		};
	}
	/**
	* Generates a unique component element ID.
	* @param {string} prefix The ID prefix.
	* @returns {string} The unique ID.
	*/
	function generateId(prefix) {
		while (true) {
			const id = `${prefix}-${src_default._randomString(5)}`;
			if (src_default.findOneById(id)) continue;
			return id;
		}
	}
	/**
	* Gets normalized UI data attributes from an element.
	* @param {HTMLElement} node The input node.
	* @returns {Record<string, *>} The normalized data.
	*/
	function getDataset(node) {
		const dataset = src_default.getDataset(node);
		return Object.fromEntries(Object.entries(dataset).filter(([key]) => /^ui[A-Z]/.test(key)).map(([key, value]) => [key.slice(2, 3).toLowerCase() + key.slice(3), value]));
	}
	/**
	* Registers a UI component and its QuerySet method.
	* @param {string} key The component key.
	* @param {typeof BaseComponent} component The component class.
	*/
	function initComponent(key, component) {
		component.DATA_KEY = key;
		component.REMOVE_EVENT = `remove.ui.${key}`;
		Object.defineProperty(src_default.QuerySet.prototype, key, {
			configurable: true,
			enumerable: false,
			value(a, ...args) {
				let settings;
				let method;
				let firstResult;
				if (src_default._isObject(a)) settings = a;
				else if (src_default._isString(a)) method = a;
				for (const [index, node] of this.get().entries()) {
					if (!src_default._isElement(node)) continue;
					const instance = method === "dispose" ? component.getInstance(node) : component.init(node, settings);
					const result = method ? instance?.[method](...args) : instance;
					if (index === 0) firstResult = result;
				}
				return firstResult;
			},
			writable: true
		});
	}

// src/js/helpers/target.js
/**
	* Resolves a target element from a control.
	* @param {HTMLElement} node The input node.
	* @param {string} [closestSelector] The fallback closest selector.
	* @returns {HTMLElement} The target node.
	* @throws {Error} If no target can be resolved.
	*/
	function getTarget(node, closestSelector) {
		const selector = getTargetSelector(node);
		let target;
		if (selector && selector !== "#") target = src_default.findOne(selector);
		else if (closestSelector) target = src_default.closest(node, closestSelector).shift();
		if (!target) throw new Error("Target not found");
		return target;
	}
	/**
	* Gets the target selector declared by a control.
	* @param {HTMLElement} node The input node.
	* @returns {string|null} The target selector, or `null` if none is declared.
	*/
	function getTargetSelector(node) {
		return src_default.getDataset(node, "uiTarget") || src_default.getAttribute(node, "href");
	}

// src/js/base-component.js
/** @import { EventCallback, EventOptions, EventTargetInput } from '@fr0st/query/src/events/event-handlers.js'; */
	/** @typedef {Record<string, *>} ComponentOptions */
	/**
	* Merges component options, cloning arrays instead of merging their entries.
	* @param {...ComponentOptions} sources The option sources in precedence order.
	* @returns {ComponentOptions} The merged options.
	*/
	function mergeOptions(...sources) {
		let options = {};
		for (const source of sources) {
			if (source == null) continue;
			options = {
				...options,
				...Object.fromEntries(Object.entries(source).map(([key, value]) => {
					if (Array.isArray(value)) value = src_default._extend([], value);
					else if (src_default._isPlainObject(value)) value = mergeOptions(src_default._isPlainObject(options[key]) ? options[key] : {}, value);
					return [key, value];
				}))
			};
		}
		return options;
	}
	/**
	* Provides shared initialization, option handling, and disposal for UI components.
	* @template {ComponentOptions} [Options=ComponentOptions]
	*/
	var BaseComponent = class {
		#cleanups = [];
		#node = null;
		#options = null;
		#resetTimers = null;
		/**
		* Looks up this component on an element without initializing it.
		* @param {HTMLElement|null} node The input node.
		* @returns {BaseComponent|null} The current instance, if any.
		*/
		static getInstance(node) {
			if (!src_default._isElement(node)) return null;
			const instance = src_default.getData(node, this.DATA_KEY);
			return instance instanceof this && instance.node === node ? instance : null;
		}
		/**
		* Retrieves or creates the component on an element.
		* @param {HTMLElement} node The input node.
		* @param {...*} args The constructor arguments.
		* @returns {BaseComponent} The existing or newly created component.
		*/
		static init(node, ...args) {
			return this.getInstance(node) ?? new this(node, ...args);
		}
		/**
		* Creates a BaseComponent.
		* @param {HTMLElement} node The input node.
		* @param {Options} [options] The component options.
		*/
		constructor(node, options) {
			if (!src_default._isElement(node)) throw new TypeError("Component must be created on an element.");
			this.#node = node;
			this.#options = Object.freeze(mergeOptions(this.constructor.defaults, getDataset(this.#node), options));
			this.listen(this.#node, this.constructor.REMOVE_EVENT, () => {
				this.dispose();
			});
			src_default.setData(this.#node, { [this.constructor.DATA_KEY]: this });
		}
		/**
		* Gets the component node.
		* @returns {HTMLElement|null} The component node, or `null` after disposal.
		*/
		get node() {
			return this.#node;
		}
		/**
		* Gets the component options.
		* @returns {Readonly<Options>|null} The component options, or `null` after disposal.
		*/
		get options() {
			return this.#options;
		}
		/**
		* Reads native values after the browser completes a reset and all listeners can cancel it.
		* @param {Event} event The form reset event.
		* @param {() => void} callback Synchronizes the control after an accepted reset.
		*/
		afterFormReset(event, callback) {
			this.#resetTimers ??= /* @__PURE__ */ new Set();
			const timer = window$1.setTimeout(() => {
				this.#resetTimers.delete(timer);
				if (this.#node && !event.defaultPrevented) callback();
			}, 0);
			this.#resetTimers.add(timer);
		}
		/**
		* Releases the resources owned by the component.
		*/
		dispose() {
			if (!this.#node) return;
			for (const cleanup of this.#cleanups) cleanup();
			this.#cleanups = [];
			if (this.#resetTimers) {
				for (const timer of this.#resetTimers) window$1.clearTimeout(timer);
				this.#resetTimers.clear();
			}
			if (this.constructor.getInstance(this.#node) === this) src_default.removeData(this.#node, this.constructor.DATA_KEY);
			this.#node = null;
			this.#options = null;
		}
		/**
		* Hides the native field while a control supplies its own focus target.
		* @param {string} hideClass The control's visually hidden class.
		* @returns {string|null} The original tabindex to transfer to the replacement control.
		*/
		hideNativeControl(hideClass) {
			const node = this.node;
			const hidden = src_default.hasClass(node, hideClass);
			const tabIndex = src_default.getAttribute(node, "tabindex");
			const ariaHidden = src_default.getAttribute(node, "aria-hidden");
			this.#cleanups.push(() => {
				if (hidden) src_default.addClass(node, hideClass);
				else src_default.removeClass(node, hideClass);
				for (const [name, value] of [["tabindex", tabIndex], ["aria-hidden", ariaHidden]]) if (value === null) src_default.removeAttribute(node, name);
				else src_default.setAttribute(node, { [name]: value });
			});
			src_default.addClass(node, hideClass);
			src_default.setAttribute(node, {
				"tabindex": -1,
				"aria-hidden": true
			});
			return tabIndex;
		}
		/**
		* Adds listeners owned by the component and removed during disposal.
		* @param {EventTargetInput} selector The input node(s), or a query selector string.
		* @param {string} events The event names.
		* @param {EventCallback} callback The callback to execute.
		* @param {EventOptions} [options] The event options.
		*/
		listen(selector, events, callback, options = {}) {
			if (!this.#node) return;
			const nodes = [...src_default(selector).get()];
			const listener = (event) => callback(event);
			const { capture = false, delegate = null } = options;
			this.#cleanups.push(() => {
				src_default.removeEvent(nodes, events, listener, {
					capture,
					delegate
				});
			});
			src_default.addEvent(nodes, events, listener, options);
		}
		/**
		* Follows the control's current form, including explicit form associations.
		* @param {(event: Event) => void} callback Handles the reset before the native values change.
		*/
		listenFormReset(callback) {
			const root = src_default._callDomMethod(this.node, "getRootNode");
			const form = src_default.getProperty(this.node, "form");
			const targets = /* @__PURE__ */ new Set([this.node.ownerDocument, root]);
			if (form) targets.add(form);
			this.listen([...targets], `reset.ui.${this.constructor.DATA_KEY}`, (event) => {
				if (event.target !== src_default.getProperty(this.node, "form")) return;
				const currentRoot = src_default._callDomMethod(event.target, "getRootNode");
				if (event.currentTarget === (targets.has(currentRoot) ? currentRoot : form)) callback(event);
			}, { capture: true });
		}
	};

// src/js/helpers/transition.js
	var FALLBACK_PADDING = 50;
	var supportsStartingStyle = typeof window$1.CSSStartingStyleRule === "function";
	/**
	* Fades in a component without animating markup that starts visible.
	* @template {Record<string, *>} [Data=Record<string, *>]
	* @param {HTMLElement} node The component to show.
	* @param {Data} [data={}] Additional data to include in the transition result.
	* @returns {Promise<Data & {completed: boolean, node: HTMLElement}>} The transition result.
	*/
	function showWithFade(node, data = {}) {
		if (!supportsStartingStyle) {
			src_default.css(node, "opacity");
			src_default.addClass(node, "show");
			return waitForTransition(node, ["opacity"], data);
		}
		src_default.addClass(node, "show ui-entering");
		const transition = waitForTransition(node, ["opacity"], data);
		src_default.removeClass(node, "ui-entering");
		return transition;
	}
	/**
	* Waits for an element's CSS transitions to finish or be canceled.
	* @template {Record<string, *>} [Data=Record<string, *>]
	* @param {HTMLElement} node The transitioning node.
	* @param {string[]} [properties=[]] The transition properties to wait for.
	* @param {Data} [data={}] Additional data to include in the transition result.
	* @returns {Promise<Data & {completed: boolean, node: HTMLElement}>} The transition result.
	*/
	function waitForTransition(node, properties = [], data = {}) {
		const transitions = node.getAnimations().filter((animation) => animation instanceof window$1.CSSTransition && (!properties.length || properties.includes(animation.transitionProperty)));
		const result = (completed) => ({
			...data,
			completed,
			node
		});
		if (!transitions.length) return Promise.resolve(result(true));
		const endTime = Math.max(...transitions.map((transition) => {
			const transitionEndTime = transition.effect?.getComputedTiming().endTime;
			return Number.isFinite(transitionEndTime) ? transitionEndTime : 0;
		}));
		let fallback;
		const settled = Promise.allSettled(transitions.map((transition) => transition.finished)).then((results) => {
			window$1.clearTimeout(fallback);
			return results.every((transitionResult) => transitionResult.status === "fulfilled");
		});
		const timedOut = new Promise((resolve) => {
			fallback = window$1.setTimeout(() => resolve(false), endTime + FALLBACK_PADDING);
		});
		return Promise.race([settled, timedOut]).then(result);
	}

// src/js/alert/alert.js
/**
	* Controls a dismissible alert element.
	*/
	var Alert = class extends BaseComponent {
		#transitioning;
		/**
		* Closes the alert.
		*/
		close() {
			if (this.#transitioning || !src_default.triggerOne(this.node, "close.ui.alert")) return;
			this.#transitioning = true;
			src_default.css(this.node, "opacity");
			src_default.removeClass(this.node, "show");
			waitForTransition(this.node, ["opacity"]).then(({ node }) => {
				src_default.detach(node);
				src_default.triggerEvent(node, "closed.ui.alert");
				src_default.remove(node);
				this.#transitioning = false;
			});
		}
	};

// src/js/alert/index.js
	initComponent("alert", Alert);
	src_default.addEventDelegate(document, "click.ui.alert", "[data-ui-dismiss=\"alert\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".alert");
		Alert.init(target).close();
	});
	var alert_default = Alert;

// src/js/button/button.js
/**
	* Controls the pressed state of a toggle button.
	*/
	var Button = class extends BaseComponent {
		/**
		* Toggles the button state.
		*/
		toggle() {
			src_default.toggleClass(this.node, "active");
			const active = src_default.hasClass(this.node, "active");
			src_default.setAttribute(this.node, { "aria-pressed": active });
		}
	};

// src/js/button/index.js
	initComponent("button", Button);
	src_default.addEventDelegate(document, "click.ui.button keydown.ui.button", "[data-ui-toggle=\"button\"]", (event) => {
		if (event.code && event.code !== "Space") return;
		event.preventDefault();
		Button.init(event.currentTarget).toggle();
	});
	var button_default = Button;

// src/js/helpers/pointer.js
/**
	* @typedef {object} Coordinates
	* @property {number} x The X coordinate.
	* @property {number} y The Y coordinate.
	*/
	/**
	* Gets page coordinates from a mouse or touch event.
	* @param {MouseEvent|TouchEvent} event The input event.
	* @returns {Coordinates} The page coordinates.
	*/
	function getPosition(event) {
		if ("touches" in event && event.touches.length) return {
			x: event.touches[0].pageX,
			y: event.touches[0].pageY
		};
		return {
			x: event.pageX,
			y: event.pageY
		};
	}
	/**
	* Gets page coordinates for every active touch.
	* @param {TouchEvent} event The touch event.
	* @returns {Coordinates[]} The active touch coordinates.
	*/
	function getTouchPositions(event) {
		return Array.from(event.touches).map((touch) => ({
			x: touch.pageX,
			y: touch.pageY
		}));
	}

// src/js/carousel/helpers.js
/** @import { CarouselDirection, PhysicalDirection } from './carousel.js'; */
	/**
	* Gets the transition direction for an item change.
	* @param {number} offset The direction offset.
	* @param {number} oldIndex The old item index.
	* @param {number} newIndex The new item index.
	* @returns {CarouselDirection} The transition direction.
	*/
	function getDirection(offset, oldIndex, newIndex) {
		if (offset === -1 || offset === 0 && newIndex < oldIndex) return "prev";
		return "next";
	}
	/**
	* Gets the boundary offset for an item index.
	* @param {number} index The index.
	* @param {number} totalItems The total number of items.
	* @returns {-1|0|1} The boundary offset.
	*/
	function getDirOffset(index, totalItems) {
		if (index < 0) return -1;
		if (index > totalItems - 1) return 1;
		return 0;
	}
	/**
	* Normalizes an item index to the available range.
	* @param {number} index The item index.
	* @param {number} totalItems The total number of items.
	* @returns {number} The normalized item index.
	*/
	function getIndex(index, totalItems) {
		index %= totalItems;
		if (index < 0) return totalItems + index;
		return index;
	}
	/**
	* Resolves a carousel direction to a physical direction.
	* @param {CarouselDirection} direction The carousel direction.
	* @param {boolean} rtl Whether the inline direction is right-to-left.
	* @returns {PhysicalDirection} The physical direction.
	*/
	function getPhysicalDirection(direction, rtl) {
		if (direction === "prev") return rtl ? "right" : "left";
		return rtl ? "left" : "right";
	}
	/**
	* Gets the entering and exiting classes for a slide direction.
	* @param {CarouselDirection} direction The slide direction.
	* @returns {{enter: string, exit: string}} The transition classes.
	*/
	function getTransitionClasses(direction) {
		switch (direction) {
			case "prev": return {
				enter: "carousel-item-prev",
				exit: "carousel-item-next"
			};
			case "next": return {
				enter: "carousel-item-next",
				exit: "carousel-item-prev"
			};
		}
	}
	/**
	* Updates the active carousel indicator.
	* @param {HTMLElement} carousel The carousel node.
	* @param {number} index The active item index.
	*/
	function updateIndicators(carousel, index) {
		const oldIndicator = src_default.find(".active[data-ui-slide-to]", carousel);
		const newIndicator = src_default.find("[data-ui-slide-to=\"" + index + "\"]", carousel);
		src_default.removeClass(oldIndicator, "active");
		src_default.addClass(newIndicator, "active");
	}

// src/js/carousel/carousel.js
/** @typedef {'prev'|'next'} CarouselDirection */
	/** @typedef {'left'|'right'} PhysicalDirection */
	/**
	* @typedef {object} CarouselOptions
	* @property {number} [interval=5000] The cycle interval in milliseconds.
	* @property {boolean} [keyboard=true] Whether to support keyboard navigation.
	* @property {false|'carousel'} [ride=false] Whether to cycle automatically.
	* @property {boolean} [pause=true] Whether to pause while hovered.
	* @property {boolean} [wrap=true] Whether navigation wraps at either end.
	* @property {boolean} [swipe=true] Whether to support pointer and touch swiping.
	*/
	/**
	* @typedef {object} CarouselUpdateOptions
	* @property {CarouselDirection} direction The transition direction.
	* @property {boolean} [dragging=false] Whether the position is being updated by a drag.
	*/
	/**
	* Controls an animated carousel.
	* @augments {BaseComponent<CarouselOptions>}
	*/
	var Carousel = class extends BaseComponent {
		/** @type {CarouselOptions} */
		static defaults = {
			interval: 5e3,
			keyboard: true,
			ride: false,
			pause: true,
			wrap: true,
			swipe: true
		};
		#index;
		#items = null;
		#mousePaused;
		#paused;
		#releaseTransitionScale = null;
		#rtl;
		#sliding;
		#styleLocks = /* @__PURE__ */ new Map();
		#timer = null;
		/**
		* Creates a Carousel.
		* @param {HTMLElement} node The input node.
		* @param {CarouselOptions} [options] The carousel options.
		*/
		constructor(node, options) {
			super(node, options);
			try {
				this.#rtl = src_default.css(this.node, "direction") === "rtl";
				this.#items = src_default.find(".carousel-item", this.node);
				this.#index = this.#items.findIndex((item) => src_default.hasClass(item, "active"));
				this.#sliding = false;
				this.#events();
				if (this.options.ride === "carousel") this.#setTimer();
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/**
		* Resumes automatic cycling and advances when the document is visible.
		*/
		cycle() {
			this.#paused = false;
			if (!src_default.isHidden(document)) this.slide(1);
			else this.#setTimer();
		}
		/** @inheritdoc */
		dispose() {
			if (!this.node) return;
			if (this.#sliding) updateIndicators(this.node, this.#index);
			this.#resetDrag();
			src_default.removeClass(this.#items, "carousel-item-next carousel-item-prev");
			this.#clearTimer();
			this.#items = null;
			super.dispose();
		}
		/**
		* Shows the next carousel item.
		*/
		next() {
			this.slide();
		}
		/**
		* Stops automatic carousel cycling.
		*/
		pause() {
			this.#clearTimer();
			this.#paused = true;
		}
		/**
		* Shows the previous carousel item.
		*/
		prev() {
			this.slide(-1);
		}
		/**
		* Shows a carousel item by index.
		* @param {number|string} index The item index to show.
		*/
		show(index) {
			this.#show(index);
		}
		/**
		* Moves by a relative number of carousel items.
		* @param {number} [direction=1] The relative item offset.
		*/
		slide(direction = 1) {
			this.show(this.#index + direction);
		}
		/**
		* Clears the cycle timer without changing the explicit pause state.
		*/
		#clearTimer() {
			clearTimeout(this.#timer);
			this.#timer = null;
		}
		/**
		* Attaches carousel interaction handlers.
		*/
		#events() {
			if (this.options.keyboard) {
				const previousKey = this.#rtl ? "ArrowRight" : "ArrowLeft";
				this.listen(this.node, "keydown.ui.carousel", (event) => {
					const target = event.target;
					if (src_default.is(target, "input, select")) return;
					if (!["ArrowLeft", "ArrowRight"].includes(event.code)) return;
					event.preventDefault();
					if (event.code === previousKey) this.prev();
					else this.next();
				});
			}
			if (this.options.pause) {
				this.listen(this.node, "mouseenter.ui.carousel", () => {
					this.#clearTimer();
					this.#mousePaused = true;
				});
				this.listen(this.node, "mouseleave.ui.carousel", () => {
					this.#mousePaused = false;
					this.#setTimer();
				});
			}
			if (this.options.swipe && this.#items.length > 1) {
				let startX;
				let index = null;
				let progress;
				let direction;
				const downHandler = (event) => {
					if (event.button || this.#sliding || !src_default.is(event.target, ":disabled, .disabled") && (src_default.is(event.target, "[data-ui-slide-to], [data-ui-slide], a, button, input, textarea, select") || src_default.closest(event.target, "[data-ui-slide], a, button", (parent) => src_default.isSame(parent, this.node) || src_default.is(parent, ":disabled, .disabled")).length)) return false;
					this.#clearTimer();
					this.#sliding = true;
					src_default.addClass(this.node, "carousel-dragging");
					startX = getPosition(event).x;
					index = null;
					progress = 0;
					direction = null;
				};
				const moveHandler = (event) => {
					if (!this.node || !this.#sliding) return;
					const currentX = getPosition(event).x;
					const scrollX = src_default.width(this.node) / 2;
					if (!Number.isFinite(scrollX) || scrollX <= 0) {
						this.#resetDrag();
						this.#setTimer();
						return;
					}
					let inlineDiffX = currentX - startX;
					if (this.#rtl) inlineDiffX *= -1;
					if (!this.options.wrap) inlineDiffX = src_default._clamp(inlineDiffX, -(this.#items.length - 1 - this.#index) * scrollX, this.#index * scrollX);
					progress = src_default._map(Math.abs(inlineDiffX), 0, scrollX, 0, 1);
					do {
						const lastIndex = index;
						if (inlineDiffX < 0) index = this.#index + 1;
						else if (inlineDiffX > 0) index = this.#index - 1;
						else {
							this.#resetStyles(this.#items[this.#index]);
							if (lastIndex !== null) this.#resetStyles(this.#items[lastIndex]);
							index = this.#index;
							return;
						}
						const offset = getDirOffset(index, this.#items.length);
						index = getIndex(index, this.#items.length);
						direction = getDirection(offset, this.#index, index);
						if (progress >= 1) {
							startX = currentX;
							const oldIndex = this.#setIndex(index);
							this.#update(this.#items[this.#index], this.#items[oldIndex], progress, { direction });
							updateIndicators(this.node, this.#index);
							if (lastIndex !== null && lastIndex !== this.#index) this.#resetStyles(this.#items[lastIndex]);
							progress--;
						} else {
							this.#update(this.#items[index], this.#items[this.#index], progress, {
								direction,
								dragging: true
							});
							if (lastIndex !== null && lastIndex !== index) this.#resetStyles(this.#items[lastIndex]);
						}
					} while (progress > 1);
				};
				const upHandler = () => {
					if (!this.node || !this.#sliding) return;
					if (index === null || index === this.#index) {
						this.#resetDrag();
						this.#setTimer();
						return;
					}
					const completed = progress > .25;
					const progressRemaining = completed ? 1 - progress : progress;
					try {
						this.#releaseTransitionScale = src_default.setStyleLock(this.node, "--ui-carousel-transition-scale", progressRemaining);
					} catch (error) {
						this.#resetDrag();
						this.#setTimer();
						throw error;
					}
					let oldIndex;
					if (completed) oldIndex = this.#setIndex(index);
					else oldIndex = index;
					const nodeIn = this.#items[this.#index];
					const nodeOut = this.#items[oldIndex];
					const { enter, exit } = getTransitionClasses(direction);
					const transitionClass = completed ? exit : enter;
					index = null;
					src_default.addClass(nodeOut, transitionClass);
					src_default.removeClass(this.node, "carousel-dragging");
					src_default.css(nodeIn, "transform");
					src_default.setStyle([nodeIn, nodeOut], { transform: "" });
					Promise.all([waitForTransition(nodeIn, ["transform"], {
						carousel: this.node,
						index: this.#index,
						nodeOut,
						transitionClass
					}), waitForTransition(nodeOut, ["transform"])]).then(([{ carousel, index, transitionClass }, { node: nodeOut }]) => {
						if (!this.node) return;
						src_default.removeClass(nodeOut, transitionClass);
						this.#resetDrag();
						updateIndicators(carousel, index);
						this.#setTimer();
					});
				};
				const dragHandler = src_default.mouseDragFactory(downHandler, moveHandler, upHandler);
				this.listen(this.node, "mousedown.ui.carousel touchstart.ui.carousel", dragHandler);
			}
		}
		/**
		* Releases the temporary styles and state owned by a drag.
		*/
		#resetDrag() {
			for (const node of this.#styleLocks.keys()) this.#resetStyles(node);
			this.#releaseTransitionScale?.();
			src_default.removeClass(this.node, "carousel-dragging");
			this.#releaseTransitionScale = null;
			this.#sliding = false;
		}
		/**
		* Restores the inline styles acquired for a carousel item.
		* @param {HTMLElement} node The carousel item.
		*/
		#resetStyles(node) {
			const locks = this.#styleLocks.get(node);
			if (!locks) return;
			for (const release of locks.values()) release();
			this.#styleLocks.delete(node);
		}
		/**
		* Sets the active item index and updates item state.
		* @param {number} index The new item index.
		* @returns {number} The old item index.
		*/
		#setIndex(index) {
			const oldIndex = this.#index;
			this.#index = index;
			src_default.addClass(this.#items[this.#index], "active");
			src_default.removeClass(this.#items[oldIndex], "active");
			return oldIndex;
		}
		/**
		* Acquires temporary item styles on their first write and updates existing locks.
		* @param {HTMLElement} node The carousel item.
		* @param {Record<string, string|number>} styles The temporary styles.
		*/
		#setStyles(node, styles) {
			let locks = this.#styleLocks.get(node);
			if (!locks) {
				locks = /* @__PURE__ */ new Map();
				this.#styleLocks.set(node, locks);
			}
			try {
				for (const [property, value] of Object.entries(styles)) if (locks.has(property)) src_default.setStyle(node, { [property]: value });
				else locks.set(property, src_default.setStyleLock(node, property, value));
			} catch (error) {
				this.#resetDrag();
				this.#setTimer();
				throw error;
			}
		}
		/**
		* Schedules the next automatic cycle.
		*/
		#setTimer() {
			if (this.#items.length < 2 || this.#timer || this.#paused || this.#mousePaused || this.#sliding) return;
			const interval = src_default.getDataset(this.#items[this.#index], "uiInterval");
			this.#timer = setTimeout(() => {
				this.#timer = null;
				this.cycle();
			}, interval || this.options.interval);
		}
		/**
		* Starts a transition to a carousel item.
		* @param {number|string} index The item index to show.
		*/
		#show(index) {
			if (this.#items.length < 2 || this.#sliding) return;
			index = Number.parseInt(index);
			if (Number.isNaN(index)) return;
			if (!this.options.wrap && (index < 0 || index > this.#items.length - 1)) return;
			const offset = getDirOffset(index, this.#items.length);
			index = getIndex(index, this.#items.length);
			if (index === this.#index) return;
			const direction = getDirection(offset, this.#index, index);
			const eventData = {
				direction: getPhysicalDirection(direction, this.#rtl),
				relatedTarget: this.#items[index],
				from: this.#index,
				to: index
			};
			if (!src_default.triggerOne(this.node, "slide.ui.carousel", { data: eventData })) return;
			this.#clearTimer();
			this.#sliding = true;
			const nodeIn = this.#items[index];
			const nodeOut = this.#items[this.#index];
			const { enter, exit } = getTransitionClasses(direction);
			src_default.addClass(nodeIn, enter);
			src_default.css(nodeIn, "transform");
			this.#setIndex(index);
			src_default.addClass(nodeOut, exit);
			src_default.removeClass(nodeIn, enter);
			Promise.all([waitForTransition(nodeIn, ["transform"], {
				carousel: this.node,
				index: this.#index,
				transitionClass: exit
			}), waitForTransition(nodeOut, ["transform"])]).then(([{ carousel, index, transitionClass }, { node: nodeOut }]) => {
				if (!this.node) return;
				src_default.removeClass(nodeOut, transitionClass);
				updateIndicators(carousel, index);
				this.#sliding = false;
				this.#setTimer();
				src_default.triggerEvent(carousel, "slid.ui.carousel", { data: eventData });
			});
		}
		/**
		* Updates carousel item positions for a transition frame.
		* @param {HTMLElement} nodeIn The incoming item.
		* @param {HTMLElement} nodeOut The outgoing item.
		* @param {number} progress The transition progress.
		* @param {CarouselUpdateOptions} [options] The update options.
		*/
		#update(nodeIn, nodeOut, progress, { direction, dragging = false } = {}) {
			if (progress >= 1) {
				this.#resetStyles(nodeIn);
				this.#resetStyles(nodeOut);
				return;
			}
			const inverse = getPhysicalDirection(direction, this.#rtl) === "right";
			const inStyles = {};
			const outStyles = {};
			if (dragging) inStyles.display = "block";
			else outStyles.display = "block";
			inStyles.transform = `translateX(${Math.round((1 - progress) * 100) * (inverse ? 1 : -1)}%)`;
			outStyles.transform = `translateX(${Math.round(progress * 100) * (inverse ? -1 : 1)}%)`;
			this.#setStyles(nodeIn, inStyles);
			this.#setStyles(nodeOut, outStyles);
		}
	};

// src/js/carousel/index.js
	initComponent("carousel", Carousel);
	src_default(() => {
		const nodes = src_default.find("[data-ui-ride=\"carousel\"]");
		for (const node of nodes) Carousel.init(node);
	});
	src_default.addEventDelegate(document, "click.ui.carousel", "[data-ui-slide]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".carousel");
		const carousel = Carousel.init(target);
		if (src_default.getDataset(event.currentTarget, "uiSlide") === "prev") carousel.prev();
		else carousel.next();
	});
	src_default.addEventDelegate(document, "click.ui.carousel", "[data-ui-slide-to]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".carousel");
		const carousel = Carousel.init(target);
		const slideTo = src_default.getDataset(event.currentTarget, "uiSlideTo");
		carousel.show(slideTo);
	});
	var carousel_default = Carousel;

// src/js/collapse/helpers.js
/**
	* Gets the dimension used for a collapse transition.
	* @param {HTMLElement} node The collapse node.
	* @returns {'height'|'width'} The dimension.
	*/
	function getDimension(node) {
		return src_default.hasClass(node, "collapse-horizontal") ? "width" : "height";
	}

// src/js/collapse/collapse.js
/**
	* @typedef {object} CollapseOptions
	* @property {string} [parent] The selector for an accordion parent.
	*/
	/**
	* Controls a collapsible element and its triggers.
	* @augments {BaseComponent<CollapseOptions>}
	*/
	var Collapse = class extends BaseComponent {
		#parent = null;
		#releaseDimension = null;
		#transitioning;
		#triggers = null;
		/**
		* Creates a Collapse.
		* @param {HTMLElement} node The input node.
		* @param {CollapseOptions} [options] The collapse options.
		*/
		constructor(node, options) {
			super(node, options);
			try {
				this.#triggers = src_default.find("[data-ui-toggle=\"collapse\"]").filter((trigger) => {
					const selector = getTargetSelector(trigger);
					return selector && src_default.is(this.node, selector);
				});
				if (this.options.parent) this.#parent = src_default.closest(this.node, this.options.parent).shift();
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/** @inheritdoc */
		dispose() {
			if (this.#transitioning) {
				src_default.removeClass(this.node, "collapsing");
				src_default.addClass(this.node, "collapse");
				src_default.addClass(this.#triggers, "collapsed");
				src_default.setAttribute(this.#triggers, { "aria-expanded": false });
			}
			this.#releaseDimension?.();
			this.#parent = null;
			this.#releaseDimension = null;
			this.#transitioning = false;
			this.#triggers = null;
			super.dispose();
		}
		/**
		* Hides the collapsible element.
		*/
		hide() {
			if (this.#transitioning || !src_default.hasClass(this.node, "show") || !src_default.triggerOne(this.node, "hide.ui.collapse")) return;
			const dimension = getDimension(this.node);
			const releaseDimension = src_default.setStyleLock(this.node, dimension, src_default.rect(this.node)[dimension]);
			this.#releaseDimension = releaseDimension;
			this.#transitioning = true;
			src_default.css(this.node, dimension);
			src_default.addClass(this.node, "collapsing");
			src_default.removeClass(this.node, "collapse show");
			src_default.addClass(this.#triggers, "collapsed");
			src_default.setStyle(this.node, { [dimension]: 0 });
			waitForTransition(this.node, [dimension], { triggers: this.#triggers }).then(({ node, triggers }) => {
				if (!this.node) return;
				src_default.removeClass(node, "collapsing");
				src_default.addClass(node, "collapse");
				this.#releaseDimension();
				src_default.setAttribute(triggers, { "aria-expanded": false });
				this.#releaseDimension = null;
				this.#transitioning = false;
				src_default.triggerEvent(node, "hidden.ui.collapse");
			});
		}
		/**
		* Shows the collapsible element.
		*/
		show() {
			if (this.#transitioning || src_default.hasClass(this.node, "show")) return;
			const collapses = [];
			if (this.#parent) {
				const siblings = src_default.find(".collapse.show, .collapsing", this.#parent);
				for (const sibling of siblings) {
					const collapse = this.constructor.init(sibling);
					if (!src_default.isSame(this.#parent, collapse.#parent)) continue;
					if (collapse.#transitioning) return;
					collapses.push(collapse);
				}
			}
			if (!src_default.triggerOne(this.node, "show.ui.collapse")) return;
			for (const collapse of collapses) collapse.hide();
			const dimension = getDimension(this.node);
			const releaseDimension = src_default.setStyleLock(this.node, dimension, 0);
			this.#releaseDimension = releaseDimension;
			this.#transitioning = true;
			src_default.removeClass(this.node, "collapse");
			src_default.addClass(this.node, "collapsing");
			src_default.removeClass(this.#triggers, "collapsed");
			const size = src_default[dimension](this.node, { boxSize: src_default.SCROLL_BOX });
			src_default.setStyle(this.node, { [dimension]: size });
			waitForTransition(this.node, [dimension], { triggers: this.#triggers }).then(({ node, triggers }) => {
				if (!this.node) return;
				src_default.removeClass(node, "collapsing");
				src_default.addClass(node, "collapse show");
				this.#releaseDimension();
				src_default.setAttribute(triggers, { "aria-expanded": true });
				this.#releaseDimension = null;
				this.#transitioning = false;
				src_default.triggerEvent(node, "shown.ui.collapse");
			});
		}
		/**
		* Toggles the collapsible element.
		*/
		toggle() {
			if (src_default.hasClass(this.node, "show")) this.hide();
			else this.show();
		}
	};

// src/js/collapse/index.js
	initComponent("collapse", Collapse);
	src_default.addEventDelegate(document, "click.ui.collapse", "[data-ui-toggle=\"collapse\"]", (event) => {
		event.preventDefault();
		const selector = getTargetSelector(event.currentTarget);
		const collapses = src_default.find(selector).map((target) => Collapse.init(target));
		const show = !collapses.some((collapse) => src_default.hasClass(collapse.node, "show"));
		for (const collapse of collapses) if (show) collapse.show();
		else collapse.hide();
	});
	var collapse_default = Collapse;

// src/js/helpers/click-target.js
/** @type {EventTarget|null|undefined} */
	var clickTarget;
	src_default.addEvent(window$1, "mousedown.ui", (event) => {
		clickTarget = event.target;
	}, { capture: true });
	src_default.addEvent(window$1, "mouseup.ui", () => {
		setTimeout(() => {
			clickTarget = null;
		}, 0);
	}, { capture: true });
	/**
	* Gets the original press target for a click event.
	* @param {MouseEvent} event The click event.
	* @returns {EventTarget|null} The original press target, or the click target as a fallback.
	*/
	function getClickTarget(event) {
		return clickTarget || event.target;
	}

// src/js/helpers/styles.js
/**
	* @callback CountedStyleLock
	* @param {HTMLElement|Iterable<HTMLElement>|string} nodes The elements to update.
	* @param {Record<string, string|number>|((node: HTMLElement) => Record<string, string|number>)} styles The styles, or a factory evaluated on each element's first acquisition.
	* @returns {() => void} An idempotent function that releases this acquisition.
	* @throws {Error} If a style lock cannot be acquired. Earlier acquisitions are rolled back.
	*/
	/**
	* Applies temporary styles, rolling back all acquired locks if any property fails.
	* @param {HTMLElement|Iterable<HTMLElement>|string} nodes The elements to update.
	* @param {Record<string, string|number>} styles The longhand or custom properties to lock.
	* @returns {() => void} An idempotent function that releases the locks and restores the styles.
	* @throws {Error} If a style lock cannot be acquired.
	*/
	function lockStyles(nodes, styles) {
		nodes = src_default(nodes).get();
		const releases = [];
		const release = () => {
			while (releases.length) releases.pop()();
		};
		try {
			for (const [property, value] of Object.entries(styles)) releases.push(src_default.setStyleLock(nodes, property, value));
		} catch (error) {
			release();
			throw error;
		}
		return release;
	}
	/**
	* Creates an independent style-lock counter, restoring styles after the last release.
	* @returns {CountedStyleLock} The counted locker. Existing locks retain their initial styles.
	*/
	function lockStylesCounterFactory() {
		const locks = /* @__PURE__ */ new WeakMap();
		return (nodes, styles) => {
			nodes = src_default._unique(src_default(nodes).get());
			const acquired = [];
			const release = () => {
				while (acquired.length) {
					const [node, lock] = acquired.pop();
					if (--lock.count) continue;
					lock.release();
					locks.delete(node);
				}
			};
			try {
				for (const node of nodes) {
					let lock = locks.get(node);
					if (!lock) {
						lock = {
							release: lockStyles(node, src_default._isFunction(styles) ? styles(node) : styles),
							count: 0
						};
						locks.set(node, lock);
					}
					lock.count++;
					acquired.push([node, lock]);
				}
			} catch (error) {
				release();
				throw error;
			}
			return release;
		};
	}

// src/js/helpers/scroll.js
/** @typedef {'x'|'y'} Axis */
	/**
	* @typedef {object} BoundingRect
	* @property {number} x The horizontal offset.
	* @property {number} y The vertical offset.
	* @property {number} width The width.
	* @property {number} height The height.
	* @property {number} top The top edge.
	* @property {number} right The right edge.
	* @property {number} bottom The bottom edge.
	* @property {number} left The left edge.
	*/
	/** @type {number|undefined} */
	var scrollbarSize;
	var bodyScrollCounter = lockStylesCounterFactory();
	var scrollPaddingCounter = lockStylesCounterFactory();
	/**
	* Calculates the browser scrollbar size.
	* @returns {number} The scrollbar size.
	*/
	function calculateScrollbarSize() {
		if (scrollbarSize !== void 0) return scrollbarSize;
		const div = src_default.create("div", { style: {
			width: "100px",
			height: "100px",
			overflow: "scroll",
			position: "absolute",
			top: "-9999px"
		} });
		src_default.append(document.body, div);
		scrollbarSize = src_default.getProperty(div, "offsetWidth") - src_default.width(div);
		src_default.detach(div);
		return scrollbarSize;
	}
	/**
	* Gets the scrollbar size for an element and axis.
	* @param {HTMLElement|Window} [node=window] The viewport element or window.
	* @param {HTMLElement|Document} [scrollNode=document] The scrolling element or document.
	* @param {Axis} [axis='y'] The axis to measure.
	* @returns {number} The scrollbar size.
	*/
	function getScrollbarSize(node = window$1, scrollNode = document, axis) {
		if (scrollbarSize === 0) return 0;
		const method = axis === "x" ? "width" : "height";
		const size = src_default[method](node);
		if (src_default[method](scrollNode, { boxSize: src_default.SCROLL_BOX }) > size) return calculateScrollbarSize();
		return 0;
	}
	/**
	* Gets the visible bounding rectangle of an element or window, excluding scrollbars.
	* @param {HTMLElement|Window} node The viewport element or window.
	* @param {HTMLElement|Document} scrollNode The scrolling element or document.
	* @returns {BoundingRect} The visible bounding rectangle.
	*/
	function getScrollContainer(node, scrollNode) {
		const isWindow = src_default._isWindow(node);
		const rect = isWindow ? getWindowContainer(node) : src_default.rect(node, { offset: true });
		const scrollSizeX = getScrollbarSize(node, scrollNode, "x");
		const scrollSizeY = getScrollbarSize(node, scrollNode, "y");
		if (scrollSizeX) {
			rect.height -= scrollSizeX;
			if (isWindow) rect.bottom -= scrollSizeX;
		}
		if (scrollSizeY) {
			rect.width -= scrollSizeY;
			if (isWindow) rect.right -= scrollSizeY;
		}
		return rect;
	}
	/**
	* Calculates the bounding rectangle of a window.
	* @param {Window} node The window object.
	* @returns {BoundingRect} The window bounding rectangle.
	*/
	function getWindowContainer(node) {
		const scrollX = src_default.getScrollX(node);
		const scrollY = src_default.getScrollY(node);
		const width = src_default.width(node);
		const height = src_default.height(node);
		return {
			x: scrollX,
			y: scrollY,
			width,
			height,
			top: scrollY,
			right: scrollX + width,
			bottom: scrollY + height,
			left: scrollX
		};
	}
	/**
	* Prevents body scrolling until every acquisition has been released.
	* @returns {() => void} An idempotent function that releases this acquisition.
	* @throws {Error} If an overflow lock cannot be acquired. Earlier locks are released.
	*/
	function lockBodyScroll() {
		return bodyScrollCounter(document.body, {
			"overflow-x": "hidden",
			"overflow-y": "hidden"
		});
	}
	/**
	* Acquires scrollbar compensation for each distinct element, sharing existing locks.
	* @param {Iterable<HTMLElement>} nodes The elements to update.
	* @returns {() => void} An idempotent function that releases this acquisition.
	* @throws {Error} If a padding lock cannot be acquired. Earlier acquisitions are rolled back.
	*/
	function lockScrollPadding(nodes) {
		nodes = src_default._unique(nodes);
		const scrollSizeY = nodes.length ? getScrollbarSize(window$1, document, "y") : 0;
		return scrollPaddingCounter(nodes, (node) => scrollSizeY ? { "padding-right": `${scrollSizeY + Number.parseInt(src_default.css(node, "paddingRight"))}px` } : {});
	}

// src/js/popper/helpers.js
/** @import { BoundingRect } from '../helpers/scroll.js'; */
	/** @import Popper, { Direction, PhysicalDirection, Placement, Position } from './popper.js'; */
	var poppers = /* @__PURE__ */ new Set();
	var resizeHandler = null;
	var running$1 = false;
	var scrollHandler = null;
	/**
	* Registers a popper for viewport and ancestor-scroll updates.
	* @param {Popper} popper The popper to register.
	*/
	function addPopper(popper) {
		poppers.add(popper);
		if (running$1) return;
		resizeHandler = src_default.debounce(() => {
			for (const popper of poppers) popper.update();
		});
		src_default.addEvent(window$1, "resize.ui.popper", resizeHandler);
		scrollHandler = src_default.debounce((event) => {
			for (const popper of poppers) {
				if (!popper.shouldUpdateForScroll(event.target)) continue;
				popper.update();
			}
		});
		src_default.addEvent(document, "scroll.ui.popper", scrollHandler, {
			capture: true,
			passive: true
		});
		running$1 = true;
	}
	/**
	* Resolves a logical placement to a physical direction.
	* @param {Direction} placement The logical placement.
	* @param {boolean} rtl Whether the inline direction is right-to-left.
	* @returns {PhysicalDirection} The physical placement.
	*/
	function getPhysicalPlacement(placement, rtl) {
		const [start, end] = rtl ? ["right", "left"] : ["left", "right"];
		switch (placement) {
			case "start": return start;
			case "end": return end;
			default: return placement;
		}
	}
	/**
	* Resolves the best available popper placement.
	* @param {DOMRect} nodeBox The computed bounding rectangle of the node.
	* @param {DOMRect} referenceBox The computed bounding rectangle of the reference.
	* @param {BoundingRect} minimumBox The available positioning boundary.
	* @param {Placement} placement The preferred placement.
	* @param {number} spacing The amount of spacing to use.
	* @param {boolean} rtl Whether the inline direction is right-to-left.
	* @returns {Direction} The resolved placement.
	*/
	function getPopperPlacement(nodeBox, referenceBox, minimumBox, placement, spacing, rtl) {
		const spaceTop = referenceBox.top - minimumBox.top;
		const spaceRight = minimumBox.right - referenceBox.right;
		const spaceBottom = minimumBox.bottom - referenceBox.bottom;
		const spaceLeft = referenceBox.left - minimumBox.left;
		const [spaceStart, spaceEnd] = rtl ? [spaceRight, spaceLeft] : [spaceLeft, spaceRight];
		if (placement === "top") {
			if (spaceTop < nodeBox.height + spacing && spaceBottom > spaceTop) return "bottom";
		} else if (placement === "end") {
			if (spaceEnd < nodeBox.width + spacing && spaceStart > spaceEnd) return "start";
		} else if (placement === "bottom") {
			if (spaceBottom < nodeBox.height + spacing && spaceTop > spaceBottom) return "top";
		} else if (placement === "start") {
			if (spaceStart < nodeBox.width + spacing && spaceEnd > spaceStart) return "end";
		} else if (placement === "auto") {
			const maxVSpace = Math.max(spaceTop, spaceBottom);
			const maxHSpace = Math.max(spaceRight, spaceLeft);
			const minVSpace = Math.min(spaceTop, spaceBottom);
			if (maxHSpace > maxVSpace && maxHSpace >= nodeBox.width + spacing && minVSpace + referenceBox.height >= nodeBox.height + spacing - Math.max(0, nodeBox.height - referenceBox.height)) return spaceStart > spaceEnd ? "start" : "end";
			const minHSpace = Math.min(spaceRight, spaceLeft);
			if (maxVSpace >= nodeBox.height + spacing && minHSpace + referenceBox.width >= nodeBox.width + spacing - Math.max(0, nodeBox.width - referenceBox.width)) return spaceBottom > spaceTop ? "bottom" : "top";
			const maxSpace = Math.max(maxVSpace, maxHSpace);
			if (spaceBottom === maxSpace && spaceBottom >= nodeBox.height + spacing) return "bottom";
			if (spaceTop === maxSpace && spaceTop >= nodeBox.height + spacing) return "top";
			if (spaceEnd === maxSpace && spaceEnd >= nodeBox.width + spacing) return "end";
			if (spaceStart === maxSpace && spaceStart >= nodeBox.width + spacing) return "start";
			return "bottom";
		}
		return placement;
	}
	/**
	* Unregisters a popper and removes shared listeners when no poppers remain.
	* @param {Popper} popper The popper to unregister.
	*/
	function removePopper(popper) {
		poppers.delete(popper);
		if (poppers.size) return;
		if (resizeHandler) src_default.removeEvent(window$1, "resize.ui.popper", resizeHandler);
		if (scrollHandler) src_default.removeEvent(document, "scroll.ui.popper", scrollHandler);
		resizeHandler = null;
		running$1 = false;
		scrollHandler = null;
	}
	/**
	* Updates a popper arrow position.
	* @param {Popper} popper The popper instance.
	* @param {Direction} placement The resolved placement.
	* @param {Position} position The resolved alignment.
	* @param {boolean} rtl Whether the inline direction is right-to-left.
	* @param {BoundingRect} referenceBox The reference bounds measured for this placement.
	*/
	function updateArrow(popper, placement, position, rtl, referenceBox) {
		const physicalPlacement = getPhysicalPlacement(placement, rtl);
		src_default.setStyle(popper.options.arrow, {
			position: "absolute",
			top: "",
			right: "",
			bottom: "",
			left: ""
		});
		const nodeBox = src_default.rect(popper.node, { offset: true });
		const arrowBox = src_default.rect(popper.options.arrow, { offset: true });
		const arrowStyles = {};
		if (["top", "bottom"].includes(physicalPlacement)) {
			const arrowPlacement = physicalPlacement === "top" ? "bottom" : "top";
			arrowStyles[arrowPlacement] = -Math.floor(arrowBox.height);
			const diff = (referenceBox.width - nodeBox.width) / 2;
			const [left, right] = rtl ? ["end", "start"] : ["start", "end"];
			let offset = nodeBox.width / 2 - arrowBox.width / 2;
			if (position === left) offset += diff;
			else if (position === right) offset -= diff;
			let min = Math.max(referenceBox.left, nodeBox.left) - arrowBox.left;
			let max = Math.min(referenceBox.right, nodeBox.right) - arrowBox.left - arrowBox.width;
			if (referenceBox.width < arrowBox.width) {
				min -= arrowBox.width / 2 - referenceBox.width / 2;
				max -= arrowBox.width / 2 - referenceBox.width / 2;
			}
			offset = Math.round(offset);
			min = Math.round(min);
			max = Math.round(max);
			arrowStyles.left = src_default._clamp(offset, min, max);
		} else {
			const arrowPlacement = physicalPlacement === "right" ? "left" : "right";
			arrowStyles[arrowPlacement] = -Math.floor(arrowBox.width);
			const diff = (referenceBox.height - nodeBox.height) / 2;
			let offset = nodeBox.height / 2 - arrowBox.height;
			if (position === "start") offset += diff;
			else if (position === "end") offset -= diff;
			let min = Math.max(referenceBox.top, nodeBox.top) - arrowBox.top;
			let max = Math.min(referenceBox.bottom, nodeBox.bottom) - arrowBox.top - arrowBox.height;
			if (referenceBox.height < arrowBox.height * 2) {
				min -= arrowBox.height - referenceBox.height / 2;
				max -= arrowBox.height - referenceBox.height / 2;
			} else max -= arrowBox.height;
			offset = Math.round(offset);
			min = Math.round(min);
			max = Math.round(max);
			arrowStyles.top = src_default._clamp(offset, min, max);
		}
		src_default.setStyle(popper.options.arrow, arrowStyles);
	}

// src/js/popper/top-layer.js
/**
	* Opens a manual popover without taking over an existing popover.
	* @param {HTMLElement} node The floating element.
	* @returns {(() => void)|null} Releases the top layer, or null if regular rendering is needed.
	*/
	function openTopLayer(node) {
		if (typeof node.showPopover !== "function" || typeof node.hidePopover !== "function" || node.hasAttribute("popover") || !src_default.isConnected(node)) return null;
		node.setAttribute("popover", "manual");
		try {
			node.showPopover();
		} catch {
			node.removeAttribute("popover");
			return null;
		}
		if (!node.matches(":popover-open")) {
			node.removeAttribute("popover");
			return null;
		}
		return () => {
			if (node.getAttribute("popover") !== "manual") return;
			if (node.matches(":popover-open")) node.hidePopover();
			node.removeAttribute("popover");
		};
	}

// src/js/popper/popper.js
/** @typedef {'top'|'end'|'bottom'|'start'} Direction */
	/** @typedef {'top'|'right'|'bottom'|'left'} PhysicalDirection */
	/** @typedef {'auto'|Direction} Placement */
	/** @typedef {'start'|'center'|'end'} Position */
	/** @typedef {string|HTMLElement} ElementInput */
	/**
	* @callback PopperBeforeUpdateCallback
	* @param {HTMLElement} node The positioned element.
	* @param {ElementInput} reference The reference element.
	* @returns {void} Nothing.
	*/
	/**
	* @callback PopperAfterUpdateCallback
	* @param {HTMLElement} node The positioned element.
	* @param {ElementInput} reference The reference element.
	* @param {Direction} placement The resolved placement.
	* @param {Position} position The resolved alignment.
	* @returns {void} Nothing.
	*/
	/**
	* @typedef {object} PopperOptions
	* @property {boolean} [topLayer=false] Whether to use a native manual popover when available.
	* @property {ElementInput|null} [reference=null] The reference element.
	* @property {ElementInput|null} [container=null] The positioning boundary.
	* @property {ElementInput|null} [arrow=null] The arrow element.
	* @property {PopperAfterUpdateCallback|null} [afterUpdate=null] The callback after positioning.
	* @property {PopperBeforeUpdateCallback|null} [beforeUpdate=null] The callback before positioning.
	* @property {Placement} [placement='bottom'] The preferred placement.
	* @property {Position} [position='center'] The alignment along the placement edge.
	* @property {boolean} [fixed=false] Whether to preserve the preferred placement.
	* @property {number} [spacing=0] The spacing from the reference element.
	* @property {number|false|null} [minContact=null] The minimum contact with the reference element.
	*/
	/**
	* Positions an element relative to a reference element.
	* @augments {BaseComponent<PopperOptions>}
	*/
	var Popper = class extends BaseComponent {
		/** @type {PopperOptions} */
		static defaults = {
			topLayer: false,
			reference: null,
			container: null,
			arrow: null,
			afterUpdate: null,
			beforeUpdate: null,
			placement: "bottom",
			position: "center",
			fixed: false,
			spacing: 0,
			minContact: null
		};
		#placements = /* @__PURE__ */ new Map();
		#releaseArrowStyles = null;
		#releaseStyles = null;
		#releaseTopLayer = null;
		#rtl;
		/**
		* Creates a Popper.
		* @param {HTMLElement} node The input node.
		* @param {PopperOptions} options The popper options.
		*/
		constructor(node, options) {
			super(node, options);
			try {
				this.#rtl = src_default.css(this.options.reference, "direction") === "rtl";
				this.#placements = new Map([this.node, this.options.reference].map((node) => [node, src_default.getAttribute(node, "data-ui-placement")]));
				this.#releaseStyles = lockStyles(this.node, {
					position: "absolute",
					top: 0,
					right: "auto",
					bottom: "auto",
					left: 0,
					transform: ""
				});
				if (this.options.arrow) this.#releaseArrowStyles = lockStyles(this.options.arrow, {
					position: "absolute",
					top: "",
					right: "",
					bottom: "",
					left: ""
				});
				if (this.options.topLayer && !this.options.container) this.#releaseTopLayer = openTopLayer(this.node);
				addPopper(this);
				this.update();
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/** @inheritdoc */
		dispose() {
			if (!this.node) return;
			for (const [node, value] of this.#placements) if (value === null) src_default.removeAttribute(node, "data-ui-placement");
			else src_default.setAttribute(node, { "data-ui-placement": value });
			this.#placements.clear();
			this.#releaseTopLayer?.();
			this.#releaseArrowStyles?.();
			this.#releaseStyles?.();
			removePopper(this);
			this.#releaseArrowStyles = null;
			this.#releaseStyles = null;
			this.#releaseTopLayer = null;
			super.dispose();
		}
		/**
		* Checks whether a scroll target affects the popper.
		* @param {HTMLElement|Document} target The scroll target.
		* @returns {boolean} Whether the popper should update.
		*/
		shouldUpdateForScroll(target) {
			return src_default._isDocument(target) || src_default.hasDescendant(target, this.node) || src_default.hasDescendant(target, this.options.reference);
		}
		/**
		* Updates the popper position.
		*/
		update() {
			if (!src_default.isConnected(this.node)) return;
			if (this.#releaseTopLayer && !this.node.matches(":popover-open")) {
				this.#releaseTopLayer();
				this.#releaseTopLayer = openTopLayer(this.node);
			}
			if (!src_default.isVisible(this.node)) return;
			src_default.setStyle(this.node, { transform: "" });
			if (this.options.beforeUpdate) this.options.beforeUpdate(this.node, this.options.reference);
			const nodeBox = src_default.rect(this.node, { offset: true });
			const referenceBox = src_default.rect(this.options.reference, { offset: true });
			const windowBox = getScrollContainer(window$1, document);
			const positionParent = this.#releaseTopLayer ? null : src_default.offsetParent(this.node);
			const scrollParent = positionParent ? src_default.closest(this.node, (parent) => (src_default.isSame(parent, positionParent) || src_default.hasDescendant(parent, positionParent)) && [
				"overflow",
				"overflowX",
				"overflowY"
			].some((property) => ["auto", "scroll"].includes(src_default.css(parent, property))), document.body).shift() : null;
			const scrollBox = scrollParent ? getScrollContainer(scrollParent, scrollParent) : null;
			const containerBox = this.options.container ? src_default.rect(this.options.container, { offset: true }) : null;
			const minimumBox = { ...windowBox };
			if (scrollBox) {
				minimumBox.top = Math.max(minimumBox.top, scrollBox.top);
				minimumBox.right = Math.min(minimumBox.right, scrollBox.right);
				minimumBox.bottom = Math.min(minimumBox.bottom, scrollBox.bottom);
				minimumBox.left = Math.max(minimumBox.left, scrollBox.left);
			}
			if (containerBox) {
				minimumBox.top = Math.max(minimumBox.top, containerBox.top);
				minimumBox.right = Math.min(minimumBox.right, containerBox.right);
				minimumBox.bottom = Math.min(minimumBox.bottom, containerBox.bottom);
				minimumBox.left = Math.max(minimumBox.left, containerBox.left);
			}
			if (scrollBox || containerBox) {
				minimumBox.x = minimumBox.left;
				minimumBox.y = minimumBox.top;
				minimumBox.width = minimumBox.right - minimumBox.left;
				minimumBox.height = minimumBox.bottom - minimumBox.top;
			}
			const placement = this.options.fixed && this.options.placement !== "auto" ? this.options.placement : getPopperPlacement(nodeBox, referenceBox, minimumBox, this.options.placement, this.options.spacing + 2, this.#rtl);
			const physicalPlacement = getPhysicalPlacement(placement, this.#rtl);
			src_default.setDataset(this.options.reference, { uiPlacement: placement });
			src_default.setDataset(this.node, { uiPlacement: placement });
			const position = this.options.position;
			const offset = {
				x: Math.round(referenceBox.x),
				y: Math.round(referenceBox.y)
			};
			const positionBox = positionParent && !src_default.isSame(positionParent, document.body) ? src_default.rect(positionParent, { offset: true }) : null;
			if (positionBox) {
				offset.x -= Math.round(positionBox.x);
				offset.y -= Math.round(positionBox.y);
			}
			if (physicalPlacement === "top") offset.y -= Math.round(nodeBox.height) + this.options.spacing;
			else if (physicalPlacement === "right") offset.x += Math.round(referenceBox.width) + this.options.spacing;
			else if (physicalPlacement === "bottom") offset.y += Math.round(referenceBox.height) + this.options.spacing;
			else if (physicalPlacement === "left") offset.x -= Math.round(nodeBox.width) + this.options.spacing;
			if (["top", "bottom"].includes(physicalPlacement)) {
				const deltaX = Math.round(nodeBox.width) - Math.round(referenceBox.width);
				if (position === "center") offset.x -= Math.round(deltaX / 2);
				else if (position === (this.#rtl ? "start" : "end")) offset.x -= deltaX;
			} else {
				const deltaY = Math.round(nodeBox.height) - Math.round(referenceBox.height);
				if (position === "center") offset.y -= Math.round(deltaY / 2);
				else if (position === "end") offset.y -= deltaY;
			}
			offset.x -= Number.parseInt(src_default.css(this.node, "marginLeft"));
			offset.y -= Number.parseInt(src_default.css(this.node, "marginTop"));
			if (["left", "right"].includes(physicalPlacement)) {
				let offsetY = offset.y;
				let refTop = referenceBox.top;
				if (positionBox) {
					offsetY += positionBox.top;
					refTop -= positionBox.top;
				}
				const minSize = this.options.minContact !== null ? this.options.minContact : Math.min(referenceBox.height, nodeBox.height);
				if (offsetY + nodeBox.height > minimumBox.bottom) {
					const diff = offsetY + nodeBox.height - minimumBox.bottom;
					offset.y = Math.max(refTop - nodeBox.height + minSize, offset.y - diff);
				}
				if (offsetY < minimumBox.top) {
					const diff = offsetY - minimumBox.top;
					offset.y = Math.min(refTop + referenceBox.height - minSize, offset.y - diff);
				}
			} else {
				let offsetX = offset.x;
				let refLeft = referenceBox.left;
				if (positionBox) {
					offsetX += positionBox.left;
					refLeft -= positionBox.left;
				}
				const minSize = this.options.minContact !== null ? this.options.minContact : Math.min(referenceBox.width, nodeBox.width);
				if (offsetX + nodeBox.width > minimumBox.right) {
					const diff = offsetX + nodeBox.width - minimumBox.right;
					offset.x = Math.max(refLeft - nodeBox.width + minSize, offset.x - diff);
				}
				if (offsetX < minimumBox.left) {
					const diff = offsetX - minimumBox.left;
					offset.x = Math.min(refLeft + referenceBox.width - minSize, offset.x - diff);
				}
			}
			offset.x = Math.round(offset.x);
			offset.y = Math.round(offset.y);
			if (positionBox) {
				offset.x += src_default.getScrollX(positionParent);
				offset.y += src_default.getScrollY(positionParent);
			}
			src_default.setStyle(this.node, { transform: `translate3d(${offset.x}px , ${offset.y}px , 0)` });
			if (this.options.arrow) updateArrow(this, placement, position, this.#rtl, referenceBox);
			if (this.options.afterUpdate) this.options.afterUpdate(this.node, this.options.reference, placement, position);
		}
	};

// src/js/dropdown/dropdown.js
/** @import { Placement, Position } from '../popper/popper.js'; */
	/**
	* @typedef {object} DropdownOptions
	* @property {'dynamic'|'static'} [display='dynamic'] The positioning mode.
	* @property {Placement} [placement='bottom'] The preferred menu placement.
	* @property {Position} [position='start'] The menu alignment.
	* @property {boolean} [fixed=false] Whether to preserve the preferred placement.
	* @property {number} [spacing=3] The spacing between the toggle and menu.
	* @property {number|false} [minContact=false] The minimum contact with the toggle.
	* @property {'parent'|string|HTMLElement|null} [reference=null] The positioning reference.
	* @property {boolean|'inside'|'outside'} [autoClose=true] Where interactions close the menu.
	*/
	/**
	* Controls a dropdown menu.
	* @augments {BaseComponent<DropdownOptions>}
	*/
	var Dropdown = class extends BaseComponent {
		/** @type {DropdownOptions} */
		static defaults = {
			display: "dynamic",
			placement: "bottom",
			position: "start",
			fixed: false,
			spacing: 3,
			minContact: false
		};
		#display;
		#menuNode = null;
		#popper = null;
		#referenceNode = null;
		#releaseDisplay = null;
		#transitioning;
		/**
		* Creates a Dropdown.
		* @param {HTMLElement} node The input node.
		* @param {DropdownOptions} [options] The dropdown options.
		*/
		constructor(node, options) {
			super(node, options);
			try {
				this.#display = this.options.display;
				this.#menuNode = src_default.next(this.node, ".dropdown-menu").shift();
				if (this.options.reference) {
					if (this.options.reference === "parent") this.#referenceNode = src_default.parent(this.node).shift();
					else this.#referenceNode = src_default._isString(this.options.reference) ? src_default.findOne(this.options.reference) : this.options.reference;
				} else this.#referenceNode = this.node;
				if (this.#display !== "static" && src_default.closest(this.node, ".navbar-nav").length) this.#display = "static";
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/**
		* Checks whether the dropdown menu contains a target.
		* @param {HTMLElement} target The target node.
		* @returns {boolean} Whether the target is inside the menu.
		*/
		containsMenuTarget(target) {
			return src_default.containsNode(this.#menuNode, target);
		}
		/** @inheritdoc */
		dispose() {
			if (this.#popper) this.#popper.dispose();
			this.#releaseDisplay?.();
			if (this.#transitioning) src_default.setAttribute(this.node, { "aria-expanded": src_default.hasClass(this.#menuNode, "show") });
			this.#menuNode = null;
			this.#popper = null;
			this.#referenceNode = null;
			this.#releaseDisplay = null;
			this.#transitioning = false;
			super.dispose();
		}
		/**
		* Focuses the first enabled dropdown item.
		*/
		focusFirstItem() {
			const focusNode = src_default.findOne(".dropdown-item:not(:disabled, .disabled, [tabindex=\"-1\"])", this.#menuNode);
			src_default.focus(focusNode);
		}
		/**
		* Hides the dropdown menu.
		*/
		hide() {
			if (this.#transitioning || !src_default.hasClass(this.#menuNode, "show") || !src_default.triggerOne(this.node, "hide.ui.dropdown")) return;
			const releaseDisplay = src_default.setStyleLock(this.#menuNode, "display", "block");
			this.#releaseDisplay = releaseDisplay;
			this.#transitioning = true;
			src_default.removeClass(this.#menuNode, "show");
			waitForTransition(this.#menuNode, ["opacity"], { toggle: this.node }).then(({ toggle }) => {
				if (!this.node) return;
				if (this.#popper) this.#popper.dispose();
				this.#releaseDisplay();
				src_default.setAttribute(toggle, { "aria-expanded": false });
				this.#popper = null;
				this.#releaseDisplay = null;
				this.#transitioning = false;
				src_default.triggerEvent(toggle, "hidden.ui.dropdown");
			});
		}
		/**
		* Checks whether an interaction target should close the dropdown.
		* @param {HTMLElement} target The target node.
		* @returns {boolean} Whether the dropdown should close.
		*/
		shouldClose(target) {
			const autoClose = this.options.autoClose;
			if (autoClose === false || target === this.node) return false;
			if (!this.containsMenuTarget(target)) return autoClose !== "inside";
			return autoClose !== "outside" && !src_default.is(target, "form, input, textarea, select, option");
		}
		/**
		* Shows the dropdown menu.
		*/
		show() {
			if (this.#transitioning || src_default.hasClass(this.#menuNode, "show") || !src_default.triggerOne(this.node, "show.ui.dropdown")) return;
			const releaseDisplay = supportsStartingStyle ? null : src_default.setStyleLock(this.#menuNode, "display", "block");
			const transition = showWithFade(this.#menuNode, { toggle: this.node });
			releaseDisplay?.();
			this.#transitioning = true;
			if (this.#display === "dynamic") try {
				this.#popper = new Popper(this.#menuNode, {
					reference: this.#referenceNode,
					placement: this.options.placement,
					position: this.options.position,
					fixed: this.options.fixed,
					spacing: this.options.spacing,
					minContact: this.options.minContact
				});
			} catch (error) {
				src_default.removeClass(this.#menuNode, "show");
				this.#transitioning = false;
				throw error;
			}
			window$1.requestAnimationFrame(() => {
				this.update();
			});
			transition.then(({ toggle }) => {
				if (!this.node) return;
				src_default.setAttribute(toggle, { "aria-expanded": true });
				this.#transitioning = false;
				src_default.triggerEvent(toggle, "shown.ui.dropdown");
			});
		}
		/**
		* Toggles the dropdown menu.
		*/
		toggle() {
			if (src_default.hasClass(this.#menuNode, "show")) this.hide();
			else this.show();
		}
		/**
		* Updates the dropdown position.
		*/
		update() {
			if (this.#popper) this.#popper.update();
		}
	};

// src/js/dropdown/index.js
	initComponent("dropdown", Dropdown);
	src_default.addEventDelegate(document, "click.ui.dropdown keydown.ui.dropdown", "[data-ui-toggle=\"dropdown\"]", (event) => {
		if (event.code && event.code !== "Space") return;
		event.preventDefault();
		Dropdown.init(event.currentTarget).toggle();
	});
	src_default.addEventDelegate(document, "keydown.ui.dropdown", "[data-ui-toggle=\"dropdown\"]", (event) => {
		switch (event.code) {
			case "ArrowDown":
			case "ArrowUp": {
				event.preventDefault();
				const node = event.currentTarget;
				const dropdown = Dropdown.init(node);
				dropdown.show();
				dropdown.focusFirstItem();
				break;
			}
		}
	});
	src_default.addEventDelegate(document, "keydown.ui.dropdown", ".dropdown-menu.show .dropdown-item", (event) => {
		let focusNode;
		switch (event.code) {
			case "ArrowDown":
				focusNode = src_default.nextAll(event.currentTarget, ".dropdown-item:not(:disabled, .disabled, [tabindex=\"-1\"])").shift();
				break;
			case "ArrowUp":
				focusNode = src_default.prevAll(event.currentTarget, ".dropdown-item:not(:disabled, .disabled, [tabindex=\"-1\"])").pop();
				break;
			default: return;
		}
		event.preventDefault();
		src_default.focus(focusNode);
	});
	src_default.addEvent(document, "click.ui.dropdown", (event) => {
		const target = getClickTarget(event);
		const nodes = src_default.find(".dropdown-menu.show");
		for (const node of nodes) {
			const toggle = src_default.siblings(node, "[data-ui-toggle=\"dropdown\"]").shift();
			const dropdown = Dropdown.init(toggle);
			if (!dropdown.shouldClose(target)) continue;
			dropdown.hide();
		}
	}, { capture: true });
	src_default.addEvent(document, "keydown.ui.dropdown", (event) => {
		if (event.code !== "Escape") return;
		let stopped = false;
		const nodes = src_default.find(".dropdown-menu.show");
		for (const node of nodes) {
			const toggle = src_default.siblings(node, "[data-ui-toggle=\"dropdown\"]").shift();
			const dropdown = Dropdown.init(toggle);
			if (!stopped) {
				stopped = true;
				event.stopPropagation();
			}
			dropdown.hide();
		}
	}, { capture: true });
	src_default.addEvent(document, "keyup.ui.dropdown", (event) => {
		if (event.code !== "Tab") return;
		let stopped = false;
		const nodes = src_default.find(".dropdown-menu.show");
		for (const node of nodes) {
			const toggle = src_default.siblings(node, "[data-ui-toggle=\"dropdown\"]").shift();
			const dropdown = Dropdown.init(toggle);
			if (dropdown.containsMenuTarget(event.target)) continue;
			if (!stopped) {
				stopped = true;
				event.stopPropagation();
			}
			dropdown.hide();
		}
	}, { capture: true });
	var dropdown_default = Dropdown;

// src/js/focus-trap/helpers.js
/** @import FocusTrap from './focus-trap.js'; */
	var focusTraps = /* @__PURE__ */ new Set();
	var focusinHandler = null;
	var keydownHandler = null;
	var running = false;
	var reverse = false;
	/**
	* Registers a focus trap and attaches shared focus handlers when needed.
	* @param {FocusTrap} focusTrap The focus trap to register.
	*/
	function addFocusTrap(focusTrap) {
		focusTraps.add(focusTrap);
		if (running) return;
		focusinHandler = (event) => {
			const activeTarget = [...focusTraps].pop().node;
			if (src_default._isDocument(event.target) || src_default.isSame(activeTarget, event.target) || src_default.hasDescendant(activeTarget, event.target)) return;
			const focusable = src_default.find("a, button, input, textarea, select, details, [tabindex], [contenteditable=\"true\"]", activeTarget).filter((node) => src_default.is(node, ":not(:disabled, .disabled)") && src_default.getAttribute(node, "tabindex") >= 0 && src_default.isVisible(node));
			const focusTarget = reverse ? focusable.pop() : focusable.shift();
			src_default.focus(focusTarget || activeTarget);
		};
		src_default.addEvent(document, "focusin.ui.focustrap", focusinHandler, { capture: true });
		keydownHandler = (event) => {
			if (event.key !== "Tab") return;
			reverse = event.shiftKey;
		};
		src_default.addEvent(document, "keydown.ui.focustrap", keydownHandler, { capture: true });
		running = true;
		reverse = false;
	}
	/**
	* Unregisters a focus trap and removes shared handlers when none remain.
	* @param {FocusTrap} focusTrap The focus trap to unregister.
	*/
	function removeFocusTrap(focusTrap) {
		focusTraps.delete(focusTrap);
		if (focusTraps.size) return;
		if (focusinHandler) src_default.removeEvent(document, "focusin.ui.focustrap", focusinHandler);
		if (keydownHandler) src_default.removeEvent(document, "keydown.ui.focustrap", keydownHandler);
		focusinHandler = null;
		keydownHandler = null;
		running = false;
	}

// src/js/focus-trap/focus-trap.js
/**
	* @typedef {object} FocusTrapOptions
	* @property {boolean} [autoFocus=true] Whether to focus the trapped element when activated.
	*/
	/**
	* Keeps keyboard focus within an element while active.
	* @augments {BaseComponent<FocusTrapOptions>}
	*/
	var FocusTrap = class extends BaseComponent {
		/** @type {FocusTrapOptions} */
		static defaults = { autoFocus: true };
		#active;
		/**
		* Activates the focus trap.
		*/
		activate() {
			if (this.#active) return;
			addFocusTrap(this);
			if (this.options.autoFocus) src_default.focus(this.node);
			this.#active = true;
		}
		/**
		* Deactivates the focus trap.
		*/
		deactivate() {
			if (!this.#active) return;
			removeFocusTrap(this);
			this.#active = false;
		}
		/** @inheritdoc */
		dispose() {
			this.deactivate();
			super.dispose();
		}
	};

// src/js/focus-trap/index.js
	initComponent("focustrap", FocusTrap);
	var focus_trap_default = FocusTrap;

// src/js/helpers/menu-search.js
/** @typedef {string|{text: string}} MenuItem */
	/**
	* @param {MenuItem} item A label or a select option.
	* @returns {string} The comparable label.
	*/
	function label(item) {
		return src_default._normalizeText(typeof item === "string" ? item : item.text);
	}
	/**
	* Default search callbacks remain independently replaceable by each control.
	* The combined search computes the label and rank once per item.
	*/
	var menuSearch = Object.freeze({
		/**
		* @param {MenuItem} item The candidate.
		* @param {string} term The search string.
		* @returns {boolean} Whether the label contains the term.
		*/
		isMatch(item, term) {
			return label(item).includes(src_default._normalizeText(term));
		},
		/**
		* @param {MenuItem} a The first item.
		* @param {MenuItem} b The second item.
		* @param {string} term The search string.
		* @returns {number} The order by position of the match, then label.
		*/
		sortResults(a, b, term) {
			const query = src_default._normalizeText(term);
			const left = label(a);
			const right = label(b);
			return left.indexOf(query) - right.indexOf(query) || left.localeCompare(right);
		},
		/**
		* @template {MenuItem} T
		* @param {T[]} items The original items.
		* @param {string} term The search string.
		* @param {object} [control] The control whose options provide the search callbacks.
		* @param {object} [callbacks] Control-specific adapters for custom callbacks.
		* @returns {T[]} Ranked matches retaining their original identities.
		*/
		search(items, term, control, callbacks = control?.options) {
			const options = control?.options;
			if (options && (options.isMatch !== menuSearch.isMatch || options.sortResults !== menuSearch.sortResults)) return items.filter((item) => callbacks.isMatch.call(control, item, term)).sort((a, b) => callbacks.sortResults.call(control, a, b, term));
			const query = src_default._normalizeText(term);
			const matches = [];
			for (const item of items) {
				const text = label(item);
				const rank = text.indexOf(query);
				if (rank !== -1) matches.push({
					item,
					text,
					rank
				});
			}
			matches.sort((a, b) => a.rank - b.rank || a.text.localeCompare(b.text));
			return matches.map(({ item }) => item);
		}
	});

// src/js/popper/index.js
	initComponent("popper", Popper);
	var popper_default = Popper;

// src/js/helpers/menu.js
/** @import { PopperOptions } from '../popper/popper.js'; */
	/**
	* Positions a control's menu and optionally matches the reference width.
	* @param {HTMLElement} menu The floating menu.
	* @param {HTMLElement} reference The control that owns the menu.
	* @param {PopperOptions & {fullWidth?: boolean}} [settings] The menu positioning settings.
	* @returns {Popper} The positioner owned by the control.
	*/
	function createMenuPopper(menu, reference, settings = {}) {
		const options = { reference };
		for (const key of Object.keys(popper_default.defaults)) if (key !== "reference" && settings[key] !== void 0) options[key] = settings[key];
		if (settings.fullWidth) options.beforeUpdate = (node, anchor) => {
			settings.beforeUpdate?.(node, anchor);
			const inlineSize = `${src_default.rect(anchor).width}px`;
			src_default.setStyle(node, {
				inlineSize,
				minInlineSize: inlineSize,
				maxInlineSize: inlineSize
			});
		};
		return new popper_default(menu, options);
	}
	/**
	* Restores the active option after the results have been replaced.
	* @param {HTMLElement[]} items The enabled options.
	* @param {string|null} value The previously active value.
	* @param {(item: HTMLElement) => void} focus The control's focus and ARIA update.
	*/
	function restoreMenuFocus(items, value, focus) {
		const element = items.find((item) => src_default.getAttribute(item, "data-ui-value") === value);
		if (element) {
			focus(element);
			src_default._callDomMethod(element, "scrollIntoView", { block: "nearest" });
		}
	}
	/**
	* Sizes an inline search field when native content sizing is inactive.
	* @param {HTMLInputElement} input The search field.
	*/
	function sizeInputToContent(input) {
		if (src_default.css(input, "field-sizing") === "content") return;
		const span = src_default.create("span", {
			text: src_default.getValue(input),
			style: {
				position: "absolute",
				visibility: "hidden",
				font: src_default.css(input, "font"),
				letterSpacing: src_default.css(input, "letterSpacing"),
				whiteSpace: "pre"
			}
		});
		src_default.append(input.ownerDocument.body, span);
		src_default.setStyle(input, "width", `${src_default.width(span) + 2}px`);
		src_default.remove(span);
	}
	/**
	* Keeps a control highlighted while its menu or an internal control has focus.
	* @param {HTMLElement} node The native form control.
	* @param {HTMLElement} container The rendered control.
	* @param {HTMLElement} toggle The visible trigger.
	* @param {boolean} open Whether the menu is open.
	* @param {string} focusClass The active focus class.
	*/
	function syncMenuFocus(node, container, toggle, open, focusClass) {
		const focused = !src_default.is(node, ":disabled") && (open || src_default.containsNode(container, node.ownerDocument.activeElement));
		src_default[focused ? "addClass" : "removeClass"](toggle, focusClass);
	}

// src/js/helpers/provider.js
/**
	* Calls a provider's optional cancellation hook without interrupting cleanup.
	* @param {*} result The pending result or thenable.
	*/
	function cancelResult(result) {
		try {
			if (typeof result?.cancel === "function") Promise.resolve(result.cancel()).catch(() => {});
		} catch {}
	}

// src/js/modal/helpers.js
/** @import Modal from './modal.js'; */
	/**
	* Sets the stacking level for a modal and its backdrop.
	* @param {Modal} modal The modal instance.
	* @param {number} index The zero-based stack index.
	*/
	function setStackIndex(modal, index) {
		src_default.setStyle(modal.node, { zIndex: "" });
		if (modal.backdrop) src_default.setStyle(modal.backdrop, { zIndex: "" });
		if (!index) return;
		const stackOffset = index * 20;
		const modalZIndex = Number(src_default.css(modal.node, "zIndex")) + stackOffset;
		src_default.setStyle(modal.node, { zIndex: modalZIndex });
		if (modal.backdrop) {
			const backdropZIndex = Number(src_default.css(modal.backdrop, "zIndex")) + stackOffset;
			src_default.setStyle(modal.backdrop, { zIndex: backdropZIndex });
		}
	}
	/**
	* Lists visible modals from the lowest to highest stacking level.
	* @returns {HTMLElement[]} The ordered modal elements.
	*/
	function getModalStack() {
		return src_default.find(".modal.show").sort((a, b) => Number(src_default.css(a, "zIndex")) - Number(src_default.css(b, "zIndex")));
	}

// src/js/modal/modal.js
/**
	* @typedef {object} ModalOptions
	* @property {boolean|'static'} [backdrop=true] Whether to show a dismissible or static backdrop.
	* @property {boolean} [focus=true] Whether to trap focus while shown.
	* @property {boolean} [show=false] Whether to show the modal immediately.
	* @property {boolean} [keyboard=true] Whether Escape hides the modal.
	*/
	/**
	* Controls a modal dialog and its backdrop.
	* @augments {BaseComponent<ModalOptions>}
	*/
	var Modal = class Modal extends BaseComponent {
		/** @type {ModalOptions} */
		static defaults = {
			backdrop: true,
			focus: true,
			show: false,
			keyboard: true
		};
		#activeTarget = null;
		#backdrop = null;
		#dialog = null;
		#focusTrap = null;
		#releaseScroll = null;
		#releaseScrollPadding = null;
		#releaseZIndex = null;
		#shown = false;
		#transitioning;
		#zooming;
		/**
		* Creates a Modal.
		* @param {HTMLElement} node The input node.
		* @param {ModalOptions} [options] The modal options.
		*/
		constructor(node, options) {
			super(node, options);
			try {
				this.#dialog = src_default.child(this.node, ".modal-dialog").shift();
				if (this.options.show) this.show();
				if (this.options.focus) this.#focusTrap = focus_trap_default.init(this.node);
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/**
		* Gets the modal backdrop.
		* @returns {HTMLElement|null|undefined} The backdrop element.
		*/
		get backdrop() {
			return this.#backdrop;
		}
		/** @inheritdoc */
		dispose() {
			if (this.#shown) this.#cleanup(false);
			if (this.#focusTrap) {
				this.#focusTrap.dispose();
				this.#focusTrap = null;
			}
			this.#dialog = null;
			this.#activeTarget = null;
			this.#backdrop = null;
			super.dispose();
		}
		/**
		* Handles an interaction outside the modal dialog.
		* @param {HTMLElement} target The interaction target.
		*/
		handleBackdrop(target) {
			if (!this.options.backdrop || this.node !== target && src_default.hasDescendant(this.node, target)) return;
			if (this.options.backdrop === "static") {
				this.#zoom();
				return;
			}
			this.hide();
		}
		/**
		* Handles an Escape-key interaction.
		*/
		handleEscape() {
			if (!this.options.keyboard) return;
			if (this.options.backdrop === "static") {
				this.#zoom();
				return;
			}
			this.hide();
		}
		/**
		* Hides the modal.
		*/
		hide() {
			if (this.#transitioning || !src_default.hasClass(this.node, "show") || !src_default.triggerOne(this.node, "hide.ui.modal")) return;
			this.#transitioning = true;
			this.#zooming = false;
			src_default.removeClass(this.node, "modal-static");
			if (this.#focusTrap) this.#focusTrap.deactivate();
			src_default.addClass(this.node, "hiding");
			src_default.removeClass(this.node, "show");
			if (this.#backdrop) src_default.removeClass(this.#backdrop, "show");
			const transitions = [waitForTransition(this.#dialog, ["opacity", "transform"])];
			if (this.#backdrop) transitions.push(waitForTransition(this.#backdrop, ["opacity"]));
			Promise.all(transitions).then(() => {
				if (!this.node) return;
				const modal = this.node;
				this.#cleanup();
				src_default.triggerEvent(modal, "hidden.ui.modal");
			});
		}
		/**
		* Shows the modal.
		* @param {HTMLElement} [relatedTarget] The element that triggered the Modal.
		*/
		show(relatedTarget) {
			if (relatedTarget) this.#activeTarget = relatedTarget;
			if (this.#transitioning || src_default.hasClass(this.node, "show") || !src_default.triggerOne(this.node, "show.ui.modal", { data: { relatedTarget: this.#activeTarget } })) return;
			const stackSize = src_default.find(".modal:is(.show, .hiding)").length;
			const scrollNodes = [
				this.#dialog,
				document.body,
				...src_default.find(".fixed-top, .fixed-bottom")
			];
			const releaseScrollPadding = lockScrollPadding(scrollNodes);
			let releaseScroll;
			let releaseZIndex;
			try {
				releaseScroll = lockBodyScroll();
				releaseZIndex = src_default.setStyleLock(this.node, "z-index", "");
			} catch (error) {
				releaseScroll?.();
				releaseScrollPadding();
				throw error;
			}
			this.#releaseScroll = releaseScroll;
			this.#releaseScrollPadding = releaseScrollPadding;
			this.#releaseZIndex = releaseZIndex;
			this.#shown = true;
			this.#transitioning = true;
			src_default.addClass(document.body, "modal-open");
			if (this.options.backdrop) {
				this.#backdrop = src_default.create("div", { class: "modal-backdrop" });
				src_default.append(document.body, this.#backdrop);
			}
			setStackIndex(this, stackSize);
			if (!supportsStartingStyle) src_default.css(this.#dialog, "opacity");
			src_default.addClass(this.node, "show");
			const transitions = [waitForTransition(this.#dialog, ["opacity", "transform"], { modal: this.node })];
			if (this.#backdrop) {
				src_default.addClass(this.#backdrop, "show");
				transitions.push(waitForTransition(this.#backdrop, ["opacity"]));
			}
			Promise.all(transitions).then(([{ modal }]) => {
				if (!this.node) return;
				this.#transitioning = false;
				src_default.setAttribute(modal, {
					"aria-hidden": false,
					"aria-modal": true
				});
				if (this.#focusTrap) this.#focusTrap.activate();
				src_default.triggerEvent(modal, "shown.ui.modal");
			});
		}
		/**
		* Toggles the modal.
		*/
		toggle() {
			if (src_default.hasClass(this.node, "show")) this.hide();
			else this.show();
		}
		/**
		* Restores the hidden modal state.
		* @param {boolean} [restoreFocus=true] Whether to restore focus to the active target.
		*/
		#cleanup(restoreFocus = true) {
			src_default.removeClass(this.node, "hiding modal-static show");
			src_default.setAttribute(this.node, {
				"aria-hidden": true,
				"aria-modal": false
			});
			this.#releaseScrollPadding?.();
			this.#releaseZIndex?.();
			if (this.#backdrop) src_default.remove(this.#backdrop);
			const modals = getModalStack();
			modals.forEach((node, index) => setStackIndex(Modal.init(node), index));
			if (!modals.length) src_default.removeClass(document.body, "modal-open");
			this.#releaseScroll?.();
			if (restoreFocus && this.#activeTarget) src_default.focus(this.#activeTarget);
			this.#activeTarget = null;
			this.#backdrop = null;
			this.#releaseScrollPadding = null;
			this.#releaseScroll = null;
			this.#releaseZIndex = null;
			this.#shown = false;
			this.#transitioning = false;
			this.#zooming = false;
		}
		/**
		* Runs the static-backdrop feedback animation.
		*/
		#zoom() {
			if (this.#transitioning || this.#zooming) return;
			this.#zooming = true;
			src_default.addClass(this.node, "modal-static");
			waitForTransition(this.#dialog, ["transform"], { modal: this.node }).then(({ modal, node }) => {
				if (!this.node) return;
				src_default.removeClass(modal, "modal-static");
				return waitForTransition(node, ["transform"]);
			}).then(() => {
				if (this.node) this.#zooming = false;
			});
		}
	};

// src/js/modal/index.js
	initComponent("modal", Modal);
	/**
	* Gets the highest visible modal instance.
	* @returns {Modal|null} The top modal, if any.
	*/
	function getTopModal() {
		const node = getModalStack().at(-1);
		return node ? Modal.init(node) : null;
	}
	var openingClicks$1 = /* @__PURE__ */ new WeakMap();
	src_default.addEventDelegate(document, "click.ui.modal", "[data-ui-toggle=\"modal\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".modal");
		const modal = Modal.init(target);
		openingClicks$1.set(event, modal);
		modal.show(event.currentTarget);
	});
	src_default.addEventDelegate(document, "click.ui.modal", "[data-ui-dismiss=\"modal\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".modal");
		Modal.init(target).hide();
	});
	src_default.addEvent(window$1, "click.ui.modal", (event) => {
		const target = getClickTarget(event);
		if (src_default.is(target, "[data-ui-dismiss]")) return;
		const modal = getTopModal();
		if (!modal || openingClicks$1.get(event) === modal) return;
		modal.handleBackdrop(target);
	});
	src_default.addEvent(window$1, "keydown.ui.modal", (event) => {
		if (event.code !== "Escape") return;
		const modal = getTopModal();
		if (!modal) return;
		modal.handleEscape();
	});
	var modal_default = Modal;

// src/js/offcanvas/offcanvas.js
/**
	* @typedef {object} OffcanvasOptions
	* @property {boolean|'static'} [backdrop=true] Whether to show a dismissible or static backdrop.
	* @property {boolean} [keyboard=true] Whether Escape hides the offcanvas element.
	* @property {boolean} [scroll=false] Whether body scrolling remains enabled while shown.
	*/
	/**
	* Controls an offcanvas panel and its backdrop.
	* @augments {BaseComponent<OffcanvasOptions>}
	*/
	var Offcanvas = class extends BaseComponent {
		/** @type {OffcanvasOptions} */
		static defaults = {
			backdrop: true,
			keyboard: true,
			scroll: false
		};
		#activeTarget = null;
		#focusTrap = null;
		#releaseScroll = null;
		#releaseScrollPadding = null;
		#shown = false;
		#transitioning;
		/**
		* Creates an Offcanvas.
		* @param {HTMLElement} node The input node.
		* @param {OffcanvasOptions} [options] The offcanvas options.
		*/
		constructor(node, options) {
			super(node, options);
			try {
				if (!this.options.scroll || this.options.backdrop) this.#focusTrap = focus_trap_default.init(this.node);
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/** @inheritdoc */
		dispose() {
			if (this.#shown) this.#cleanup(false);
			if (this.#focusTrap) {
				this.#focusTrap.dispose();
				this.#focusTrap = null;
			}
			this.#activeTarget = null;
			super.dispose();
		}
		/**
		* Handles an interaction outside the offcanvas panel.
		* @param {HTMLElement} target The interaction target.
		*/
		handleBackdrop(target) {
			if (!this.options.backdrop || this.options.backdrop === "static" || src_default.isSame(this.node, target) || src_default.hasDescendant(this.node, target)) return;
			this.hide();
		}
		/**
		* Handles an Escape-key interaction.
		*/
		handleEscape() {
			if (this.options.keyboard) this.hide();
		}
		/**
		* Hides the offcanvas panel.
		*/
		hide() {
			if (this.#transitioning || !src_default.hasClass(this.node, "show") || !src_default.triggerOne(this.node, "hide.ui.offcanvas")) return;
			this.#transitioning = true;
			if (this.#focusTrap) this.#focusTrap.deactivate();
			src_default.addClass(this.node, "hiding");
			waitForTransition(this.node, ["opacity", "transform"]).then(() => {
				if (!this.node) return;
				const offcanvas = this.node;
				this.#cleanup();
				src_default.triggerEvent(offcanvas, "hidden.ui.offcanvas");
			});
		}
		/**
		* Shows the offcanvas panel.
		* @param {HTMLElement} [relatedTarget] The element that triggered the Offcanvas.
		*/
		show(relatedTarget) {
			if (relatedTarget) this.#activeTarget = relatedTarget;
			if (this.#transitioning || src_default.hasClass(this.node, "show") || src_default.findOne(".offcanvas.show") || !src_default.triggerOne(this.node, "show.ui.offcanvas")) return;
			const scrollNodes = this.options.scroll ? [] : [document.body, ...src_default.find(".fixed-top, .fixed-bottom")];
			const releaseScrollPadding = lockScrollPadding(scrollNodes);
			if (!this.options.scroll) try {
				this.#releaseScroll = lockBodyScroll();
			} catch (error) {
				releaseScrollPadding();
				throw error;
			}
			this.#releaseScrollPadding = releaseScrollPadding;
			this.#shown = true;
			this.#transitioning = true;
			if (this.options.backdrop) src_default.addClass(document.body, "offcanvas-backdrop");
			src_default.css(this.node, "opacity");
			src_default.addClass(this.node, "show");
			waitForTransition(this.node, ["opacity", "transform"]).then(({ node }) => {
				if (!this.node) return;
				this.#transitioning = false;
				src_default.setAttribute(node, {
					"aria-hidden": false,
					"aria-modal": true
				});
				if (this.#focusTrap) this.#focusTrap.activate();
				src_default.triggerEvent(node, "shown.ui.offcanvas");
			});
		}
		/**
		* Toggles the offcanvas panel.
		*/
		toggle() {
			if (src_default.hasClass(this.node, "show")) this.hide();
			else this.show();
		}
		/**
		* Restores the hidden offcanvas state.
		* @param {boolean} [restoreFocus=true] Whether to restore focus to the active target.
		*/
		#cleanup(restoreFocus = true) {
			src_default.removeClass(this.node, "hiding show");
			src_default.setAttribute(this.node, {
				"aria-hidden": true,
				"aria-modal": false
			});
			if (this.options.backdrop) src_default.removeClass(document.body, "offcanvas-backdrop");
			this.#releaseScrollPadding?.();
			this.#releaseScroll?.();
			if (restoreFocus && this.#activeTarget) src_default.focus(this.#activeTarget);
			this.#activeTarget = null;
			this.#releaseScrollPadding = null;
			this.#releaseScroll = null;
			this.#shown = false;
			this.#transitioning = false;
		}
	};

// src/js/offcanvas/index.js
	initComponent("offcanvas", Offcanvas);
	var openingClicks = /* @__PURE__ */ new WeakMap();
	src_default.addEventDelegate(document, "click.ui.offcanvas", "[data-ui-toggle=\"offcanvas\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".offcanvas");
		const offcanvas = Offcanvas.init(target);
		openingClicks.set(event, offcanvas);
		offcanvas.show(event.currentTarget);
	});
	src_default.addEventDelegate(document, "click.ui.offcanvas", "[data-ui-dismiss=\"offcanvas\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".offcanvas");
		Offcanvas.init(target).hide();
	});
	src_default.addEvent(document, "click.ui.offcanvas", (event) => {
		const target = getClickTarget(event);
		if (src_default.is(target, "[data-ui-dismiss]") || src_default.findOne(".modal.show")) return;
		const nodes = src_default.find(".offcanvas.show");
		if (!nodes.length) return;
		for (const node of nodes) {
			const offcanvas = Offcanvas.init(node);
			if (openingClicks.get(event) !== offcanvas) offcanvas.handleBackdrop(target);
		}
	});
	src_default.addEvent(document, "keydown.ui.offcanvas", (event) => {
		if (event.code !== "Escape" || src_default.findOne(".modal.show")) return;
		const nodes = src_default.find(".offcanvas.show");
		if (!nodes.length) return;
		for (const node of nodes) Offcanvas.init(node).handleEscape();
	});
	var offcanvas_default = Offcanvas;

// src/js/floating-panel.js
/**
	* Shared trigger, transition, accessibility and placement lifecycle for floating descriptions.
	* @template {Record<string, *>} Options
	* @augments {BaseComponent<Options>}
	*/
	var FloatingPanel = class extends BaseComponent {
		static defaults = {
			customClass: null,
			animation: true,
			topLayer: true,
			enable: true,
			html: false,
			appendTo: null,
			sanitize: (input) => src_default.sanitize(input),
			placement: "auto",
			position: "center",
			fixed: false,
			minContact: false
		};
		#arrow = null;
		#description = null;
		#enabled;
		#panel = null;
		#popper = null;
		#transition = null;
		/**
		* @param {HTMLElement} node The trigger.
		* @param {Options} [options] The component settings.
		*/
		constructor(node, options) {
			super(node, options);
			try {
				this.#enabled = this.options.enable;
				this.#panel = src_default.parseHtml(this.options.template).shift();
				if (this.options.animation) src_default.addClass(this.#panel, "fade");
				if (this.options.customClass) src_default.addClass(this.#panel, this.options.customClass);
				this.#arrow = src_default.findOne(`.${this.constructor.DATA_KEY}-arrow`, this.#panel);
				this.#events();
				this.refresh();
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/**
		* Ignores trigger events without dismissing an open panel.
		*/
		disable() {
			this.#enabled = false;
		}
		/** @inheritdoc */
		dispose() {
			if (!this.node) return;
			if (src_default.hasDataset(this.node, "uiOriginalTitle")) {
				const title = src_default.getDataset(this.node, "uiOriginalTitle");
				src_default.setAttribute(this.node, { title });
				src_default.removeDataset(this.node, "uiOriginalTitle");
			}
			this.#popper?.dispose();
			this.#popper = null;
			this.#description?.release();
			this.#description = null;
			src_default.remove(this.#panel);
			this.#transition = null;
			this.#panel = null;
			this.#arrow = null;
			super.dispose();
		}
		/**
		* Resumes the triggers configured at construction.
		*/
		enable() {
			this.#enabled = true;
		}
		/**
		* Hides the panel.
		* @param {{force?: boolean}} [options] The hide options. Force defaults to `true`.
		*/
		hide({ force = true } = {}) {
			if (!this.node || !force && !this.#enabled || this.#transition?.direction === "out" || !src_default.isConnected(this.#panel) || !src_default.triggerOne(this.node, `hide.ui.${this.constructor.DATA_KEY}`) || !this.node) return;
			const transition = { direction: "out" };
			this.#transition = transition;
			src_default.removeClass(this.#panel, "show");
			waitForTransition(this.#panel, ["opacity"], { toggle: this.node }).then(({ node, toggle }) => {
				if (this.#transition !== transition) return;
				this.#transition = null;
				this.#popper?.dispose();
				this.#popper = null;
				src_default.detach(node);
				this.#description?.release();
				this.#description = null;
				src_default.triggerEvent(toggle, `hidden.ui.${this.constructor.DATA_KEY}`);
			});
		}
		/**
		* Refreshes content and repositions the panel after size changes.
		*/
		refresh() {
			if (src_default.hasAttribute(this.node, "title")) {
				const originalTitle = src_default.getAttribute(this.node, "title");
				src_default.setDataset(this.node, { uiOriginalTitle: originalTitle });
				src_default.removeAttribute(this.node, "title");
			}
			let title = "";
			if (src_default.hasDataset(this.node, "uiTitle")) title = src_default.getDataset(this.node, "uiTitle");
			else if (this.options.title) title = this.options.title;
			else if (src_default.hasDataset(this.node, "uiOriginalTitle")) title = src_default.getDataset(this.node, "uiOriginalTitle", title);
			const { html, sanitize } = this.options;
			const setContent = (target, value) => {
				if (html) src_default.setHtml(target, sanitize ? sanitize(value) : value);
				else src_default.setText(target, value);
			};
			this.renderContent(this.#panel, title, setContent);
			this.update();
		}
		/**
		* Shows the panel.
		*/
		show() {
			if (!this.node || !this.#enabled) return;
			const connected = src_default.isConnected(this.#panel);
			if (connected) this.#description?.refresh();
			if (connected && this.#transition?.direction !== "out") {
				this.update();
				return;
			}
			if (!src_default.triggerOne(this.node, `show.ui.${this.constructor.DATA_KEY}`) || !this.node) return;
			this.refresh();
			if (!this.node) return;
			if (!connected) {
				this.#show();
				if (!supportsStartingStyle) src_default.css(this.#panel, "opacity");
			}
			const transition = { direction: "in" };
			this.#transition = transition;
			src_default.addClass(this.#panel, "show");
			waitForTransition(this.#panel, ["opacity"], { toggle: this.node }).then(({ toggle }) => {
				if (this.#transition !== transition) return;
				this.#transition = null;
				src_default.triggerEvent(toggle, `shown.ui.${this.constructor.DATA_KEY}`);
			});
		}
		/**
		* Toggles the panel.
		* @param {{force?: boolean}} [options] The toggle options. Force defaults to `true`.
		*/
		toggle({ force = true } = {}) {
			if (src_default.isConnected(this.#panel) && this.#transition?.direction !== "out") this.hide({ force });
			else this.show();
		}
		/**
		* Updates the panel position.
		*/
		update() {
			this.#popper?.update();
		}
		/**
		* A modal must close its panel even when interaction triggers are disabled.
		*/
		#events() {
			const triggers = this.options.trigger.split(" ");
			const key = this.constructor.DATA_KEY;
			const show = () => this.show();
			const hide = () => this.hide({ force: false });
			if (triggers.includes("hover")) {
				this.listen(this.node, `mouseover.ui.${key}`, show);
				this.listen(this.node, `mouseout.ui.${key}`, hide);
			}
			if (triggers.includes("focus")) {
				this.listen(this.node, `focus.ui.${key}`, show);
				this.listen(this.node, `blur.ui.${key}`, hide);
			}
			if (triggers.includes("click")) this.listen(this.node, `click.ui.${key}`, (event) => {
				event.preventDefault();
				this.toggle({ force: false });
			});
			const modal = src_default.closest(this.node, ".modal").shift();
			if (modal) this.listen(modal, "hide.ui.modal", () => this.hide());
		}
		/**
		* Appends and positions the panel element.
		*/
		#show() {
			if (this.options.appendTo) src_default.append(this.options.appendTo, this.#panel);
			else src_default.after(this.node, this.#panel);
			this.#description = describeWith(this.node, this.#panel, this.constructor.DATA_KEY);
			this.#popper = new popper_default(this.#panel, {
				reference: this.node,
				topLayer: this.options.topLayer && !this.options.appendTo,
				arrow: this.#arrow,
				placement: this.options.placement,
				position: this.options.position,
				fixed: this.options.fixed,
				spacing: this.options.spacing,
				minContact: this.options.minContact
			});
			window$1.requestAnimationFrame(() => {
				this.update();
			});
		}
	};

// src/js/popover/popover.js
/** @import { Placement, Position } from '../popper/popper.js'; */
	/**
	* @typedef {object} PopoverOptions
	* @property {string} [template] The popover markup template.
	* @property {string|null} [customClass=null] An additional class for the popover.
	* @property {boolean} [topLayer=true] Use the native top layer unless appendTo is set.
	* @property {boolean} [animation=true] Whether to animate the popover.
	* @property {boolean} [enable=true] Whether the popover starts enabled.
	* @property {boolean} [html=false] Whether title and content may contain HTML.
	* @property {string|HTMLElement|null} [appendTo=null] The popover container.
	* @property {false|((input: string) => string)} [sanitize] The HTML sanitizer, or `false` to disable sanitization.
	* @property {string} [trigger='click'] The space-separated interaction triggers.
	* @property {Placement} [placement='auto'] The preferred popover placement.
	* @property {Position} [position='center'] The popover alignment.
	* @property {boolean} [fixed=false] Whether to preserve the preferred placement.
	* @property {number} [spacing=3] The spacing from the reference element.
	* @property {number|false} [minContact=false] The minimum contact with the reference element.
	* @property {string} [title] The popover title.
	* @property {string} [content] The popover body content.
	*/
	/**
	* Controls a popover anchored to a reference element.
	* @augments {FloatingPanel<PopoverOptions>}
	*/
	var Popover = class extends FloatingPanel {
		/** @type {PopoverOptions} */
		static defaults = {
			...FloatingPanel.defaults,
			template: "<div class=\"popover\" role=\"tooltip\"><div class=\"popover-arrow\"></div><h3 class=\"popover-header\"></h3><div class=\"popover-body\"></div></div>",
			trigger: "click",
			spacing: 3
		};
		/**
		* @param {HTMLElement} panel The rendered template.
		* @param {string} title The resolved title.
		* @param {(element: HTMLElement, value: string) => void} setContent Writes sanitized content.
		*/
		renderContent(panel, title, setContent) {
			const header = src_default.findOne(".popover-header", panel);
			const content = src_default.hasDataset(this.node, "uiContent") ? src_default.getDataset(this.node, "uiContent") : this.options.content || "";
			setContent(header, title);
			if (title) src_default.show(header);
			else src_default.hide(header);
			setContent(src_default.findOne(".popover-body", panel), content);
		}
	};

// src/js/popover/index.js
	initComponent("popover", Popover);
	var popover_default = Popover;

// src/js/provider-request.js
/**
	* Tracks one replaceable provider request, including synchronous reentry during cancellation.
	*/
	var ProviderRequest = class {
		#pending = null;
		/**
		* Cancels the active request even if its provider ignores the abort signal.
		*/
		cancel() {
			this.#replace(null);
		}
		/**
		* Delivers only the current result. Provider failures are separate from errors in the receiver.
		* @template T
		* @param {(signal: AbortSignal) => T|PromiseLike<T>} provider Starts the request.
		* @param {(value: T|undefined, signal: AbortSignal, error?: *) => void} receive Handles a settled request.
		* @returns {Promise<void>} Resolves after delivery or cancellation.
		*/
		async run(provider, receive) {
			const controller = new window$1.AbortController();
			const { signal } = controller;
			const cancelled = new Promise((resolve) => signal.addEventListener("abort", () => resolve(), { once: true }));
			const pending = {
				controller,
				result: null
			};
			this.#replace(pending);
			if (signal.aborted) return;
			let value;
			let error;
			try {
				pending.result = provider(signal);
				if (signal.aborted) cancelResult(pending.result);
				value = await Promise.race([pending.result, cancelled]);
			} catch (reason) {
				error = reason;
			}
			if (signal.aborted) return;
			pending.result = null;
			try {
				receive(value, signal, error);
			} finally {
				if (this.#pending === pending) this.#pending = null;
			}
		}
		/**
		* Publish the replacement first so a request started by an abort hook takes precedence.
		* @param {{controller: AbortController, result: *}|null} next The next request, if any.
		*/
		#replace(next) {
			const previous = this.#pending;
			this.#pending = next;
			if (previous) {
				previous.controller.abort();
				cancelResult(previous.result);
			}
		}
	};

// src/js/tab/helpers.js
/**
	* Gets the tab controls in the same tab list as a control.
	* @param {HTMLElement} node The tab control.
	* @returns {HTMLElement[]} The tab controls.
	*/
	function getTabGroup(node) {
		const tabList = src_default.closest(node, ".nav, [role=\"tablist\"]").shift() || src_default.parent(node).shift();
		return tabList ? src_default.find("[data-ui-toggle=\"tab\"]", tabList) : [node];
	}

// src/js/tab/tab.js
/**
	* Controls a tab trigger and its associated panel.
	*/
	var Tab = class extends BaseComponent {
		#siblings = null;
		#target = null;
		#transition = null;
		/**
		* Creates a Tab.
		* @param {HTMLElement} node The input node.
		*/
		constructor(node) {
			super(node);
			try {
				const selector = getTargetSelector(this.node);
				this.#target = src_default.findOne(selector);
				this.#siblings = getTabGroup(this.node).filter((node) => !src_default.isSame(node, this.node));
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/** @inheritdoc */
		dispose() {
			this.#siblings = null;
			this.#target = null;
			this.#transition = null;
			super.dispose();
		}
		/**
		* Hides the current tab.
		*/
		hide() {
			if (!src_default.hasClass(this.#target, "active") || !src_default.triggerOne(this.node, "hide.ui.tab")) return;
			this.#hide();
			src_default.triggerEvent(this.node, "hidden.ui.tab");
		}
		/**
		* Hides the active tab and shows the current tab.
		*/
		show() {
			if (src_default.hasClass(this.#target, "active")) return;
			const active = this.#siblings.find((sibling) => src_default.hasClass(sibling, "active"));
			const canHide = !active || src_default.triggerOne(active, "hide.ui.tab");
			const canShow = src_default.triggerOne(this.node, "show.ui.tab");
			if (!canHide || !canShow) return;
			if (active) this.constructor.init(active).#hide();
			this.#show();
			if (active) src_default.triggerEvent(active, "hidden.ui.tab");
		}
		/**
		* Hides the current tab without checking its state or events.
		*/
		#hide() {
			this.#transition = null;
			src_default.removeClass(this.#target, "active show");
			src_default.removeClass(this.node, "active");
			src_default.setAttribute(this.node, { "aria-selected": false });
		}
		/**
		* Shows the current tab without checking its state or events.
		*/
		#show() {
			const transition = {};
			this.#transition = transition;
			src_default.addClass(this.#target, "active");
			src_default.addClass(this.node, "active");
			src_default.setAttribute(this.node, { "aria-selected": true });
			showWithFade(this.#target, { toggle: this.node }).then(({ toggle }) => {
				if (this.#transition !== transition) return;
				this.#transition = null;
				src_default.triggerEvent(toggle, "shown.ui.tab");
			});
		}
	};

// src/js/tab/index.js
	initComponent("tab", Tab);
	src_default.addEventDelegate(document, "click.ui.tab keydown.ui.tab", "[data-ui-toggle=\"tab\"]", (event) => {
		if (event.code && event.code !== "Space") return;
		event.preventDefault();
		Tab.init(event.currentTarget).show();
	});
	src_default.addEventDelegate(document, "keydown.ui.tab", "[data-ui-toggle=\"tab\"]", (event) => {
		const tabs = getTabGroup(event.currentTarget).filter((node) => !src_default.is(node, ":disabled, .disabled"));
		const index = tabs.indexOf(event.currentTarget);
		if (index < 0) return;
		let newTarget;
		switch (event.code) {
			case "ArrowDown":
			case "ArrowRight":
				newTarget = tabs[index + 1];
				break;
			case "ArrowLeft":
			case "ArrowUp":
				newTarget = tabs[index - 1];
				break;
			case "Home":
				newTarget = tabs[0];
				break;
			case "End":
				newTarget = tabs.at(-1);
				break;
			default: return;
		}
		if (!newTarget || src_default.isSame(newTarget, event.currentTarget)) return;
		event.preventDefault();
		src_default.focus(newTarget);
		Tab.init(newTarget).show();
	});
	var tab_default = Tab;

// src/js/toast/toast.js
/**
	* @typedef {object} ToastOptions
	* @property {boolean} [autohide=true] Whether to hide the toast automatically.
	* @property {number} [delay=5000] The autohide delay in milliseconds.
	*/
	/**
	* Controls a transient toast notification.
	* @augments {BaseComponent<ToastOptions>}
	*/
	var Toast = class extends BaseComponent {
		/** @type {ToastOptions} */
		static defaults = {
			autohide: true,
			delay: 5e3
		};
		#releaseDisplay = null;
		#timer = null;
		#transitioning;
		/** @inheritdoc */
		dispose() {
			clearTimeout(this.#timer);
			this.#releaseDisplay?.();
			this.#releaseDisplay = null;
			this.#timer = null;
			this.#transitioning = false;
			super.dispose();
		}
		/**
		* Hides the toast.
		*/
		hide() {
			if (this.#transitioning || !src_default.hasClass(this.node, "show") || !src_default.triggerOne(this.node, "hide.ui.toast")) return;
			clearTimeout(this.#timer);
			this.#timer = null;
			this.#transitioning = true;
			src_default.css(this.node, "opacity");
			src_default.removeClass(this.node, "show");
			waitForTransition(this.node, ["opacity"]).then(({ node }) => {
				if (!this.node) return;
				try {
					this.#setDisplay("none");
				} finally {
					this.#transitioning = false;
				}
				src_default.triggerEvent(node, "hidden.ui.toast");
			});
		}
		/**
		* Shows the toast.
		*/
		show() {
			if (this.#transitioning || src_default.hasClass(this.node, "show") || !src_default.triggerOne(this.node, "show.ui.toast")) return;
			clearTimeout(this.#timer);
			this.#setDisplay("");
			this.#timer = null;
			this.#transitioning = true;
			showWithFade(this.node).then(({ node }) => {
				if (!this.node) return;
				if (this.options.autohide) this.#timer = setTimeout(() => {
					this.#timer = null;
					this.hide();
				}, this.options.delay);
				this.#transitioning = false;
				src_default.triggerEvent(node, "shown.ui.toast");
			});
		}
		/**
		* Updates visibility while preserving the original display declaration until disposal.
		* @param {string} display The temporary display value.
		*/
		#setDisplay(display) {
			if (this.#releaseDisplay) src_default.setStyle(this.node, { display }, null, { important: true });
			else this.#releaseDisplay = src_default.setStyleLock(this.node, "display", display, { important: true });
		}
	};

// src/js/toast/index.js
	initComponent("toast", Toast);
	src_default.addEventDelegate(document, "click.ui.toast", "[data-ui-dismiss=\"toast\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".toast");
		Toast.init(target, { autohide: false }).hide();
	});
	var toast_default = Toast;

// src/js/tooltip/tooltip.js
/** @import { Placement, Position } from '../popper/popper.js'; */
	/**
	* @typedef {object} TooltipOptions
	* @property {string} [template] The tooltip markup template.
	* @property {string|null} [customClass=null] An additional class for the tooltip.
	* @property {boolean} [topLayer=true] Use the native top layer unless appendTo is set.
	* @property {boolean} [animation=true] Whether to animate the tooltip.
	* @property {boolean} [enable=true] Whether the tooltip starts enabled.
	* @property {boolean} [html=false] Whether the title may contain HTML.
	* @property {string} [trigger='hover focus'] The space-separated interaction triggers.
	* @property {string|HTMLElement|null} [appendTo=null] The tooltip container.
	* @property {false|((input: string) => string)} [sanitize] The HTML sanitizer, or `false` to disable sanitization.
	* @property {Placement} [placement='auto'] The preferred tooltip placement.
	* @property {Position} [position='center'] The tooltip alignment.
	* @property {boolean} [fixed=false] Whether to preserve the preferred placement.
	* @property {number} [spacing=2] The spacing from the reference element.
	* @property {number|false} [minContact=false] The minimum contact with the reference element.
	* @property {string} [title] The tooltip title.
	*/
	/**
	* Controls a tooltip anchored to a reference element.
	* @augments {FloatingPanel<TooltipOptions>}
	*/
	var Tooltip = class extends FloatingPanel {
		/** @type {TooltipOptions} */
		static defaults = {
			...FloatingPanel.defaults,
			template: "<div class=\"tooltip\" role=\"tooltip\"><div class=\"tooltip-arrow\"></div><div class=\"tooltip-inner\"></div></div>",
			trigger: "hover focus",
			spacing: 2
		};
		/**
		* @param {HTMLElement} panel The rendered template.
		* @param {string} title The resolved title.
		* @param {(element: HTMLElement, value: string) => void} setContent Writes sanitized content.
		*/
		renderContent(panel, title, setContent) {
			setContent(src_default.findOne(".tooltip-inner", panel), title);
		}
	};

// src/js/tooltip/index.js
	initComponent("tooltip", Tooltip);
	var tooltip_default = Tooltip;

// src/js/clipboard/index.js
	src_default.addEventDelegate(document, "click", "[data-ui-toggle=\"clipboard\"]", (event) => {
		event.preventDefault();
		const node = event.currentTarget;
		let { action = "copy", text = null } = getDataset(node);
		if (!["copy", "cut"].includes(action)) throw new Error("Invalid clipboard action");
		let input;
		if (!text) {
			const target = getTarget(node);
			if (src_default.is(target, "input, textarea")) {
				input = target;
				text = src_default.getValue(input);
			} else text = src_default.getText(target);
		}
		const customText = !input;
		if (customText) {
			input = src_default.create("textarea", {
				class: "visually-hidden position-fixed",
				value: text
			});
			src_default.append(document.body, input);
		}
		src_default.select(input);
		if (src_default.exec(action)) src_default.triggerEvent(node, "copied.ui.clipboard", { data: {
			action,
			text
		} });
		if (customText) src_default.detach(input);
	});

// src/js/ripple/index.js
	src_default.addEventDelegate(document, "click.ui.ripple", ".ripple", (event) => {
		if (event.button !== 0) return;
		const target = event.currentTarget;
		const pos = src_default.position(target, { offset: true });
		const width = src_default.width(target);
		const height = src_default.height(target);
		const scaleMultiple = Math.max(width, height);
		const isFixed = src_default.isFixed(target);
		const mouseX = isFixed ? event.clientX : event.pageX;
		const mouseY = isFixed ? event.clientY : event.pageY;
		const prevRipple = src_default.findOne(":scope > .ripple-effect", target);
		if (prevRipple) src_default.remove(prevRipple);
		const ripple = src_default.create("span", {
			class: "ripple-effect",
			style: {
				left: mouseX - pos.x,
				top: mouseY - pos.y
			}
		});
		src_default.setStyle(ripple, { "--ui-ripple-scale": scaleMultiple });
		src_default.append(target, ripple);
		if (!supportsStartingStyle) src_default.css(ripple, "transform");
		src_default.addClass(ripple, "show");
		waitForTransition(ripple, ["transform", "opacity"]).then(({ node }) => {
			src_default.detach(node);
		});
	});

// src/js/text-expand/index.js
	src_default.addEventDelegate(document, "change.ui.expand input.ui.expand", ".text-expand", (event) => {
		const textArea = event.currentTarget;
		if (src_default.css(textArea, "field-sizing") === "content") return;
		src_default.setStyle(textArea, { height: "inherit" });
		let newHeight = src_default.height(textArea, { boxSize: src_default.SCROLL_BOX });
		newHeight += Number.parseInt(src_default.css(textArea, "borderTop"));
		newHeight += Number.parseInt(src_default.css(textArea, "borderBottom"));
		src_default.setStyle(textArea, { height: `${newHeight}px` });
	});

// src/js/bundle.js
	src_default.registerGlobals();

exports.Alert = alert_default;
exports.BaseComponent = BaseComponent;
exports.Button = button_default;
exports.Carousel = carousel_default;
exports.Collapse = collapse_default;
exports.Dropdown = dropdown_default;
exports.FocusTrap = focus_trap_default;
exports.Modal = modal_default;
exports.Offcanvas = offcanvas_default;
exports.Popover = popover_default;
exports.Popper = popper_default;
exports.ProviderRequest = ProviderRequest;
exports.Tab = tab_default;
exports.Toast = toast_default;
exports.Tooltip = tooltip_default;
exports.cancelResult = cancelResult;
exports.createMenuPopper = createMenuPopper;
exports.generateId = generateId;
exports.getClickTarget = getClickTarget;
exports.getDataset = getDataset;
exports.getPosition = getPosition;
exports.getScrollContainer = getScrollContainer;
exports.getScrollbarSize = getScrollbarSize;
exports.getTarget = getTarget;
exports.getTargetSelector = getTargetSelector;
exports.getTouchPositions = getTouchPositions;
exports.initComponent = initComponent;
exports.lockScrollPadding = lockScrollPadding;
exports.lockStyles = lockStyles;
exports.lockStylesCounterFactory = lockStylesCounterFactory;
exports.menuSearch = menuSearch;
exports.restoreMenuFocus = restoreMenuFocus;
exports.sizeInputToContent = sizeInputToContent;
exports.supportsStartingStyle = supportsStartingStyle;
exports.syncMenuFocus = syncMenuFocus;
exports.waitForTransition = waitForTransition;
});
//# sourceMappingURL=frost-ui-bundle.js.map