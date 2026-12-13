import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Play, i as Radio, n as Volume2, o as Pause, t as VolumeX } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BAGfvMcY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STREAM = "https://audio.nrpstream.com/listen/nogoumfm/radio.mp3";
function Home() {
	const audioRef = (0, import_react.useRef)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("اضغط تشغيل عشان تسمع البث");
	const [volume, setVolume] = (0, import_react.useState)(.85);
	const [muted, setMuted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.volume = muted ? 0 : volume;
	}, [volume, muted]);
	async function toggle() {
		const audio = audioRef.current;
		if (!audio) return;
		if (playing) {
			audio.pause();
			setPlaying(false);
			setStatus("متوقف");
			return;
		}
		setStatus("بيوصل البث…");
		try {
			audio.src = `${STREAM}?t=${Date.now()}`;
			await audio.play();
			setPlaying(true);
			setStatus("على الهوا — 100.6");
		} catch {
			setPlaying(false);
			setStatus("مش قادر يوصل للبث. جرب تاني.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-svh max-w-md flex-col px-5 pt-10 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-8 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-gold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, {
						className: "size-5",
						"aria-hidden": true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-bold tracking-wide",
						children: "بث مباشر"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted",
					children: "القاهرة"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-1 flex-col items-center justify-center text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mb-8 grid size-44 place-items-center rounded-full bg-surface shadow-[0_0_0_12px_#10245c,0_0_0_13px_#2a458c]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `absolute inset-0 rounded-full border border-gold/40 ${playing ? "animate-ping" : ""}`,
							style: { animationDuration: "2.4s" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-4xl font-extrabold leading-none text-fg",
								children: "نجوم"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-lg font-bold text-gold",
								children: "إف إم"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-extrabold",
						children: "نجوم إف إم"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-gold",
						children: "100.6 · على كيفك"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 min-h-6 text-sm text-muted",
						"aria-live": "polite",
						children: status
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: toggle,
						className: "mt-8 grid size-20 place-items-center rounded-full bg-gold text-bg transition-transform duration-200 hover:scale-105 active:scale-95",
						"aria-label": playing ? "إيقاف" : "تشغيل",
						children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-8" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "ms-1 size-8" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex w-full items-center gap-3 rounded-2xl bg-surface px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMuted((v) => !v),
							className: "grid size-11 place-items-center rounded-full bg-surface-2 text-fg",
							"aria-label": muted ? "إلغاء الكتم" : "كتم",
							children: muted || volume === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 1,
							step: .01,
							value: muted ? 0 : volume,
							onChange: (e) => {
								setMuted(false);
								setVolume(Number(e.target.value));
							},
							className: "h-1.5 w-full accent-[var(--color-gold)]",
							"aria-label": "الصوت"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audioRef,
				preload: "none",
				onPlaying: () => {
					setPlaying(true);
					setStatus("على الهوا — 100.6");
				},
				onWaiting: () => playing && setStatus("بيستنى الشبكة…"),
				onError: () => {
					setPlaying(false);
					setStatus("البث مش متاح دلوقتي.");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mt-10 text-center text-xs text-muted",
				children: "أول إذاعة خاصة في مصر · 2003"
			})
		]
	});
}
//#endregion
export { Home as component };
