'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, frame, motion, useMotionTemplate, useReducedMotion, useSpring, type MotionValue } from 'framer-motion';
import { useMessages } from '@/lib/i18n/useMessages';
import { BearHead, BearPaws, CrayonBlob, pen } from '@/components/ui/Bear';
import { rise } from '@/components/ui/drawn';
import { Glass } from '@/components/ui/marks';

/** Drawn on a sheet of its own, which stays light on a dark page: inverted, black hair would turn white. */
const sheet =
    '[--ink:var(--foreground)] [--sheet:var(--background)] dark:[--ink:var(--background)] dark:[--sheet:var(--foreground)]';

/** The lens: its radius in canvas pixels, and how much more of the photo it takes in than it covers. */
const R = 128;
const MIDDLE = 1;
const RIM = 2;

/** Where the magnifying glass lies when nobody holds it, in percent of the frame. */
const rest = { x: 29, y: 70 };

/** The portrait, drawn. A lens over it shows the photo, and the bear looks over the top edge. */
export default function Portrait({ src, alt }: { src: string; alt: string }) {
    const messages = useMessages();
    const [greeted, setGreeted] = useState(0);

    useEffect(() => {
        if (!greeted) return;
        const timer = setTimeout(() => setGreeted(0), 2400);
        return () => clearTimeout(timer);
    }, [greeted]);

    const still = useReducedMotion();
    const x = useSpring(rest.x, { stiffness: 500, damping: 42 });
    const y = useSpring(rest.y, { stiffness: 500, damping: 42 });
    const left = useMotionTemplate`${x}%`;
    const top = useMotionTemplate`${y}%`;

    const move = (to: typeof rest) => {
        x[still ? 'jump' : 'set'](to.x);
        y[still ? 'jump' : 'set'](to.y);
    };
    const follow = (e: PointerEvent<HTMLElement>) => {
        const box = e.currentTarget.getBoundingClientRect();
        move({ x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 });
    };

    return (
        <motion.div variants={rise} className="relative mx-auto w-full max-w-[17rem] md:mt-24 md:max-w-none">
            <motion.div
                className="absolute -top-[24%] -right-[14%] -bottom-[9%] -left-[9%]"
                variants={{ hidden: { opacity: 0, scale: 0.85 }, shown: { opacity: 1, scale: 1 } }}
                transition={{ delay: 0.3, duration: 1.2 }}
            >
                <CrayonBlob className="size-full" />
            </motion.div>

            {/* Percentages are of the square frame, so the bear scales with it. */}
            <motion.button
                type="button"
                aria-label={messages.profile.sayHi}
                onClick={() => setGreeted((n) => n + 1)}
                className="absolute top-[-32.7%] left-[18.3%] w-[63.4%] cursor-pointer"
                variants={{ hidden: { y: '72%' }, shown: { y: 0 } }}
                transition={{ delay: 0.7, type: 'spring', bounce: 0.35, duration: 0.9 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                whileTap={{ y: 5, transition: { duration: 0.1 } }}
            >
                <BearHead className="w-full" />
            </motion.button>

            {/* A finger leaves the glass where it put it; the mouse takes it along and lets it slip back. */}
            <div
                className="relative touch-pan-y md:cursor-none"
                onPointerDown={follow}
                onPointerMove={follow}
                onPointerLeave={(e) => e.pointerType === 'mouse' && move(rest)}
            >
                <div
                    className={`aspect-square w-full overflow-hidden rounded-[26px_18px_30px_16px/18px_30px_16px_26px] border-2 border-primary bg-background bg-(image:--paper) dark:bg-primary ${sheet}`}
                >
                    <Sketch label={alt} />
                </div>
                <motion.div
                    className="pointer-events-none absolute top-[-4.3%] left-[18.3%] w-[63.4%]"
                    variants={{ hidden: { opacity: 0, y: 6 }, shown: { opacity: 1, y: 0 } }}
                    transition={{ delay: 0.6, duration: 0.25 }}
                >
                    <BearPaws className="w-full" />
                </motion.div>

                <motion.div
                    className={`pointer-events-none absolute inset-0 ${sheet}`}
                    variants={{ hidden: { opacity: 0, y: -14 }, shown: { opacity: 1, y: 0 } }}
                    transition={{ delay: 1, type: 'spring', bounce: 0.45, duration: 0.6 }}
                >
                    <motion.div className="absolute w-[40%] -translate-1/2" style={{ left, top }}>
                        <Lens src={src} x={x} y={y} />
                        <Glass />
                    </motion.div>
                </motion.div>
            </div>

            <AnimatePresence>
                {greeted > 0 && (
                    <motion.p
                        key="hi"
                        role="status"
                        className="absolute top-[-45%] left-[74%] w-max origin-bottom-left rounded-[20px_14px_22px_4px/14px_22px_12px_6px] border-2 border-primary bg-background px-3.5 py-1.5 font-serif"
                        initial={{ opacity: 0, scale: 0.6, y: 6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
                        transition={{ type: 'spring', bounce: 0.35, duration: 0.45 }}
                    >
                        {messages.profile.hi}
                    </motion.p>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

/** The photo through a fisheye: true to size in the middle, more and more squeezed in towards the rim. */
function Lens({ src, x, y }: { src: string; x: MotionValue<number>; y: MotionValue<number> }) {
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const ctx = canvas.current!.getContext('2d')!;
        const photo = new window.Image();
        const paint = () => {
            // The sketch covers the photo's full height, and 32% of what is left over lies to its left.
            const { naturalWidth: w, naturalHeight: h } = photo;
            const seen = 0.2 * RIM * h;
            const within = (v: number, max: number) => Math.min(Math.max(v, seen), max - seen);
            const cx = within((w - h) * 0.32 + (x.get() / 100) * h, w);
            const cy = within((y.get() / 100) * h, h);
            // Disc upon disc, each a pixel smaller and showing a little less of the photo.
            for (let r = R; r > 0; r--) {
                const half = 0.2 * h * (MIDDLE + (RIM - MIDDLE) * (r / R) ** 2);
                ctx.save();
                ctx.beginPath();
                ctx.arc(R, R, r, 0, Math.PI * 2);
                ctx.clip();
                ctx.drawImage(photo, cx - half, cy - half, half * 2, half * 2, 0, 0, R * 2, R * 2);
                ctx.restore();
            }
        };
        const queue = () => {
            if (photo.naturalWidth) frame.render(paint);
        };
        photo.onload = queue;
        photo.src = src;
        const stops = [x.on('change', queue), y.on('change', queue)];
        return () => stops.forEach((stop) => stop());
    }, [src, x, y]);

    return <canvas ref={canvas} width={R * 2} height={R * 2} className="absolute inset-0 size-full" />;
}

/** Traced from the photo, in the same frame, so the glass shows the very spot it lies on. */
function Sketch({ label }: { label: string }) {
    return (
        <svg viewBox="0 0 400 400" strokeWidth="3" className="block size-full" {...pen} stroke="var(--ink)" role="img" aria-hidden={undefined} aria-label={label}>
            <path d="M196 131C187 127 183 135 185.5 147C187 158 190 168 198 169M318 138C323 147 317 163 311 171" fill="var(--sheet)"/>
            <path d="M214 205C216 222 215 238 209 250C216 282 276 284 291 250C296 236 297 220 297 203Z" fill="var(--sheet)"/>
            <path d="M196 104C195 128 195 148 198 170C201 190 211 211 225 225C234 233.5 244 237 254 236.5C266 236 278 229 287 219C299 206 309 188 313 168C316 148 316 126 313 104C300 70 210 70 196 104Z" fill="var(--sheet)"/>
            <path d="M208 246C217 265 229 273 243 273.5C260 274 276 266 289 252L300 402H176V300Z" fill="var(--ink)"/>
            <path d="M214.5 221C205 232 190 237 172 241C155 245 139 249 130 256C119 266 116 284 114.5 305C113 338 110 370 106 402H181C182 360 184 318 192 288C197 268 206 250 214.5 221Z" fill="var(--ink)"/>
            <path d="M297.5 206C304 208 309 220 325 232C348 241 375 250 402 264V402H234C240 372 250 338 262 308C272 284 284 262 289 246C293 234 295 220 297.5 206Z" fill="var(--ink)"/>
            <g stroke="var(--sheet)" strokeWidth="2">
            <path d="M212 236C205 256 196 274 190 296C184 322 182 360 181 402M293.5 230C290 252 277 276 265 302C252 334 241 366 235 402"/>
            <path d="M324 233C326 243 327 253 327.5 263C321 267 315 270 310 274C317 277 324 279 330 283C320 312 291 350 267 402"/>
            <path d="M187 254C179 260 172 263 165 265.5C168 271 170 275 171 281C163 316 158 356 156 402"/>
            <path d="M399 284C381 316 368 352 363 402M122 304C122 336 125 368 131 402"/>
            <path d="M213 262C221 274 231 280 244 280.5C259 281 271 275.5 281 266"/>
            </g>
            <path d="M187 131C178 122 171 108 172.5 94L169.5 92C174 88 173.5 79 178 72C182 66 185 62 188 55L184.5 55C191 50 194 43 201 38C207 33 211 32 216 29C226 20 243 17 255 22.5C263 26 268 32 270.5 40C273 33 279 29 287 29.5L291 26.5C303 29 309 40 317 47L323 48C325 56 332 62 335 71L339 74C338 82 341 88 340 95C339 107 330 116 326 126C323 136 321 148 316 161C315 151 316 138 315 127C313 115 307 107 300 99C293 91 288 83 279 77C262 76 243 82 230 89C218 97 209 105 198 110C195.5 118 196 128 195.5 138C195.5 146 195 152 193.5 158C189.5 150 189 140 187 131Z" fill="var(--ink)" strokeWidth="2"/>
            <path d="M279 77C288 94 290.5 112 283 130M283 82C287 92 291 101 297 109" strokeWidth="1.8"/>
            <g stroke="var(--sheet)" strokeWidth="1.8">
            <path d="M185 92C194 71 212 55 238 49M191 101C202 84 218 73 238 67.5M210 47C219 40 231 35.5 246 36M284 45C299 50 313 65 321 86M286 62C299 71 308 84 314 101M182 104C182 110 184 115 187 120M331 90C331 97 329 104 325 110"/>
            </g>
            <path d="M210 118.5C214 112.5 224 109.5 234 111C240 112 244.5 114.5 247 118C240 116 233 115 226 115.3C219 115.6 214 116.8 210 118.5ZM269 118.5C272 114.5 279 111.8 287 111.5C296 111.5 303 114.5 307.5 120C301 117.3 295 116 288 115.8C281 115.6 274.5 116.6 269 118.5Z" fill="var(--ink)" strokeWidth="1"/>
            <path d="M219 137.5C222.5 132.5 229 130.8 235 133.2C237.5 134.3 239.5 136 241 138M276 138.5C279 133.5 286 131.8 292 134C295 135.2 297.5 137 299.5 139" strokeWidth="2.2"/>
            <circle cx="230" cy="136" r="4" fill="var(--ink)" stroke="none"/>
            <circle cx="286" cy="137" r="4" fill="var(--ink)" stroke="none"/>
            <path d="M205.5 138C206 128 213 122.5 225 122C240 121 252 125 252.5 138C252.5 154 243 165.5 230 165.8C215 166 205 154 205.5 138ZM267.5 138C268 128 276 124 288 123.7C302 123 313.5 129 314 142C314 156 304 167 291 167C277 167 267 154 267.5 138ZM252.5 134.5C257 131.5 263 131.5 267.8 135.5M205.5 134.5L197 133" strokeWidth="2"/>
            <path d="M246 172C244 176 247 178.5 250.5 177C254.5 180.5 262 180.5 266 177C269.5 178.5 273 176 271.5 172" strokeWidth="2"/>
            <path d="M240 197.5C246 194 251 192 256 193.8C261 192 267 194.8 273 198.3C268 205 262 208 256.5 208C250 208 244.5 204 240 197.5Z" fill="var(--clay-soft)" fillOpacity="0.6" stroke="none"/>
            <path d="M235.5 196.5C242 199.3 250 197.8 256.5 199.3C263 198.2 269.5 199.5 275.5 197.3M251 212.5C254.5 213.7 258.5 213.7 262 212.5" strokeWidth="2"/>
        </svg>
    );
}
