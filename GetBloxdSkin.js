/*
 * GetBloxdSkin - A library for getting a player's skin!
 * The [GetBloxdSkin] library uses an external API:
 * https://get.bloxd-skin.workers.dev/
 * Documentation/information/source code:
 * https://github.com/bloxdskin-source/BloxdSkinGet
 *
 * GetBloxdSkin.getSkin(nickName, callback); - Get the player's skin configuration.
 * @memberof GetBloxdSkin
 * @param {string} nick - Player nickname.
 * @param {SkinCallback} cb - Result from the skins API.
 * @returns {void}
 *
 * GetBloxdSkin.getSkinRaw(nickName, callback); - Creates a texture for the skin's 3D model.
 * @memberof GetBloxdSkin
 * @param {string} nick - Player nickname.
 * @param {SkinCallback} cb - Texture.
 * @returns {void}
 *
 * GetBloxdSkin.getSkinBase64(nickName, callback); - Ready-to-use player face texture.
 * @memberof GetBloxdSkin
 * @param {string} nick - Player nickname.
 * @param {SkinCallback} cb - Texture.
 * @returns {void}
*/

const GetBloxdSkin = (() => {
    const OUT = 36, SZ = 64, API = 'https://get.bloxd-skin.workers.dev/';
    const ASSETS = 'https://bloxdskin-source.github.io/BloxdSkinGet/';
    const TAG = '[GetBloxdSkin 1.1]';
    const LAYERS = ['skin', 'eyes', 'eyebrows', 'head'];
    const R = { base: [9,9,9,9], eyes: [49,2,12,10], eyebrows: [31,1,14,2], head: [37,21,9,9] };
    const P = { eyebrowLeft: [2,13,0], eyebrowRight: [21,13,0], eyeLeft: [3,16,1], eyeRight: [22,16,0] };

    const fail = msg => new Error(`${TAG} ${msg}`);
    const warn = e => console.warn(e && e.message ? e.message : e);

    const cache = new Map();
    const cv = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

    const load = src => {
        if (cache.has(src)) return cache.get(src);
        const p = new Promise((ok, no) => {
            const i = new Image();
            i.crossOrigin = 'anonymous';
            i.onload = () => ok(i);
            i.onerror = () => { cache.delete(src); no(fail('Failed ' + src)); };
            i.src = src;
        });
        cache.set(src, p);
        return p;
    };

    function piece(x, src, [sx, sy, sw, sh], [dx, dy, flip]) {
        if (!flip) return x.drawImage(src, sx, sy, sw, sh, dx, dy, sw, sh);
        x.save(); x.translate(dx + sw, dy); x.scale(-1, 1);
        x.drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);
        x.restore();
    }

    async function config(nick) {
        if (!nick) throw fail('nickname required');
        const r = await fetch(`${API}?player=${encodeURIComponent(nick)}`);
        if (!r.ok) throw fail('API ' + r.status);
        return r.json();
    }

    async function compose(cfg) {
        const c = cv(SZ, SZ), x = c.getContext('2d');
        for (const l of LAYERS) {
            const part = cfg?.cosmetics?.[l];
            if (!part) continue;
            try { x.drawImage(await load(`${ASSETS}skins/${l}/${part}.png`), 0, 0, SZ, SZ); }
            catch (e) { warn(e); }
        }
        return c;
    }

    function render(comp) {
        const c = cv(OUT, OUT), x = c.getContext('2d');
        x.imageSmoothingEnabled = false;
        x.drawImage(comp, ...R.base, 0, 0, OUT, OUT);
        piece(x, comp, R.eyes, P.eyeRight);
        piece(x, comp, R.eyes, P.eyeLeft);
        piece(x, comp, R.eyebrows, P.eyebrowLeft);
        piece(x, comp, R.eyebrows, P.eyebrowRight);
        x.drawImage(comp, ...R.head, 0, 0, OUT, OUT);
        return c;
    }

    async function run(fn, cb) {
        try { cb(await fn()); }
        catch (e) { warn(e); cb(null); }
    }

    return {
        getSkin: (n, cb) => run(() => config(n), cb),
        getSkinBase64: (n, cb) => run(async () => render(await compose(await config(n))).toDataURL(), cb),
        getSkinRaw: (n, cb) => run(async () => (await compose(await config(n))).toDataURL(), cb),
    };
})();