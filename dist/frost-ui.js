(function(global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ?  factory(exports, require("@fr0st/query")) :
  typeof define === 'function' && define.amd ? define(['exports', "@fr0st/query"], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.UI = {}), global.fQuery));
})(this, function(exports, _fr0st_query) {
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) {
				if (!__hasOwnProp.call(to, key) && key !== except) {
					desc = __getOwnPropDesc(from, key);
					__defProp(to, key, {
						get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
						enumerable: !desc || desc.enumerable
					});
				}
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));

_fr0st_query = __toESM(_fr0st_query, 1);

// src/js/globals.js
	var document = _fr0st_query.default.getContext();
	var window = _fr0st_query.default.getWindow();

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
		_fr0st_query.default.setAttribute(panel, { id });
		const sync = (visible) => {
			const ids = (_fr0st_query.default.getAttribute(trigger, "aria-describedby") || "").split(/\s+/).filter(Boolean);
			if (ids.includes(id) === visible) return;
			const next = visible ? [...ids, id] : ids.filter((value) => value !== id);
			if (next.length) _fr0st_query.default.setAttribute(trigger, { "aria-describedby": next.join(" ") });
			else _fr0st_query.default.removeAttribute(trigger, "aria-describedby");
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
			const id = `${prefix}-${_fr0st_query.default._randomString(5)}`;
			if (_fr0st_query.default.findOneById(id)) continue;
			return id;
		}
	}
	/**
	* Gets normalized UI data attributes from an element.
	* @param {HTMLElement} node The input node.
	* @returns {Record<string, *>} The normalized data.
	*/
	function getDataset(node) {
		const dataset = _fr0st_query.default.getDataset(node);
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
		Object.defineProperty(_fr0st_query.default.QuerySet.prototype, key, {
			configurable: true,
			enumerable: false,
			value(a, ...args) {
				let settings;
				let method;
				let firstResult;
				if (_fr0st_query.default._isObject(a)) settings = a;
				else if (_fr0st_query.default._isString(a)) method = a;
				for (const [index, node] of this.get().entries()) {
					if (!_fr0st_query.default._isElement(node)) continue;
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
		if (selector && selector !== "#") target = _fr0st_query.default.findOne(selector);
		else if (closestSelector) target = _fr0st_query.default.closest(node, closestSelector).shift();
		if (!target) throw new Error("Target not found");
		return target;
	}
	/**
	* Gets the target selector declared by a control.
	* @param {HTMLElement} node The input node.
	* @returns {string|null} The target selector, or `null` if none is declared.
	*/
	function getTargetSelector(node) {
		return _fr0st_query.default.getDataset(node, "uiTarget") || _fr0st_query.default.getAttribute(node, "href");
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
					if (Array.isArray(value)) value = _fr0st_query.default._extend([], value);
					else if (_fr0st_query.default._isPlainObject(value)) value = mergeOptions(_fr0st_query.default._isPlainObject(options[key]) ? options[key] : {}, value);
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
			if (!_fr0st_query.default._isElement(node)) return null;
			const instance = _fr0st_query.default.getData(node, this.DATA_KEY);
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
			if (!_fr0st_query.default._isElement(node)) throw new TypeError("Component must be created on an element.");
			this.#node = node;
			this.#options = Object.freeze(mergeOptions(this.constructor.defaults, getDataset(this.#node), options));
			this.listen(this.#node, this.constructor.REMOVE_EVENT, () => {
				this.dispose();
			});
			_fr0st_query.default.setData(this.#node, { [this.constructor.DATA_KEY]: this });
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
			const timer = window.setTimeout(() => {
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
				for (const timer of this.#resetTimers) window.clearTimeout(timer);
				this.#resetTimers.clear();
			}
			if (this.constructor.getInstance(this.#node) === this) _fr0st_query.default.removeData(this.#node, this.constructor.DATA_KEY);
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
			const hidden = _fr0st_query.default.hasClass(node, hideClass);
			const tabIndex = _fr0st_query.default.getAttribute(node, "tabindex");
			const ariaHidden = _fr0st_query.default.getAttribute(node, "aria-hidden");
			this.#cleanups.push(() => {
				if (hidden) _fr0st_query.default.addClass(node, hideClass);
				else _fr0st_query.default.removeClass(node, hideClass);
				for (const [name, value] of [["tabindex", tabIndex], ["aria-hidden", ariaHidden]]) if (value === null) _fr0st_query.default.removeAttribute(node, name);
				else _fr0st_query.default.setAttribute(node, { [name]: value });
			});
			_fr0st_query.default.addClass(node, hideClass);
			_fr0st_query.default.setAttribute(node, {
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
			const nodes = [...(0, _fr0st_query.default)(selector).get()];
			const listener = (event) => callback(event);
			const { capture = false, delegate = null } = options;
			this.#cleanups.push(() => {
				_fr0st_query.default.removeEvent(nodes, events, listener, {
					capture,
					delegate
				});
			});
			_fr0st_query.default.addEvent(nodes, events, listener, options);
		}
		/**
		* Follows the control's current form, including explicit form associations.
		* @param {(event: Event) => void} callback Handles the reset before the native values change.
		*/
		listenFormReset(callback) {
			const root = _fr0st_query.default._callDomMethod(this.node, "getRootNode");
			const form = _fr0st_query.default.getProperty(this.node, "form");
			const targets = /* @__PURE__ */ new Set([this.node.ownerDocument, root]);
			if (form) targets.add(form);
			this.listen([...targets], `reset.ui.${this.constructor.DATA_KEY}`, (event) => {
				if (event.target !== _fr0st_query.default.getProperty(this.node, "form")) return;
				const currentRoot = _fr0st_query.default._callDomMethod(event.target, "getRootNode");
				if (event.currentTarget === (targets.has(currentRoot) ? currentRoot : form)) callback(event);
			}, { capture: true });
		}
	};

// src/js/helpers/transition.js
	var FALLBACK_PADDING = 50;
	var supportsStartingStyle = typeof window.CSSStartingStyleRule === "function";
	/**
	* Fades in a component without animating markup that starts visible.
	* @template {Record<string, *>} [Data=Record<string, *>]
	* @param {HTMLElement} node The component to show.
	* @param {Data} [data={}] Additional data to include in the transition result.
	* @returns {Promise<Data & {completed: boolean, node: HTMLElement}>} The transition result.
	*/
	function showWithFade(node, data = {}) {
		if (!supportsStartingStyle) {
			_fr0st_query.default.css(node, "opacity");
			_fr0st_query.default.addClass(node, "show");
			return waitForTransition(node, ["opacity"], data);
		}
		_fr0st_query.default.addClass(node, "show ui-entering");
		const transition = waitForTransition(node, ["opacity"], data);
		_fr0st_query.default.removeClass(node, "ui-entering");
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
		const transitions = node.getAnimations().filter((animation) => animation instanceof window.CSSTransition && (!properties.length || properties.includes(animation.transitionProperty)));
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
			window.clearTimeout(fallback);
			return results.every((transitionResult) => transitionResult.status === "fulfilled");
		});
		const timedOut = new Promise((resolve) => {
			fallback = window.setTimeout(() => resolve(false), endTime + FALLBACK_PADDING);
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
			if (this.#transitioning || !_fr0st_query.default.triggerOne(this.node, "close.ui.alert")) return;
			this.#transitioning = true;
			_fr0st_query.default.css(this.node, "opacity");
			_fr0st_query.default.removeClass(this.node, "show");
			waitForTransition(this.node, ["opacity"]).then(({ node }) => {
				_fr0st_query.default.detach(node);
				_fr0st_query.default.triggerEvent(node, "closed.ui.alert");
				_fr0st_query.default.remove(node);
				this.#transitioning = false;
			});
		}
	};

// src/js/alert/index.js
	initComponent("alert", Alert);
	_fr0st_query.default.addEventDelegate(document, "click.ui.alert", "[data-ui-dismiss=\"alert\"]", (event) => {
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
			_fr0st_query.default.toggleClass(this.node, "active");
			const active = _fr0st_query.default.hasClass(this.node, "active");
			_fr0st_query.default.setAttribute(this.node, { "aria-pressed": active });
		}
	};

// src/js/button/index.js
	initComponent("button", Button);
	_fr0st_query.default.addEventDelegate(document, "click.ui.button keydown.ui.button", "[data-ui-toggle=\"button\"]", (event) => {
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
		const oldIndicator = _fr0st_query.default.find(".active[data-ui-slide-to]", carousel);
		const newIndicator = _fr0st_query.default.find("[data-ui-slide-to=\"" + index + "\"]", carousel);
		_fr0st_query.default.removeClass(oldIndicator, "active");
		_fr0st_query.default.addClass(newIndicator, "active");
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
				this.#rtl = _fr0st_query.default.css(this.node, "direction") === "rtl";
				this.#items = _fr0st_query.default.find(".carousel-item", this.node);
				this.#index = this.#items.findIndex((item) => _fr0st_query.default.hasClass(item, "active"));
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
			if (!_fr0st_query.default.isHidden(document)) this.slide(1);
			else this.#setTimer();
		}
		/** @inheritdoc */
		dispose() {
			if (!this.node) return;
			if (this.#sliding) updateIndicators(this.node, this.#index);
			this.#resetDrag();
			_fr0st_query.default.removeClass(this.#items, "carousel-item-next carousel-item-prev");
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
					if (_fr0st_query.default.is(target, "input, select")) return;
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
					if (event.button || this.#sliding || !_fr0st_query.default.is(event.target, ":disabled, .disabled") && (_fr0st_query.default.is(event.target, "[data-ui-slide-to], [data-ui-slide], a, button, input, textarea, select") || _fr0st_query.default.closest(event.target, "[data-ui-slide], a, button", (parent) => _fr0st_query.default.isSame(parent, this.node) || _fr0st_query.default.is(parent, ":disabled, .disabled")).length)) return false;
					this.#clearTimer();
					this.#sliding = true;
					_fr0st_query.default.addClass(this.node, "carousel-dragging");
					startX = getPosition(event).x;
					index = null;
					progress = 0;
					direction = null;
				};
				const moveHandler = (event) => {
					if (!this.node || !this.#sliding) return;
					const currentX = getPosition(event).x;
					const scrollX = _fr0st_query.default.width(this.node) / 2;
					if (!Number.isFinite(scrollX) || scrollX <= 0) {
						this.#resetDrag();
						this.#setTimer();
						return;
					}
					let inlineDiffX = currentX - startX;
					if (this.#rtl) inlineDiffX *= -1;
					if (!this.options.wrap) inlineDiffX = _fr0st_query.default._clamp(inlineDiffX, -(this.#items.length - 1 - this.#index) * scrollX, this.#index * scrollX);
					progress = _fr0st_query.default._map(Math.abs(inlineDiffX), 0, scrollX, 0, 1);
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
						this.#releaseTransitionScale = _fr0st_query.default.setStyleLock(this.node, "--ui-carousel-transition-scale", progressRemaining);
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
					_fr0st_query.default.addClass(nodeOut, transitionClass);
					_fr0st_query.default.removeClass(this.node, "carousel-dragging");
					_fr0st_query.default.css(nodeIn, "transform");
					_fr0st_query.default.setStyle([nodeIn, nodeOut], { transform: "" });
					Promise.all([waitForTransition(nodeIn, ["transform"], {
						carousel: this.node,
						index: this.#index,
						nodeOut,
						transitionClass
					}), waitForTransition(nodeOut, ["transform"])]).then(([{ carousel, index, transitionClass }, { node: nodeOut }]) => {
						if (!this.node) return;
						_fr0st_query.default.removeClass(nodeOut, transitionClass);
						this.#resetDrag();
						updateIndicators(carousel, index);
						this.#setTimer();
					});
				};
				const dragHandler = _fr0st_query.default.mouseDragFactory(downHandler, moveHandler, upHandler);
				this.listen(this.node, "mousedown.ui.carousel touchstart.ui.carousel", dragHandler);
			}
		}
		/**
		* Releases the temporary styles and state owned by a drag.
		*/
		#resetDrag() {
			for (const node of this.#styleLocks.keys()) this.#resetStyles(node);
			this.#releaseTransitionScale?.();
			_fr0st_query.default.removeClass(this.node, "carousel-dragging");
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
			_fr0st_query.default.addClass(this.#items[this.#index], "active");
			_fr0st_query.default.removeClass(this.#items[oldIndex], "active");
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
				for (const [property, value] of Object.entries(styles)) if (locks.has(property)) _fr0st_query.default.setStyle(node, { [property]: value });
				else locks.set(property, _fr0st_query.default.setStyleLock(node, property, value));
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
			const interval = _fr0st_query.default.getDataset(this.#items[this.#index], "uiInterval");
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
			if (!_fr0st_query.default.triggerOne(this.node, "slide.ui.carousel", { data: eventData })) return;
			this.#clearTimer();
			this.#sliding = true;
			const nodeIn = this.#items[index];
			const nodeOut = this.#items[this.#index];
			const { enter, exit } = getTransitionClasses(direction);
			_fr0st_query.default.addClass(nodeIn, enter);
			_fr0st_query.default.css(nodeIn, "transform");
			this.#setIndex(index);
			_fr0st_query.default.addClass(nodeOut, exit);
			_fr0st_query.default.removeClass(nodeIn, enter);
			Promise.all([waitForTransition(nodeIn, ["transform"], {
				carousel: this.node,
				index: this.#index,
				transitionClass: exit
			}), waitForTransition(nodeOut, ["transform"])]).then(([{ carousel, index, transitionClass }, { node: nodeOut }]) => {
				if (!this.node) return;
				_fr0st_query.default.removeClass(nodeOut, transitionClass);
				updateIndicators(carousel, index);
				this.#sliding = false;
				this.#setTimer();
				_fr0st_query.default.triggerEvent(carousel, "slid.ui.carousel", { data: eventData });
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
	(0, _fr0st_query.default)(() => {
		const nodes = _fr0st_query.default.find("[data-ui-ride=\"carousel\"]");
		for (const node of nodes) Carousel.init(node);
	});
	_fr0st_query.default.addEventDelegate(document, "click.ui.carousel", "[data-ui-slide]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".carousel");
		const carousel = Carousel.init(target);
		if (_fr0st_query.default.getDataset(event.currentTarget, "uiSlide") === "prev") carousel.prev();
		else carousel.next();
	});
	_fr0st_query.default.addEventDelegate(document, "click.ui.carousel", "[data-ui-slide-to]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".carousel");
		const carousel = Carousel.init(target);
		const slideTo = _fr0st_query.default.getDataset(event.currentTarget, "uiSlideTo");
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
		return _fr0st_query.default.hasClass(node, "collapse-horizontal") ? "width" : "height";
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
				this.#triggers = _fr0st_query.default.find("[data-ui-toggle=\"collapse\"]").filter((trigger) => {
					const selector = getTargetSelector(trigger);
					return selector && _fr0st_query.default.is(this.node, selector);
				});
				if (this.options.parent) this.#parent = _fr0st_query.default.closest(this.node, this.options.parent).shift();
			} catch (error) {
				this.dispose();
				throw error;
			}
		}
		/** @inheritdoc */
		dispose() {
			if (this.#transitioning) {
				_fr0st_query.default.removeClass(this.node, "collapsing");
				_fr0st_query.default.addClass(this.node, "collapse");
				_fr0st_query.default.addClass(this.#triggers, "collapsed");
				_fr0st_query.default.setAttribute(this.#triggers, { "aria-expanded": false });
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
			if (this.#transitioning || !_fr0st_query.default.hasClass(this.node, "show") || !_fr0st_query.default.triggerOne(this.node, "hide.ui.collapse")) return;
			const dimension = getDimension(this.node);
			const releaseDimension = _fr0st_query.default.setStyleLock(this.node, dimension, _fr0st_query.default.rect(this.node)[dimension]);
			this.#releaseDimension = releaseDimension;
			this.#transitioning = true;
			_fr0st_query.default.css(this.node, dimension);
			_fr0st_query.default.addClass(this.node, "collapsing");
			_fr0st_query.default.removeClass(this.node, "collapse show");
			_fr0st_query.default.addClass(this.#triggers, "collapsed");
			_fr0st_query.default.setStyle(this.node, { [dimension]: 0 });
			waitForTransition(this.node, [dimension], { triggers: this.#triggers }).then(({ node, triggers }) => {
				if (!this.node) return;
				_fr0st_query.default.removeClass(node, "collapsing");
				_fr0st_query.default.addClass(node, "collapse");
				this.#releaseDimension();
				_fr0st_query.default.setAttribute(triggers, { "aria-expanded": false });
				this.#releaseDimension = null;
				this.#transitioning = false;
				_fr0st_query.default.triggerEvent(node, "hidden.ui.collapse");
			});
		}
		/**
		* Shows the collapsible element.
		*/
		show() {
			if (this.#transitioning || _fr0st_query.default.hasClass(this.node, "show")) return;
			const collapses = [];
			if (this.#parent) {
				const siblings = _fr0st_query.default.find(".collapse.show, .collapsing", this.#parent);
				for (const sibling of siblings) {
					const collapse = this.constructor.init(sibling);
					if (!_fr0st_query.default.isSame(this.#parent, collapse.#parent)) continue;
					if (collapse.#transitioning) return;
					collapses.push(collapse);
				}
			}
			if (!_fr0st_query.default.triggerOne(this.node, "show.ui.collapse")) return;
			for (const collapse of collapses) collapse.hide();
			const dimension = getDimension(this.node);
			const releaseDimension = _fr0st_query.default.setStyleLock(this.node, dimension, 0);
			this.#releaseDimension = releaseDimension;
			this.#transitioning = true;
			_fr0st_query.default.removeClass(this.node, "collapse");
			_fr0st_query.default.addClass(this.node, "collapsing");
			_fr0st_query.default.removeClass(this.#triggers, "collapsed");
			const size = _fr0st_query.default[dimension](this.node, { boxSize: _fr0st_query.default.SCROLL_BOX });
			_fr0st_query.default.setStyle(this.node, { [dimension]: size });
			waitForTransition(this.node, [dimension], { triggers: this.#triggers }).then(({ node, triggers }) => {
				if (!this.node) return;
				_fr0st_query.default.removeClass(node, "collapsing");
				_fr0st_query.default.addClass(node, "collapse show");
				this.#releaseDimension();
				_fr0st_query.default.setAttribute(triggers, { "aria-expanded": true });
				this.#releaseDimension = null;
				this.#transitioning = false;
				_fr0st_query.default.triggerEvent(node, "shown.ui.collapse");
			});
		}
		/**
		* Toggles the collapsible element.
		*/
		toggle() {
			if (_fr0st_query.default.hasClass(this.node, "show")) this.hide();
			else this.show();
		}
	};

// src/js/collapse/index.js
	initComponent("collapse", Collapse);
	_fr0st_query.default.addEventDelegate(document, "click.ui.collapse", "[data-ui-toggle=\"collapse\"]", (event) => {
		event.preventDefault();
		const selector = getTargetSelector(event.currentTarget);
		const collapses = _fr0st_query.default.find(selector).map((target) => Collapse.init(target));
		const show = !collapses.some((collapse) => _fr0st_query.default.hasClass(collapse.node, "show"));
		for (const collapse of collapses) if (show) collapse.show();
		else collapse.hide();
	});
	var collapse_default = Collapse;

// src/js/helpers/click-target.js
/** @type {EventTarget|null|undefined} */
	var clickTarget;
	_fr0st_query.default.addEvent(window, "mousedown.ui", (event) => {
		clickTarget = event.target;
	}, { capture: true });
	_fr0st_query.default.addEvent(window, "mouseup.ui", () => {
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
		nodes = (0, _fr0st_query.default)(nodes).get();
		const releases = [];
		const release = () => {
			while (releases.length) releases.pop()();
		};
		try {
			for (const [property, value] of Object.entries(styles)) releases.push(_fr0st_query.default.setStyleLock(nodes, property, value));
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
			nodes = _fr0st_query.default._unique((0, _fr0st_query.default)(nodes).get());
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
							release: lockStyles(node, _fr0st_query.default._isFunction(styles) ? styles(node) : styles),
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
		const div = _fr0st_query.default.create("div", { style: {
			width: "100px",
			height: "100px",
			overflow: "scroll",
			position: "absolute",
			top: "-9999px"
		} });
		_fr0st_query.default.append(document.body, div);
		scrollbarSize = _fr0st_query.default.getProperty(div, "offsetWidth") - _fr0st_query.default.width(div);
		_fr0st_query.default.detach(div);
		return scrollbarSize;
	}
	/**
	* Gets the scrollbar size for an element and axis.
	* @param {HTMLElement|Window} [node=window] The viewport element or window.
	* @param {HTMLElement|Document} [scrollNode=document] The scrolling element or document.
	* @param {Axis} [axis='y'] The axis to measure.
	* @returns {number} The scrollbar size.
	*/
	function getScrollbarSize(node = window, scrollNode = document, axis) {
		if (scrollbarSize === 0) return 0;
		const method = axis === "x" ? "width" : "height";
		const size = _fr0st_query.default[method](node);
		if (_fr0st_query.default[method](scrollNode, { boxSize: _fr0st_query.default.SCROLL_BOX }) > size) return calculateScrollbarSize();
		return 0;
	}
	/**
	* Gets the visible bounding rectangle of an element or window, excluding scrollbars.
	* @param {HTMLElement|Window} node The viewport element or window.
	* @param {HTMLElement|Document} scrollNode The scrolling element or document.
	* @returns {BoundingRect} The visible bounding rectangle.
	*/
	function getScrollContainer(node, scrollNode) {
		const isWindow = _fr0st_query.default._isWindow(node);
		const rect = isWindow ? getWindowContainer(node) : _fr0st_query.default.rect(node, { offset: true });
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
		const scrollX = _fr0st_query.default.getScrollX(node);
		const scrollY = _fr0st_query.default.getScrollY(node);
		const width = _fr0st_query.default.width(node);
		const height = _fr0st_query.default.height(node);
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
		nodes = _fr0st_query.default._unique(nodes);
		const scrollSizeY = nodes.length ? getScrollbarSize(window, document, "y") : 0;
		return scrollPaddingCounter(nodes, (node) => scrollSizeY ? { "padding-right": `${scrollSizeY + Number.parseInt(_fr0st_query.default.css(node, "paddingRight"))}px` } : {});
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
		resizeHandler = _fr0st_query.default.debounce(() => {
			for (const popper of poppers) popper.update();
		});
		_fr0st_query.default.addEvent(window, "resize.ui.popper", resizeHandler);
		scrollHandler = _fr0st_query.default.debounce((event) => {
			for (const popper of poppers) {
				if (!popper.shouldUpdateForScroll(event.target)) continue;
				popper.update();
			}
		});
		_fr0st_query.default.addEvent(document, "scroll.ui.popper", scrollHandler, {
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
		if (resizeHandler) _fr0st_query.default.removeEvent(window, "resize.ui.popper", resizeHandler);
		if (scrollHandler) _fr0st_query.default.removeEvent(document, "scroll.ui.popper", scrollHandler);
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
		_fr0st_query.default.setStyle(popper.options.arrow, {
			position: "absolute",
			top: "",
			right: "",
			bottom: "",
			left: ""
		});
		const nodeBox = _fr0st_query.default.rect(popper.node, { offset: true });
		const arrowBox = _fr0st_query.default.rect(popper.options.arrow, { offset: true });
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
			arrowStyles.left = _fr0st_query.default._clamp(offset, min, max);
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
			arrowStyles.top = _fr0st_query.default._clamp(offset, min, max);
		}
		_fr0st_query.default.setStyle(popper.options.arrow, arrowStyles);
	}

// src/js/popper/top-layer.js
/**
	* Opens a manual popover without taking over an existing popover.
	* @param {HTMLElement} node The floating element.
	* @returns {(() => void)|null} Releases the top layer, or null if regular rendering is needed.
	*/
	function openTopLayer(node) {
		if (typeof node.showPopover !== "function" || typeof node.hidePopover !== "function" || node.hasAttribute("popover") || !_fr0st_query.default.isConnected(node)) return null;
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
				this.#rtl = _fr0st_query.default.css(this.options.reference, "direction") === "rtl";
				this.#placements = new Map([this.node, this.options.reference].map((node) => [node, _fr0st_query.default.getAttribute(node, "data-ui-placement")]));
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
			for (const [node, value] of this.#placements) if (value === null) _fr0st_query.default.removeAttribute(node, "data-ui-placement");
			else _fr0st_query.default.setAttribute(node, { "data-ui-placement": value });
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
			return _fr0st_query.default._isDocument(target) || _fr0st_query.default.hasDescendant(target, this.node) || _fr0st_query.default.hasDescendant(target, this.options.reference);
		}
		/**
		* Updates the popper position.
		*/
		update() {
			if (!_fr0st_query.default.isConnected(this.node)) return;
			if (this.#releaseTopLayer && !this.node.matches(":popover-open")) {
				this.#releaseTopLayer();
				this.#releaseTopLayer = openTopLayer(this.node);
			}
			if (!_fr0st_query.default.isVisible(this.node)) return;
			_fr0st_query.default.setStyle(this.node, { transform: "" });
			if (this.options.beforeUpdate) this.options.beforeUpdate(this.node, this.options.reference);
			const nodeBox = _fr0st_query.default.rect(this.node, { offset: true });
			const referenceBox = _fr0st_query.default.rect(this.options.reference, { offset: true });
			const windowBox = getScrollContainer(window, document);
			const positionParent = this.#releaseTopLayer ? null : _fr0st_query.default.offsetParent(this.node);
			const scrollParent = positionParent ? _fr0st_query.default.closest(this.node, (parent) => (_fr0st_query.default.isSame(parent, positionParent) || _fr0st_query.default.hasDescendant(parent, positionParent)) && [
				"overflow",
				"overflowX",
				"overflowY"
			].some((property) => ["auto", "scroll"].includes(_fr0st_query.default.css(parent, property))), document.body).shift() : null;
			const scrollBox = scrollParent ? getScrollContainer(scrollParent, scrollParent) : null;
			const containerBox = this.options.container ? _fr0st_query.default.rect(this.options.container, { offset: true }) : null;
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
			_fr0st_query.default.setDataset(this.options.reference, { uiPlacement: placement });
			_fr0st_query.default.setDataset(this.node, { uiPlacement: placement });
			const position = this.options.position;
			const offset = {
				x: Math.round(referenceBox.x),
				y: Math.round(referenceBox.y)
			};
			const positionBox = positionParent && !_fr0st_query.default.isSame(positionParent, document.body) ? _fr0st_query.default.rect(positionParent, { offset: true }) : null;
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
			offset.x -= Number.parseInt(_fr0st_query.default.css(this.node, "marginLeft"));
			offset.y -= Number.parseInt(_fr0st_query.default.css(this.node, "marginTop"));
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
				offset.x += _fr0st_query.default.getScrollX(positionParent);
				offset.y += _fr0st_query.default.getScrollY(positionParent);
			}
			_fr0st_query.default.setStyle(this.node, { transform: `translate3d(${offset.x}px , ${offset.y}px , 0)` });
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
				this.#menuNode = _fr0st_query.default.next(this.node, ".dropdown-menu").shift();
				if (this.options.reference) {
					if (this.options.reference === "parent") this.#referenceNode = _fr0st_query.default.parent(this.node).shift();
					else this.#referenceNode = _fr0st_query.default._isString(this.options.reference) ? _fr0st_query.default.findOne(this.options.reference) : this.options.reference;
				} else this.#referenceNode = this.node;
				if (this.#display !== "static" && _fr0st_query.default.closest(this.node, ".navbar-nav").length) this.#display = "static";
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
			return _fr0st_query.default.containsNode(this.#menuNode, target);
		}
		/** @inheritdoc */
		dispose() {
			if (this.#popper) this.#popper.dispose();
			this.#releaseDisplay?.();
			if (this.#transitioning) _fr0st_query.default.setAttribute(this.node, { "aria-expanded": _fr0st_query.default.hasClass(this.#menuNode, "show") });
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
			const focusNode = _fr0st_query.default.findOne(".dropdown-item:not(:disabled, .disabled, [tabindex=\"-1\"])", this.#menuNode);
			_fr0st_query.default.focus(focusNode);
		}
		/**
		* Hides the dropdown menu.
		*/
		hide() {
			if (this.#transitioning || !_fr0st_query.default.hasClass(this.#menuNode, "show") || !_fr0st_query.default.triggerOne(this.node, "hide.ui.dropdown")) return;
			const releaseDisplay = _fr0st_query.default.setStyleLock(this.#menuNode, "display", "block");
			this.#releaseDisplay = releaseDisplay;
			this.#transitioning = true;
			_fr0st_query.default.removeClass(this.#menuNode, "show");
			waitForTransition(this.#menuNode, ["opacity"], { toggle: this.node }).then(({ toggle }) => {
				if (!this.node) return;
				if (this.#popper) this.#popper.dispose();
				this.#releaseDisplay();
				_fr0st_query.default.setAttribute(toggle, { "aria-expanded": false });
				this.#popper = null;
				this.#releaseDisplay = null;
				this.#transitioning = false;
				_fr0st_query.default.triggerEvent(toggle, "hidden.ui.dropdown");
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
			return autoClose !== "outside" && !_fr0st_query.default.is(target, "form, input, textarea, select, option");
		}
		/**
		* Shows the dropdown menu.
		*/
		show() {
			if (this.#transitioning || _fr0st_query.default.hasClass(this.#menuNode, "show") || !_fr0st_query.default.triggerOne(this.node, "show.ui.dropdown")) return;
			const releaseDisplay = supportsStartingStyle ? null : _fr0st_query.default.setStyleLock(this.#menuNode, "display", "block");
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
				_fr0st_query.default.removeClass(this.#menuNode, "show");
				this.#transitioning = false;
				throw error;
			}
			window.requestAnimationFrame(() => {
				this.update();
			});
			transition.then(({ toggle }) => {
				if (!this.node) return;
				_fr0st_query.default.setAttribute(toggle, { "aria-expanded": true });
				this.#transitioning = false;
				_fr0st_query.default.triggerEvent(toggle, "shown.ui.dropdown");
			});
		}
		/**
		* Toggles the dropdown menu.
		*/
		toggle() {
			if (_fr0st_query.default.hasClass(this.#menuNode, "show")) this.hide();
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
	_fr0st_query.default.addEventDelegate(document, "click.ui.dropdown keydown.ui.dropdown", "[data-ui-toggle=\"dropdown\"]", (event) => {
		if (event.code && event.code !== "Space") return;
		event.preventDefault();
		Dropdown.init(event.currentTarget).toggle();
	});
	_fr0st_query.default.addEventDelegate(document, "keydown.ui.dropdown", "[data-ui-toggle=\"dropdown\"]", (event) => {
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
	_fr0st_query.default.addEventDelegate(document, "keydown.ui.dropdown", ".dropdown-menu.show .dropdown-item", (event) => {
		let focusNode;
		switch (event.code) {
			case "ArrowDown":
				focusNode = _fr0st_query.default.nextAll(event.currentTarget, ".dropdown-item:not(:disabled, .disabled, [tabindex=\"-1\"])").shift();
				break;
			case "ArrowUp":
				focusNode = _fr0st_query.default.prevAll(event.currentTarget, ".dropdown-item:not(:disabled, .disabled, [tabindex=\"-1\"])").pop();
				break;
			default: return;
		}
		event.preventDefault();
		_fr0st_query.default.focus(focusNode);
	});
	_fr0st_query.default.addEvent(document, "click.ui.dropdown", (event) => {
		const target = getClickTarget(event);
		const nodes = _fr0st_query.default.find(".dropdown-menu.show");
		for (const node of nodes) {
			const toggle = _fr0st_query.default.siblings(node, "[data-ui-toggle=\"dropdown\"]").shift();
			const dropdown = Dropdown.init(toggle);
			if (!dropdown.shouldClose(target)) continue;
			dropdown.hide();
		}
	}, { capture: true });
	_fr0st_query.default.addEvent(document, "keydown.ui.dropdown", (event) => {
		if (event.code !== "Escape") return;
		let stopped = false;
		const nodes = _fr0st_query.default.find(".dropdown-menu.show");
		for (const node of nodes) {
			const toggle = _fr0st_query.default.siblings(node, "[data-ui-toggle=\"dropdown\"]").shift();
			const dropdown = Dropdown.init(toggle);
			if (!stopped) {
				stopped = true;
				event.stopPropagation();
			}
			dropdown.hide();
		}
	}, { capture: true });
	_fr0st_query.default.addEvent(document, "keyup.ui.dropdown", (event) => {
		if (event.code !== "Tab") return;
		let stopped = false;
		const nodes = _fr0st_query.default.find(".dropdown-menu.show");
		for (const node of nodes) {
			const toggle = _fr0st_query.default.siblings(node, "[data-ui-toggle=\"dropdown\"]").shift();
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
			if (_fr0st_query.default._isDocument(event.target) || _fr0st_query.default.isSame(activeTarget, event.target) || _fr0st_query.default.hasDescendant(activeTarget, event.target)) return;
			const focusable = _fr0st_query.default.find("a, button, input, textarea, select, details, [tabindex], [contenteditable=\"true\"]", activeTarget).filter((node) => _fr0st_query.default.is(node, ":not(:disabled, .disabled)") && _fr0st_query.default.getAttribute(node, "tabindex") >= 0 && _fr0st_query.default.isVisible(node));
			const focusTarget = reverse ? focusable.pop() : focusable.shift();
			_fr0st_query.default.focus(focusTarget || activeTarget);
		};
		_fr0st_query.default.addEvent(document, "focusin.ui.focustrap", focusinHandler, { capture: true });
		keydownHandler = (event) => {
			if (event.key !== "Tab") return;
			reverse = event.shiftKey;
		};
		_fr0st_query.default.addEvent(document, "keydown.ui.focustrap", keydownHandler, { capture: true });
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
		if (focusinHandler) _fr0st_query.default.removeEvent(document, "focusin.ui.focustrap", focusinHandler);
		if (keydownHandler) _fr0st_query.default.removeEvent(document, "keydown.ui.focustrap", keydownHandler);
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
			if (this.options.autoFocus) _fr0st_query.default.focus(this.node);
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
		return _fr0st_query.default._normalizeText(typeof item === "string" ? item : item.text);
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
			return label(item).includes(_fr0st_query.default._normalizeText(term));
		},
		/**
		* @param {MenuItem} a The first item.
		* @param {MenuItem} b The second item.
		* @param {string} term The search string.
		* @returns {number} The order by position of the match, then label.
		*/
		sortResults(a, b, term) {
			const query = _fr0st_query.default._normalizeText(term);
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
			const query = _fr0st_query.default._normalizeText(term);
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
			const inlineSize = `${_fr0st_query.default.rect(anchor).width}px`;
			_fr0st_query.default.setStyle(node, {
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
		const element = items.find((item) => _fr0st_query.default.getAttribute(item, "data-ui-value") === value);
		if (element) {
			focus(element);
			_fr0st_query.default._callDomMethod(element, "scrollIntoView", { block: "nearest" });
		}
	}
	/**
	* Sizes an inline search field when native content sizing is inactive.
	* @param {HTMLInputElement} input The search field.
	*/
	function sizeInputToContent(input) {
		if (_fr0st_query.default.css(input, "field-sizing") === "content") return;
		const span = _fr0st_query.default.create("span", {
			text: _fr0st_query.default.getValue(input),
			style: {
				position: "absolute",
				visibility: "hidden",
				font: _fr0st_query.default.css(input, "font"),
				letterSpacing: _fr0st_query.default.css(input, "letterSpacing"),
				whiteSpace: "pre"
			}
		});
		_fr0st_query.default.append(input.ownerDocument.body, span);
		_fr0st_query.default.setStyle(input, "width", `${_fr0st_query.default.width(span) + 2}px`);
		_fr0st_query.default.remove(span);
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
		const focused = !_fr0st_query.default.is(node, ":disabled") && (open || _fr0st_query.default.containsNode(container, node.ownerDocument.activeElement));
		_fr0st_query.default[focused ? "addClass" : "removeClass"](toggle, focusClass);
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
		_fr0st_query.default.setStyle(modal.node, { zIndex: "" });
		if (modal.backdrop) _fr0st_query.default.setStyle(modal.backdrop, { zIndex: "" });
		if (!index) return;
		const stackOffset = index * 20;
		const modalZIndex = Number(_fr0st_query.default.css(modal.node, "zIndex")) + stackOffset;
		_fr0st_query.default.setStyle(modal.node, { zIndex: modalZIndex });
		if (modal.backdrop) {
			const backdropZIndex = Number(_fr0st_query.default.css(modal.backdrop, "zIndex")) + stackOffset;
			_fr0st_query.default.setStyle(modal.backdrop, { zIndex: backdropZIndex });
		}
	}
	/**
	* Lists visible modals from the lowest to highest stacking level.
	* @returns {HTMLElement[]} The ordered modal elements.
	*/
	function getModalStack() {
		return _fr0st_query.default.find(".modal.show").sort((a, b) => Number(_fr0st_query.default.css(a, "zIndex")) - Number(_fr0st_query.default.css(b, "zIndex")));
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
				this.#dialog = _fr0st_query.default.child(this.node, ".modal-dialog").shift();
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
			if (!this.options.backdrop || this.node !== target && _fr0st_query.default.hasDescendant(this.node, target)) return;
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
			if (this.#transitioning || !_fr0st_query.default.hasClass(this.node, "show") || !_fr0st_query.default.triggerOne(this.node, "hide.ui.modal")) return;
			this.#transitioning = true;
			this.#zooming = false;
			_fr0st_query.default.removeClass(this.node, "modal-static");
			if (this.#focusTrap) this.#focusTrap.deactivate();
			_fr0st_query.default.addClass(this.node, "hiding");
			_fr0st_query.default.removeClass(this.node, "show");
			if (this.#backdrop) _fr0st_query.default.removeClass(this.#backdrop, "show");
			const transitions = [waitForTransition(this.#dialog, ["opacity", "transform"])];
			if (this.#backdrop) transitions.push(waitForTransition(this.#backdrop, ["opacity"]));
			Promise.all(transitions).then(() => {
				if (!this.node) return;
				const modal = this.node;
				this.#cleanup();
				_fr0st_query.default.triggerEvent(modal, "hidden.ui.modal");
			});
		}
		/**
		* Shows the modal.
		* @param {HTMLElement} [relatedTarget] The element that triggered the Modal.
		*/
		show(relatedTarget) {
			if (relatedTarget) this.#activeTarget = relatedTarget;
			if (this.#transitioning || _fr0st_query.default.hasClass(this.node, "show") || !_fr0st_query.default.triggerOne(this.node, "show.ui.modal", { data: { relatedTarget: this.#activeTarget } })) return;
			const stackSize = _fr0st_query.default.find(".modal:is(.show, .hiding)").length;
			const scrollNodes = [
				this.#dialog,
				document.body,
				..._fr0st_query.default.find(".fixed-top, .fixed-bottom")
			];
			const releaseScrollPadding = lockScrollPadding(scrollNodes);
			let releaseScroll;
			let releaseZIndex;
			try {
				releaseScroll = lockBodyScroll();
				releaseZIndex = _fr0st_query.default.setStyleLock(this.node, "z-index", "");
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
			_fr0st_query.default.addClass(document.body, "modal-open");
			if (this.options.backdrop) {
				this.#backdrop = _fr0st_query.default.create("div", { class: "modal-backdrop" });
				_fr0st_query.default.append(document.body, this.#backdrop);
			}
			setStackIndex(this, stackSize);
			if (!supportsStartingStyle) _fr0st_query.default.css(this.#dialog, "opacity");
			_fr0st_query.default.addClass(this.node, "show");
			const transitions = [waitForTransition(this.#dialog, ["opacity", "transform"], { modal: this.node })];
			if (this.#backdrop) {
				_fr0st_query.default.addClass(this.#backdrop, "show");
				transitions.push(waitForTransition(this.#backdrop, ["opacity"]));
			}
			Promise.all(transitions).then(([{ modal }]) => {
				if (!this.node) return;
				this.#transitioning = false;
				_fr0st_query.default.setAttribute(modal, {
					"aria-hidden": false,
					"aria-modal": true
				});
				if (this.#focusTrap) this.#focusTrap.activate();
				_fr0st_query.default.triggerEvent(modal, "shown.ui.modal");
			});
		}
		/**
		* Toggles the modal.
		*/
		toggle() {
			if (_fr0st_query.default.hasClass(this.node, "show")) this.hide();
			else this.show();
		}
		/**
		* Restores the hidden modal state.
		* @param {boolean} [restoreFocus=true] Whether to restore focus to the active target.
		*/
		#cleanup(restoreFocus = true) {
			_fr0st_query.default.removeClass(this.node, "hiding modal-static show");
			_fr0st_query.default.setAttribute(this.node, {
				"aria-hidden": true,
				"aria-modal": false
			});
			this.#releaseScrollPadding?.();
			this.#releaseZIndex?.();
			if (this.#backdrop) _fr0st_query.default.remove(this.#backdrop);
			const modals = getModalStack();
			modals.forEach((node, index) => setStackIndex(Modal.init(node), index));
			if (!modals.length) _fr0st_query.default.removeClass(document.body, "modal-open");
			this.#releaseScroll?.();
			if (restoreFocus && this.#activeTarget) _fr0st_query.default.focus(this.#activeTarget);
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
			_fr0st_query.default.addClass(this.node, "modal-static");
			waitForTransition(this.#dialog, ["transform"], { modal: this.node }).then(({ modal, node }) => {
				if (!this.node) return;
				_fr0st_query.default.removeClass(modal, "modal-static");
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
	_fr0st_query.default.addEventDelegate(document, "click.ui.modal", "[data-ui-toggle=\"modal\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".modal");
		const modal = Modal.init(target);
		openingClicks$1.set(event, modal);
		modal.show(event.currentTarget);
	});
	_fr0st_query.default.addEventDelegate(document, "click.ui.modal", "[data-ui-dismiss=\"modal\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".modal");
		Modal.init(target).hide();
	});
	_fr0st_query.default.addEvent(window, "click.ui.modal", (event) => {
		const target = getClickTarget(event);
		if (_fr0st_query.default.is(target, "[data-ui-dismiss]")) return;
		const modal = getTopModal();
		if (!modal || openingClicks$1.get(event) === modal) return;
		modal.handleBackdrop(target);
	});
	_fr0st_query.default.addEvent(window, "keydown.ui.modal", (event) => {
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
			if (!this.options.backdrop || this.options.backdrop === "static" || _fr0st_query.default.isSame(this.node, target) || _fr0st_query.default.hasDescendant(this.node, target)) return;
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
			if (this.#transitioning || !_fr0st_query.default.hasClass(this.node, "show") || !_fr0st_query.default.triggerOne(this.node, "hide.ui.offcanvas")) return;
			this.#transitioning = true;
			if (this.#focusTrap) this.#focusTrap.deactivate();
			_fr0st_query.default.addClass(this.node, "hiding");
			waitForTransition(this.node, ["opacity", "transform"]).then(() => {
				if (!this.node) return;
				const offcanvas = this.node;
				this.#cleanup();
				_fr0st_query.default.triggerEvent(offcanvas, "hidden.ui.offcanvas");
			});
		}
		/**
		* Shows the offcanvas panel.
		* @param {HTMLElement} [relatedTarget] The element that triggered the Offcanvas.
		*/
		show(relatedTarget) {
			if (relatedTarget) this.#activeTarget = relatedTarget;
			if (this.#transitioning || _fr0st_query.default.hasClass(this.node, "show") || _fr0st_query.default.findOne(".offcanvas.show") || !_fr0st_query.default.triggerOne(this.node, "show.ui.offcanvas")) return;
			const scrollNodes = this.options.scroll ? [] : [document.body, ..._fr0st_query.default.find(".fixed-top, .fixed-bottom")];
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
			if (this.options.backdrop) _fr0st_query.default.addClass(document.body, "offcanvas-backdrop");
			_fr0st_query.default.css(this.node, "opacity");
			_fr0st_query.default.addClass(this.node, "show");
			waitForTransition(this.node, ["opacity", "transform"]).then(({ node }) => {
				if (!this.node) return;
				this.#transitioning = false;
				_fr0st_query.default.setAttribute(node, {
					"aria-hidden": false,
					"aria-modal": true
				});
				if (this.#focusTrap) this.#focusTrap.activate();
				_fr0st_query.default.triggerEvent(node, "shown.ui.offcanvas");
			});
		}
		/**
		* Toggles the offcanvas panel.
		*/
		toggle() {
			if (_fr0st_query.default.hasClass(this.node, "show")) this.hide();
			else this.show();
		}
		/**
		* Restores the hidden offcanvas state.
		* @param {boolean} [restoreFocus=true] Whether to restore focus to the active target.
		*/
		#cleanup(restoreFocus = true) {
			_fr0st_query.default.removeClass(this.node, "hiding show");
			_fr0st_query.default.setAttribute(this.node, {
				"aria-hidden": true,
				"aria-modal": false
			});
			if (this.options.backdrop) _fr0st_query.default.removeClass(document.body, "offcanvas-backdrop");
			this.#releaseScrollPadding?.();
			this.#releaseScroll?.();
			if (restoreFocus && this.#activeTarget) _fr0st_query.default.focus(this.#activeTarget);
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
	_fr0st_query.default.addEventDelegate(document, "click.ui.offcanvas", "[data-ui-toggle=\"offcanvas\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".offcanvas");
		const offcanvas = Offcanvas.init(target);
		openingClicks.set(event, offcanvas);
		offcanvas.show(event.currentTarget);
	});
	_fr0st_query.default.addEventDelegate(document, "click.ui.offcanvas", "[data-ui-dismiss=\"offcanvas\"]", (event) => {
		event.preventDefault();
		const target = getTarget(event.currentTarget, ".offcanvas");
		Offcanvas.init(target).hide();
	});
	_fr0st_query.default.addEvent(document, "click.ui.offcanvas", (event) => {
		const target = getClickTarget(event);
		if (_fr0st_query.default.is(target, "[data-ui-dismiss]") || _fr0st_query.default.findOne(".modal.show")) return;
		const nodes = _fr0st_query.default.find(".offcanvas.show");
		if (!nodes.length) return;
		for (const node of nodes) {
			const offcanvas = Offcanvas.init(node);
			if (openingClicks.get(event) !== offcanvas) offcanvas.handleBackdrop(target);
		}
	});
	_fr0st_query.default.addEvent(document, "keydown.ui.offcanvas", (event) => {
		if (event.code !== "Escape" || _fr0st_query.default.findOne(".modal.show")) return;
		const nodes = _fr0st_query.default.find(".offcanvas.show");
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
			sanitize: (input) => _fr0st_query.default.sanitize(input),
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
				this.#panel = _fr0st_query.default.parseHtml(this.options.template).shift();
				if (this.options.animation) _fr0st_query.default.addClass(this.#panel, "fade");
				if (this.options.customClass) _fr0st_query.default.addClass(this.#panel, this.options.customClass);
				this.#arrow = _fr0st_query.default.findOne(`.${this.constructor.DATA_KEY}-arrow`, this.#panel);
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
			if (_fr0st_query.default.hasDataset(this.node, "uiOriginalTitle")) {
				const title = _fr0st_query.default.getDataset(this.node, "uiOriginalTitle");
				_fr0st_query.default.setAttribute(this.node, { title });
				_fr0st_query.default.removeDataset(this.node, "uiOriginalTitle");
			}
			this.#popper?.dispose();
			this.#popper = null;
			this.#description?.release();
			this.#description = null;
			_fr0st_query.default.remove(this.#panel);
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
			if (!this.node || !force && !this.#enabled || this.#transition?.direction === "out" || !_fr0st_query.default.isConnected(this.#panel) || !_fr0st_query.default.triggerOne(this.node, `hide.ui.${this.constructor.DATA_KEY}`) || !this.node) return;
			const transition = { direction: "out" };
			this.#transition = transition;
			_fr0st_query.default.removeClass(this.#panel, "show");
			waitForTransition(this.#panel, ["opacity"], { toggle: this.node }).then(({ node, toggle }) => {
				if (this.#transition !== transition) return;
				this.#transition = null;
				this.#popper?.dispose();
				this.#popper = null;
				_fr0st_query.default.detach(node);
				this.#description?.release();
				this.#description = null;
				_fr0st_query.default.triggerEvent(toggle, `hidden.ui.${this.constructor.DATA_KEY}`);
			});
		}
		/**
		* Refreshes content and repositions the panel after size changes.
		*/
		refresh() {
			if (_fr0st_query.default.hasAttribute(this.node, "title")) {
				const originalTitle = _fr0st_query.default.getAttribute(this.node, "title");
				_fr0st_query.default.setDataset(this.node, { uiOriginalTitle: originalTitle });
				_fr0st_query.default.removeAttribute(this.node, "title");
			}
			let title = "";
			if (_fr0st_query.default.hasDataset(this.node, "uiTitle")) title = _fr0st_query.default.getDataset(this.node, "uiTitle");
			else if (this.options.title) title = this.options.title;
			else if (_fr0st_query.default.hasDataset(this.node, "uiOriginalTitle")) title = _fr0st_query.default.getDataset(this.node, "uiOriginalTitle", title);
			const { html, sanitize } = this.options;
			const setContent = (target, value) => {
				if (html) _fr0st_query.default.setHtml(target, sanitize ? sanitize(value) : value);
				else _fr0st_query.default.setText(target, value);
			};
			this.renderContent(this.#panel, title, setContent);
			this.update();
		}
		/**
		* Shows the panel.
		*/
		show() {
			if (!this.node || !this.#enabled) return;
			const connected = _fr0st_query.default.isConnected(this.#panel);
			if (connected) this.#description?.refresh();
			if (connected && this.#transition?.direction !== "out") {
				this.update();
				return;
			}
			if (!_fr0st_query.default.triggerOne(this.node, `show.ui.${this.constructor.DATA_KEY}`) || !this.node) return;
			this.refresh();
			if (!this.node) return;
			if (!connected) {
				this.#show();
				if (!supportsStartingStyle) _fr0st_query.default.css(this.#panel, "opacity");
			}
			const transition = { direction: "in" };
			this.#transition = transition;
			_fr0st_query.default.addClass(this.#panel, "show");
			waitForTransition(this.#panel, ["opacity"], { toggle: this.node }).then(({ toggle }) => {
				if (this.#transition !== transition) return;
				this.#transition = null;
				_fr0st_query.default.triggerEvent(toggle, `shown.ui.${this.constructor.DATA_KEY}`);
			});
		}
		/**
		* Toggles the panel.
		* @param {{force?: boolean}} [options] The toggle options. Force defaults to `true`.
		*/
		toggle({ force = true } = {}) {
			if (_fr0st_query.default.isConnected(this.#panel) && this.#transition?.direction !== "out") this.hide({ force });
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
			const modal = _fr0st_query.default.closest(this.node, ".modal").shift();
			if (modal) this.listen(modal, "hide.ui.modal", () => this.hide());
		}
		/**
		* Appends and positions the panel element.
		*/
		#show() {
			if (this.options.appendTo) _fr0st_query.default.append(this.options.appendTo, this.#panel);
			else _fr0st_query.default.after(this.node, this.#panel);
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
			window.requestAnimationFrame(() => {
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
			const header = _fr0st_query.default.findOne(".popover-header", panel);
			const content = _fr0st_query.default.hasDataset(this.node, "uiContent") ? _fr0st_query.default.getDataset(this.node, "uiContent") : this.options.content || "";
			setContent(header, title);
			if (title) _fr0st_query.default.show(header);
			else _fr0st_query.default.hide(header);
			setContent(_fr0st_query.default.findOne(".popover-body", panel), content);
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
			const controller = new window.AbortController();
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
		const tabList = _fr0st_query.default.closest(node, ".nav, [role=\"tablist\"]").shift() || _fr0st_query.default.parent(node).shift();
		return tabList ? _fr0st_query.default.find("[data-ui-toggle=\"tab\"]", tabList) : [node];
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
				this.#target = _fr0st_query.default.findOne(selector);
				this.#siblings = getTabGroup(this.node).filter((node) => !_fr0st_query.default.isSame(node, this.node));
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
			if (!_fr0st_query.default.hasClass(this.#target, "active") || !_fr0st_query.default.triggerOne(this.node, "hide.ui.tab")) return;
			this.#hide();
			_fr0st_query.default.triggerEvent(this.node, "hidden.ui.tab");
		}
		/**
		* Hides the active tab and shows the current tab.
		*/
		show() {
			if (_fr0st_query.default.hasClass(this.#target, "active")) return;
			const active = this.#siblings.find((sibling) => _fr0st_query.default.hasClass(sibling, "active"));
			const canHide = !active || _fr0st_query.default.triggerOne(active, "hide.ui.tab");
			const canShow = _fr0st_query.default.triggerOne(this.node, "show.ui.tab");
			if (!canHide || !canShow) return;
			if (active) this.constructor.init(active).#hide();
			this.#show();
			if (active) _fr0st_query.default.triggerEvent(active, "hidden.ui.tab");
		}
		/**
		* Hides the current tab without checking its state or events.
		*/
		#hide() {
			this.#transition = null;
			_fr0st_query.default.removeClass(this.#target, "active show");
			_fr0st_query.default.removeClass(this.node, "active");
			_fr0st_query.default.setAttribute(this.node, { "aria-selected": false });
		}
		/**
		* Shows the current tab without checking its state or events.
		*/
		#show() {
			const transition = {};
			this.#transition = transition;
			_fr0st_query.default.addClass(this.#target, "active");
			_fr0st_query.default.addClass(this.node, "active");
			_fr0st_query.default.setAttribute(this.node, { "aria-selected": true });
			showWithFade(this.#target, { toggle: this.node }).then(({ toggle }) => {
				if (this.#transition !== transition) return;
				this.#transition = null;
				_fr0st_query.default.triggerEvent(toggle, "shown.ui.tab");
			});
		}
	};

// src/js/tab/index.js
	initComponent("tab", Tab);
	_fr0st_query.default.addEventDelegate(document, "click.ui.tab keydown.ui.tab", "[data-ui-toggle=\"tab\"]", (event) => {
		if (event.code && event.code !== "Space") return;
		event.preventDefault();
		Tab.init(event.currentTarget).show();
	});
	_fr0st_query.default.addEventDelegate(document, "keydown.ui.tab", "[data-ui-toggle=\"tab\"]", (event) => {
		const tabs = getTabGroup(event.currentTarget).filter((node) => !_fr0st_query.default.is(node, ":disabled, .disabled"));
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
		if (!newTarget || _fr0st_query.default.isSame(newTarget, event.currentTarget)) return;
		event.preventDefault();
		_fr0st_query.default.focus(newTarget);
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
			if (this.#transitioning || !_fr0st_query.default.hasClass(this.node, "show") || !_fr0st_query.default.triggerOne(this.node, "hide.ui.toast")) return;
			clearTimeout(this.#timer);
			this.#timer = null;
			this.#transitioning = true;
			_fr0st_query.default.css(this.node, "opacity");
			_fr0st_query.default.removeClass(this.node, "show");
			waitForTransition(this.node, ["opacity"]).then(({ node }) => {
				if (!this.node) return;
				try {
					this.#setDisplay("none");
				} finally {
					this.#transitioning = false;
				}
				_fr0st_query.default.triggerEvent(node, "hidden.ui.toast");
			});
		}
		/**
		* Shows the toast.
		*/
		show() {
			if (this.#transitioning || _fr0st_query.default.hasClass(this.node, "show") || !_fr0st_query.default.triggerOne(this.node, "show.ui.toast")) return;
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
				_fr0st_query.default.triggerEvent(node, "shown.ui.toast");
			});
		}
		/**
		* Updates visibility while preserving the original display declaration until disposal.
		* @param {string} display The temporary display value.
		*/
		#setDisplay(display) {
			if (this.#releaseDisplay) _fr0st_query.default.setStyle(this.node, { display }, null, { important: true });
			else this.#releaseDisplay = _fr0st_query.default.setStyleLock(this.node, "display", display, { important: true });
		}
	};

// src/js/toast/index.js
	initComponent("toast", Toast);
	_fr0st_query.default.addEventDelegate(document, "click.ui.toast", "[data-ui-dismiss=\"toast\"]", (event) => {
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
			setContent(_fr0st_query.default.findOne(".tooltip-inner", panel), title);
		}
	};

// src/js/tooltip/index.js
	initComponent("tooltip", Tooltip);
	var tooltip_default = Tooltip;

// src/js/clipboard/index.js
	_fr0st_query.default.addEventDelegate(document, "click", "[data-ui-toggle=\"clipboard\"]", (event) => {
		event.preventDefault();
		const node = event.currentTarget;
		let { action = "copy", text = null } = getDataset(node);
		if (!["copy", "cut"].includes(action)) throw new Error("Invalid clipboard action");
		let input;
		if (!text) {
			const target = getTarget(node);
			if (_fr0st_query.default.is(target, "input, textarea")) {
				input = target;
				text = _fr0st_query.default.getValue(input);
			} else text = _fr0st_query.default.getText(target);
		}
		const customText = !input;
		if (customText) {
			input = _fr0st_query.default.create("textarea", {
				class: "visually-hidden position-fixed",
				value: text
			});
			_fr0st_query.default.append(document.body, input);
		}
		_fr0st_query.default.select(input);
		if (_fr0st_query.default.exec(action)) _fr0st_query.default.triggerEvent(node, "copied.ui.clipboard", { data: {
			action,
			text
		} });
		if (customText) _fr0st_query.default.detach(input);
	});

// src/js/ripple/index.js
	_fr0st_query.default.addEventDelegate(document, "click.ui.ripple", ".ripple", (event) => {
		if (event.button !== 0) return;
		const target = event.currentTarget;
		const pos = _fr0st_query.default.position(target, { offset: true });
		const width = _fr0st_query.default.width(target);
		const height = _fr0st_query.default.height(target);
		const scaleMultiple = Math.max(width, height);
		const isFixed = _fr0st_query.default.isFixed(target);
		const mouseX = isFixed ? event.clientX : event.pageX;
		const mouseY = isFixed ? event.clientY : event.pageY;
		const prevRipple = _fr0st_query.default.findOne(":scope > .ripple-effect", target);
		if (prevRipple) _fr0st_query.default.remove(prevRipple);
		const ripple = _fr0st_query.default.create("span", {
			class: "ripple-effect",
			style: {
				left: mouseX - pos.x,
				top: mouseY - pos.y
			}
		});
		_fr0st_query.default.setStyle(ripple, { "--ui-ripple-scale": scaleMultiple });
		_fr0st_query.default.append(target, ripple);
		if (!supportsStartingStyle) _fr0st_query.default.css(ripple, "transform");
		_fr0st_query.default.addClass(ripple, "show");
		waitForTransition(ripple, ["transform", "opacity"]).then(({ node }) => {
			_fr0st_query.default.detach(node);
		});
	});

// src/js/text-expand/index.js
	_fr0st_query.default.addEventDelegate(document, "change.ui.expand input.ui.expand", ".text-expand", (event) => {
		const textArea = event.currentTarget;
		if (_fr0st_query.default.css(textArea, "field-sizing") === "content") return;
		_fr0st_query.default.setStyle(textArea, { height: "inherit" });
		let newHeight = _fr0st_query.default.height(textArea, { boxSize: _fr0st_query.default.SCROLL_BOX });
		newHeight += Number.parseInt(_fr0st_query.default.css(textArea, "borderTop"));
		newHeight += Number.parseInt(_fr0st_query.default.css(textArea, "borderBottom"));
		_fr0st_query.default.setStyle(textArea, { height: `${newHeight}px` });
	});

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
//# sourceMappingURL=frost-ui.js.map