import {
  A as e,
  C as t,
  D as n,
  E as r,
  M as i,
  O as a,
  S as o,
  T as s,
  _ as c,
  a as l,
  b as u,
  c as d,
  d as f,
  f as p,
  g as m,
  h,
  i as g,
  j as _,
  k as v,
  l as y,
  m as b,
  n as x,
  o as S,
  p as C,
  r as w,
  s as T,
  t as E,
  u as D,
  v as O,
  w as k,
  x as A,
  y as j,
} from "./vendor-BWu4Jrbm.js";
import { t as M } from "./libs-OEeHAJR6.js";
var N = {
    __name: `App`,
    setup(e) {
      return (e, t) => (A(), C(v(E)));
    },
  },
  P = {
    GET_BRANCH_LOCATIONS: `/api/getDataLoc`,
    STORE_LOG: `/api/storeLog`,
    GET_IP: `https://api.ipify.org?format=json`,
    SEARCH_OPS: `/api/searchOps`,
  },
  F = {
    ESB_APP: `https://stg-eso.esb.co.id/APP/1106`,
    ESB_ORDER_BASE: `https://stg-eso.esb.co.id/APP`,
    ESB_ORDER_BASE_PROD: `https://order.miegacoan.id/APP`,
  },
  I = {
    calculateDistance(e, t, n, r) {
      let i = (e * Math.PI) / 180,
        a = (n * Math.PI) / 180,
        o = ((n - e) * Math.PI) / 180,
        s = ((r - t) * Math.PI) / 180,
        c =
          Math.sin(o / 2) * Math.sin(o / 2) +
          Math.cos(i) * Math.cos(a) * Math.sin(s / 2) * Math.sin(s / 2);
      return 6371e3 * (2 * Math.atan2(Math.sqrt(c), Math.sqrt(1 - c)));
    },
    async getCoords() {
      if (!navigator.geolocation) return null;
      if (navigator.permissions)
        try {
          if (
            (await navigator.permissions.query({ name: `geolocation` }))
              .state === `denied`
          )
            return (localStorage.removeItem(`user_location`), null);
        } catch {}
      let e = localStorage.getItem(`user_location`);
      if (e) {
        let t = JSON.parse(e);
        if (new Date().getTime() - t.timestamp < 36e5) return t;
      }
      return new Promise((e) => {
        navigator.geolocation.getCurrentPosition(
          (t) => {
            let n = {
              lat: t.coords.latitude,
              lng: t.coords.longitude,
              timestamp: new Date().getTime(),
            };
            (localStorage.setItem(`user_location`, JSON.stringify(n)), e(n));
          },
          () => e(null),
          { timeout: 5e3, enableHighAccuracy: !1, maximumAge: 3e5 },
        );
      });
    },
  };
function L() {
  let e = a(``),
    t = a(``),
    n = () => {
      let n = new URLSearchParams(window.location.search);
      ((e.value = n.get(`kota`) || ``), (t.value = n.get(`tableNumber`) || ``));
    },
    r = async () => {
      let e = new AbortController(),
        t = setTimeout(() => e.abort(), 2e3);
      try {
        return (await (await fetch(P.GET_IP)).json()).ip;
      } catch {
        return `-`;
      } finally {
        clearTimeout(t);
      }
    };
  return {
    kota: e,
    tableNumber: t,
    fetchData: n,
    storeLog: async (n, i = null, a = null, o = null, s = null, c = null) => {
      try {
        let l = await r(),
          u = {
            location:
              i || `Kota: ${e.value || `None`}, Table: ${t.value || `None`}`,
            latitude: a,
            longitude: o,
            kode_resto: s,
            kota: c || e.value || null,
            action: n,
            ip_address: l,
          };
        await fetch(P.STORE_LOG, {
          method: `POST`,
          mode: `cors`,
          headers: {
            "Content-Type": `application/json`,
            Accept: `application/json`,
            "X-API-TOKEN": `G@coan!Ku167@`,
          },
          body: JSON.stringify(u),
        });
      } catch (e) {
        console.error(e);
      }
    },
    findNearestBranch: async (e) => {
      try {
        let t = await (
            await fetch(P.GET_BRANCH_LOCATIONS, {
              headers: { "X-API-TOKEN": `G@coan!Ku167@` },
            })
          ).json(),
          n = null,
          r = 1 / 0;
        return (
          t &&
            t.data &&
            t.data.forEach((t) => {
              let [i, a] = t[`latitude-longitude`]
                  .split(`,`)
                  .map((e) => parseFloat(e.trim())),
                o = I.calculateDistance(
                  e.lat,
                  e.lng,
                  parseFloat(i),
                  parseFloat(a),
                );
              o < r && ((r = o), (n = t));
            }),
          { branch: n, distance: r }
        );
      } catch (e) {
        return (console.error(e), { branch: null, distance: 1 / 0 });
      }
    },
  };
}
var R = (e, t) => {
    let n = e.__vccOpts || e;
    for (let [e, r] of t) n[e] = r;
    return n;
  },
  z = { class: `w-full h-full relative px-5 pt-4 pb-4` },
  B = R(
    {
      __name: `Navbar`,
      props: {
        isDark: Boolean,
        kota: String,
        showNavbar: { type: Boolean, default: !0 },
        isScrolled: { type: Boolean, default: !1 },
      },
      setup(t) {
        return (n, r) =>
          t.showNavbar
            ? (A(),
              h(
                `nav`,
                {
                  key: 0,
                  class: e([
                    `bg-[#17308F] max-w-[530px] mx-auto fixed w-full left-1/2 -translate-x-1/2 top-0 z-50 font-fredoka transition-all duration-300 overflow-hidden`,
                    t.isScrolled ? `h-[80px]` : `h-[140px]`,
                  ]),
                },
                [
                  p(`div`, z, [
                    p(
                      `div`,
                      {
                        class: e([
                          `absolute w-[calc(100%-40px)] transition-all duration-300`,
                          t.isScrolled
                            ? `opacity-0 -translate-y-4 pointer-events-none`
                            : `opacity-100 translate-y-0`,
                        ]),
                      },
                      [
                        ...(r[0] ||= [
                          m(
                            `<div class="flex justify-between items-center h-10" data-v-0cab216c><div class="flex-shrink-0 flex items-center" data-v-0cab216c><img src="/background/Logo-.png" alt="Mie Gacoan" class="h-10 w-auto cursor-pointer" data-v-0cab216c></div><div class="flex items-center text-white text-[10px] md:text-[11px] font-medium tracking-wide" data-v-0cab216c> Mie Pedas no. 1 di Indonesia </div></div><div class="my-3 h-px bg-white/20" data-v-0cab216c></div><div class="text-white text-center" data-v-0cab216c><h1 class="text-[20px] font-black tracking-wide leading-tight" data-v-0cab216c> Halo, Gacoanku! </h1><p class="text-[11px] text-white/90 font-medium tracking-wide mt-1" data-v-0cab216c> Selamat Datang di Gacoan Anti Ribet! </p></div>`,
                            3,
                          ),
                        ]),
                      ],
                      2,
                    ),
                    p(
                      `div`,
                      {
                        class: e([
                          `absolute w-[calc(100%-40px)] h-[50px] flex justify-between items-center transition-all duration-300`,
                          t.isScrolled
                            ? `opacity-100 translate-y-0`
                            : `opacity-0 translate-y-4 pointer-events-none`,
                        ]),
                      },
                      [
                        ...(r[1] ||= [
                          m(
                            `<div class="flex-shrink-0 flex items-center" data-v-0cab216c><img src="/background/Logo-.png" alt="Mie Gacoan" class="h-10 w-auto cursor-pointer" data-v-0cab216c></div><div class="text-right text-white" data-v-0cab216c><h1 class="text-[15px] font-black tracking-wide leading-tight" data-v-0cab216c> Halo, Gacoanku! </h1><p class="text-[10px] text-white/90 font-medium tracking-wide" data-v-0cab216c> Selamat Datang di Gacoan Anti Ribet! </p></div>`,
                            2,
                          ),
                        ]),
                      ],
                      2,
                    ),
                  ]),
                ],
                2,
              ))
            : b(``, !0);
      },
    },
    [[`__scopeId`, `data-v-0cab216c`]],
  ),
  V = [
    {
      title: `Instagram`,
      desc: `Follow us for latest updates and spicy news`,
      link: `https://www.instagram.com/mie.gacoan`,
      iconName: `instagram`,
      bg: `bg-pink-50 text-[#EC008C] dark:bg-pink-900/30 dark:text-pink-400 group-hover:bg-[#EC008C]`,
    },
    {
      title: `Facebook`,
      desc: `Join our community and share your story`,
      link: `https://www.facebook.com/miegacoanofficial`,
      iconName: `facebook`,
      bg: `bg-blue-50 text-[#1877F2] dark:bg-blue-900/30 dark:text-blue-400 group-hover:bg-[#1877F2]`,
    },
    {
      title: `TikTok`,
      desc: `Check out our trending spicy challenges`,
      link: `https://www.tiktok.com/@miegacoanofficial`,
      iconName: `tiktok`,
      bg: `bg-gray-50 text-black dark:bg-gray-800 dark:text-white group-hover:bg-black dark:group-hover:bg-gray-950`,
    },
    {
      title: `LinkedIn`,
      desc: `Connect with our professional network`,
      link: `https://www.linkedin.com/company/mie-gacoan`,
      iconName: `linkedin`,
      bg: `bg-blue-50 text-[#0A66C2] dark:bg-blue-900/30 dark:text-blue-400 group-hover:bg-[#0A66C2]`,
    },
    {
      title: `ERecruitment`,
      desc: `Build your career with Mie Gacoan team`,
      link: `http://recruitment.miegacoan.id/`,
      iconName: `recruitment`,
      bg: `bg-orange-50 text-orange-500 dark:bg-orange-900/30 dark:text-orange-400 group-hover:bg-orange-500`,
    },
    {
      title: `Web Corporate`,
      desc: `Official corporate news and information`,
      link: `https://miegacoan.id/`,
      iconName: `web`,
      bg: `bg-cyan-50 text-cyan-500 dark:bg-cyan-900/30 dark:text-cyan-400 group-hover:bg-cyan-500`,
    },
  ],
  ee = {
    class: `bg-[#17308F] max-w-[530px] w-full mx-auto text-white py-12 px-6 font-nunito overflow-hidden`,
  },
  te = { class: `max-w-4xl flex flex-row items-start justify-between` },
  ne = { class: `flex flex-col items-start pl-2` },
  re = { class: `space-y-2 w-full` },
  ie = [`href`],
  H = {
    class: `w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white flex items-center justify-center p-0.5 shrink-0`,
  },
  U = [`src`, `alt`],
  W = {
    class: `text-[8px] sm:text-[9px] tracking-wide truncate group-hover:underline opacity-95`,
  },
  G = {
    __name: `Footer`,
    setup(e) {
      let t = f(() => {
          let e = [`instagram`, `twitter`, `facebook`, `tiktok`];
          return V.filter((t) => {
            if (!t.title) return !1;
            let n = t.title.toLowerCase().trim();
            return e.includes(n);
          });
        }),
        n = (e) =>
          (e &&
            {
              instagram: `/background/sosial (1).png`,
              twitter: `/background/sosial (2).png`,
              facebook: `/background/sosial (3).png`,
              tiktok: `/background/sosial (4).png`,
            }[e.toLowerCase().trim()]) ||
          `/background/sosial (1).png`,
        r = (e) =>
          (e &&
            {
              instagram: `@mie.gacoan`,
              twitter: `@mie_gacoan`,
              facebook: `@miegacoanofficiall`,
              tiktok: `@miegacoanofficial`,
            }[e.toLowerCase().trim()]) ||
          ``;
      return (e, a) => (
        A(),
        h(`footer`, ee, [
          p(`div`, te, [
            (a[1] ||= p(
              `div`,
              { class: `flex flex-col items-start space-y-4` },
              [
                p(`img`, {
                  src: `/background/logo.png`,
                  alt: `Mie Gacoan`,
                  class: `h-10 sm:h-12 w-auto object-contain`,
                }),
                p(
                  `div`,
                  {
                    class: `text-[9px] sm:text-[10px] tracking-wide leading-relaxed font-light mt-2`,
                  },
                  [
                    p(`p`, null, `Jl. S. Supriadi No. 74, Malang`),
                    p(`p`, null, `65146 Indonesia`),
                    p(`p`, null, `info@localhost`),
                  ],
                ),
              ],
              -1,
            )),
            p(`div`, ne, [
              (a[0] ||= p(
                `h3`,
                {
                  class: `text-[11px] sm:text-[13px] font-bold tracking-wider mb-3`,
                },
                ` Follow Us Here! `,
                -1,
              )),
              p(`ul`, re, [
                (A(!0),
                h(
                  d,
                  null,
                  o(
                    t.value,
                    (e) => (
                      A(),
                      h(`li`, { key: e.title }, [
                        p(
                          `a`,
                          {
                            href: e.link,
                            target: `_blank`,
                            rel: `noopener noreferrer`,
                            class: `flex items-center space-x-2 group cursor-pointer`,
                          },
                          [
                            p(`div`, H, [
                              p(
                                `img`,
                                {
                                  src: n(e.title),
                                  alt: e.title,
                                  class: `w-full h-full object-contain`,
                                },
                                null,
                                8,
                                U,
                              ),
                            ]),
                            p(`span`, W, i(r(e.title)), 1),
                          ],
                          8,
                          ie,
                        ),
                      ])
                    ),
                  ),
                  128,
                )),
              ]),
            ]),
          ]),
          (a[2] ||= p(
            `div`,
            {
              class: `max-w-4xl mx-auto mt-8 pt-4 border-t border-white/20 text-left`,
            },
            [
              p(
                `p`,
                {
                  class: `text-[7px] sm:text-[8px] text-gray-300 tracking-wide font-light`,
                },
                ` Copyright 2026, All Rights Reserved by Pesta Pora Abadi `,
              ),
            ],
            -1,
          )),
        ])
      );
    },
  },
  K = {
    class: `mx-auto max-w-[530px] relative w-full min-h-[200px] md:min-h-[400px] bg-[#F8FAFC] dark:bg-gray-900 px-4 md:px-0 pt-0 mt-10 pb-4`,
  },
  q = {
    class: `mx-auto max-w-[530px] relative w-full bg-transparent px-2 pt-2 mt-2 pb-4 overflow-hidden transition-colors duration-300`,
  },
  J = { class: `relative w-full flex items-center overflow-hidden` },
  Y = [`src`],
  ae = { class: `mt-4 flex justify-center gap-2` },
  oe = [`onClick`],
  se = {
    __name: `HeroSection`,
    setup(t) {
      let n = a(!0),
        i = a(1),
        s = a(!0),
        c = a(typeof window < `u` ? window.innerWidth : 1200),
        l = null,
        m = [
          `/background/Landing Page Web Me Gacoan_1 1.webp`,
          `/background/antiribet.png`,
          `/background/Landing Page Web Me Gacoan_3 1.webp`,
          `/background/Landing Page Web Me Gacoan_4 1.webp`,
        ],
        g = f(() => (m.length === 0 ? [] : [m[m.length - 1], ...m, m[0]])),
        v = f(() => i.value),
        y = f(() =>
          i.value === 0
            ? m.length - 1
            : i.value === g.value.length - 1
              ? 0
              : i.value - 1,
        ),
        b = f(() => {
          let e = Math.min(c.value, 530),
            t = e * 0.9,
            n = 16;
          c.value >= 768 && ((n = 24), (t = e - 40));
          let r = (e - t) / 2 - i.value * (t + n);
          return {
            itemWidth: `${t}px`,
            gap: `${n}px`,
            transform: `translateX(${r}px)`,
          };
        }),
        x = () => {
          s.value &&
            (i.value++,
            i.value === g.value.length - 1 &&
              setTimeout(() => {
                ((s.value = !1),
                  (i.value = 1),
                  setTimeout(() => {
                    s.value = !0;
                  }, 50));
              }, 700));
        },
        S = (e) => {
          i.value = e + 1;
        },
        C = () => {
          c.value = window.innerWidth;
        };
      return (
        j(() => {
          (window.addEventListener(`resize`, C), C());
          let e = 0;
          (m.forEach((t) => {
            let r = new Image();
            ((r.src = t),
              (r.onload = () => {
                (e++, e === m.length && (n.value = !1));
              }),
              (r.onerror = () => {
                (e++, e === m.length && (n.value = !1));
              }));
          }),
            (l = setInterval(x, 5e3)));
        }),
        u(() => {
          (window.removeEventListener(`resize`, C), l && clearInterval(l));
        }),
        (t, i) => (
          A(),
          h(
            d,
            null,
            [
              r(
                p(
                  `section`,
                  K,
                  [
                    ...(i[0] ||= [
                      p(
                        `div`,
                        {
                          class: `w-full aspect-[16/7] bg-[#FFFFFF] dark:bg-gray-800 animate-pulse rounded-[20px]`,
                        },
                        null,
                        -1,
                      ),
                    ]),
                  ],
                  512,
                ),
                [[T, n.value]],
              ),
              r(
                p(
                  `section`,
                  q,
                  [
                    p(`div`, J, [
                      p(
                        `div`,
                        {
                          class: e([
                            `flex h-auto items-center`,
                            {
                              "transition-transform duration-700 ease-in-out":
                                s.value,
                            },
                          ]),
                          style: _({
                            transform: b.value.transform,
                            gap: b.value.gap,
                            width: `100%`,
                          }),
                        },
                        [
                          (A(!0),
                          h(
                            d,
                            null,
                            o(
                              g.value,
                              (e, t) => (
                                A(),
                                h(
                                  `div`,
                                  {
                                    key: t,
                                    class: `relative h-auto flex-shrink-0 rounded-[20px] overflow-hidden shadow-lg transition-all duration-500`,
                                    style: _({
                                      width: b.value.itemWidth,
                                      transform:
                                        v.value === t
                                          ? `scale(1)`
                                          : `scale(0.97)`,
                                      opacity: v.value === t ? `1` : `0.6`,
                                    }),
                                  },
                                  [
                                    p(
                                      `img`,
                                      {
                                        src: e,
                                        class: `w-full h-auto object-contain pointer-events-none rounded-[20px]`,
                                        alt: `Mie Gacoan Banner`,
                                      },
                                      null,
                                      8,
                                      Y,
                                    ),
                                  ],
                                  4,
                                )
                              ),
                            ),
                            128,
                          )),
                        ],
                        6,
                      ),
                    ]),
                    p(`div`, ae, [
                      (A(!0),
                      h(
                        d,
                        null,
                        o(
                          m.length,
                          (t, n) => (
                            A(),
                            h(
                              `button`,
                              {
                                key: n,
                                onClick: (e) => S(n),
                                class: e([
                                  `h-2.5 rounded-full transition-all duration-300`,
                                  y.value === n
                                    ? `w-10 bg-gradient-to-r from-[#EC008C] to-[#D12B7E]`
                                    : `w-6 bg-[#17308F]/20`,
                                ]),
                                "aria-label": `Go to slide`,
                              },
                              null,
                              10,
                              oe,
                            )
                          ),
                        ),
                        128,
                      )),
                    ]),
                  ],
                  512,
                ),
                [[T, !n.value]],
              ),
            ],
            64,
          )
        )
      );
    },
  },
  X = {
    __name: `BaseButton`,
    props: {
      href: String,
      variant: { type: String, default: `primary` },
      size: { type: String, default: `md` },
      customClass: { type: String, default: `` },
    },
    emits: [`click`],
    setup(n) {
      let r = {
          primary: `bg-[#EC008C] text-white shadow-lg active:scale-95 hover:bg-pink-600`,
          secondary: `bg-[#F5C361] text-gray-900 shadow-[0_8px_0_rgb(212,160,50)] active:translate-y-1 active:shadow-none border-2 border-white/20 dark:border-gray-800/20`,
          white: `bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xl hover:scale-105 hover:bg-gray-100 dark:hover:bg-gray-700`,
          card: `bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg active:scale-95 border-b-4 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700`,
        },
        i = {
          sm: `text-[13px] w-[140px] h-[48px] rounded-2xl tracking-tight md:text-[15px] md:w-[180px] md:h-[55px] md:tracking-widest`,
          md: `text-[18px] w-[220px] h-[65px] rounded-2xl tracking-widest`,
          lg: `w-full h-[85px] rounded-2xl tracking-[0.1em] text-[20px]`,
          fluid: `px-6 py-4 rounded-xl w-full tracking-widest`,
          card: `py-5 rounded-2xl flex-col gap-1`,
        };
      return (a, o) => (
        A(),
        C(
          k(n.href ? `a` : `button`),
          {
            href: n.href,
            onClick: (o[0] ||= (e) => a.$emit(`click`)),
            class: e([
              `transition-all font-black uppercase text-center flex items-center justify-center`,
              r[n.variant],
              i[n.size],
              n.customClass,
            ]),
          },
          { default: s(() => [t(a.$slots, `default`)]), _: 3 },
          8,
          [`href`, `class`],
        )
      );
    },
  },
  Z = {
    __name: `Icons`,
    props: {
      name: { type: String, required: !0 },
      className: { type: String, default: `w-5 h-5` },
    },
    setup(t) {
      return (n, r) =>
        t.name === `instagram`
          ? (A(),
            h(
              `svg`,
              {
                key: 0,
                class: e(t.className),
                viewBox: `0 0 24 24`,
                fill: `currentColor`,
              },
              [
                ...(r[0] ||= [
                  p(
                    `path`,
                    {
                      d: `M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z`,
                    },
                    null,
                    -1,
                  ),
                ]),
              ],
              2,
            ))
          : t.name === `facebook`
            ? (A(),
              h(
                `svg`,
                {
                  key: 1,
                  class: e(t.className),
                  viewBox: `0 0 24 24`,
                  fill: `currentColor`,
                },
                [
                  ...(r[1] ||= [
                    p(
                      `path`,
                      {
                        d: `M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z`,
                      },
                      null,
                      -1,
                    ),
                  ]),
                ],
                2,
              ))
            : t.name === `tiktok`
              ? (A(),
                h(
                  `svg`,
                  {
                    key: 2,
                    class: e(t.className),
                    viewBox: `0 0 24 24`,
                    fill: `currentColor`,
                  },
                  [
                    ...(r[2] ||= [
                      p(
                        `path`,
                        {
                          d: `M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c0 1.96-.5 3.96-1.63 5.53-1.42 1.96-3.83 3.14-6.31 2.92-2.58-.23-4.9-1.78-6.02-4.04-1.14-2.31-1.12-5.17.1-7.44 1.25-2.31 3.73-3.87 6.42-3.87.16 0 .32 0 .48.01v4.22c-.11-.01-.22-.01-.33-.01-1.04-.04-2.11.31-2.92 1.01-.84.72-1.31 1.83-1.22 2.94.09 1.14.71 2.19 1.69 2.78 1.05.63 2.38.74 3.52.28 1.16-.47 1.99-1.54 2.15-2.8.03-.23.05-.46.05-.69V.02h-2.06z`,
                        },
                        null,
                        -1,
                      ),
                    ]),
                  ],
                  2,
                ))
              : t.name === `linkedin`
                ? (A(),
                  h(
                    `svg`,
                    {
                      key: 3,
                      class: e(t.className),
                      viewBox: `0 0 24 24`,
                      fill: `currentColor`,
                    },
                    [
                      ...(r[3] ||= [
                        p(
                          `path`,
                          {
                            d: `M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z`,
                          },
                          null,
                          -1,
                        ),
                      ]),
                    ],
                    2,
                  ))
                : t.name === `recruitment`
                  ? (A(),
                    h(
                      `svg`,
                      {
                        key: 4,
                        class: e(t.className),
                        fill: `currentColor`,
                        viewBox: `0 0 24 24`,
                      },
                      [
                        ...(r[4] ||= [
                          p(
                            `path`,
                            {
                              d: `M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z`,
                            },
                            null,
                            -1,
                          ),
                        ]),
                      ],
                      2,
                    ))
                  : t.name === `web`
                    ? (A(),
                      h(
                        `svg`,
                        {
                          key: 5,
                          class: e(t.className),
                          fill: `currentColor`,
                          viewBox: `0 0 24 24`,
                        },
                        [
                          ...(r[5] ||= [
                            p(
                              `path`,
                              {
                                d: `M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 015.08 16zm2.95-8H5.08a7.987 7.987 0 013.33-3.56A15.65 15.65 0 007.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.34.16-2h4.68c.09.66.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z`,
                              },
                              null,
                              -1,
                            ),
                          ]),
                        ],
                        2,
                      ))
                    : t.name === `pickup`
                      ? (A(),
                        h(
                          `svg`,
                          {
                            key: 6,
                            class: e(t.className),
                            fill: `currentColor`,
                            viewBox: `0 0 24 24`,
                          },
                          [
                            ...(r[6] ||= [
                              p(
                                `path`,
                                {
                                  d: `M15.5 2H8.5C6.567 2 5 3.567 5 5.5v13C5 20.433 6.567 22 8.5 22h7c1.933 0 3.5-1.567 3.5-3.5v-13C19 3.567 17.433 2 15.5 2zM17 18.5c0 .828-.672 1.5-1.5 1.5h-7C7.672 20 7 19.328 7 18.5v-13C7 4.672 7.672 4 8.5 4h7C16.328 4 17 4.672 17 5.5v13zM12 15.5a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z`,
                                },
                                null,
                                -1,
                              ),
                            ]),
                          ],
                          2,
                        ))
                      : t.name === `dinein`
                        ? (A(),
                          h(
                            `svg`,
                            {
                              key: 7,
                              class: e(t.className),
                              xmlns: `http://www.w3.org/2000/svg`,
                              viewBox: `0 0 24 24`,
                              fill: `none`,
                              stroke: `currentColor`,
                              "stroke-width": `2.5`,
                              "stroke-linecap": `round`,
                              "stroke-linejoin": `round`,
                            },
                            [
                              ...(r[7] ||= [
                                p(
                                  `path`,
                                  {
                                    d: `M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2`,
                                  },
                                  null,
                                  -1,
                                ),
                                p(`path`, { d: `M7 2v20` }, null, -1),
                                p(
                                  `path`,
                                  {
                                    d: `M21 15V2v0a5 5 0 0 0-5-5v6c0 1.1.9 2 2 2h3Zm0 0v7`,
                                  },
                                  null,
                                  -1,
                                ),
                              ]),
                            ],
                            2,
                          ))
                        : t.name === `takeaway`
                          ? (A(),
                            h(
                              `svg`,
                              {
                                key: 8,
                                class: e(t.className),
                                xmlns: `http://www.w3.org/2000/svg`,
                                viewBox: `0 0 24 24`,
                                fill: `none`,
                                stroke: `currentColor`,
                                "stroke-width": `2.5`,
                                "stroke-linecap": `round`,
                                "stroke-linejoin": `round`,
                              },
                              [
                                ...(r[8] ||= [
                                  p(
                                    `path`,
                                    {
                                      d: `M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z`,
                                    },
                                    null,
                                    -1,
                                  ),
                                  p(`path`, { d: `M3 6h18` }, null, -1),
                                  p(
                                    `path`,
                                    { d: `M16 10a4 4 0 0 1-8 0` },
                                    null,
                                    -1,
                                  ),
                                ]),
                              ],
                              2,
                            ))
                          : b(``, !0);
    },
  },
  ce = {
    class: `w-full flex-1 relative overflow-visible flex flex-col items-center justify-center`,
  },
  le = {
    class: `relative z-10 w-full max-w-xl md:max-w-4xl grid grid-cols-3 gap-7 xs:gap-4 sm:gap-6 md:flex md:flex-row md:items-center md:justify-center md:gap-12 p-6 sm:px-4`,
  },
  ue = [`disabled`],
  de = [`disabled`],
  fe = {
    key: 0,
    class: `fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity duration-300`,
  },
  pe = {
    key: 1,
    class: `fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-5 backdrop-blur-sm transition-opacity duration-300`,
  },
  me = {
    class: `bg-white dark:bg-gray-800 rounded-[45px] px-6 xs:px-8 pt-8 xs:pt-12 pb-7 xs:pb-10 w-full max-w-[340px] xs:max-w-[380px] text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-0 flex flex-col items-center`,
  },
  he = {
    class: `text-xl xs:text-2xl font-extrabold mb-3 xs:mb-4 text-[#D12B7E] dark:text-pink-500 tracking-tight leading-none`,
  },
  ge = {
    class: `text-gray-700 dark:text-gray-300 text-[12px] xs:text-[14px] font-medium leading-relaxed max-w-[280px] mb-6 xs:mb-8`,
  },
  _e = { class: `flex items-center justify-center gap-3 w-full px-2 xs:px-4` },
  ve = {
    key: 2,
    class: `fixed top-0 bottom-0 left-1/2 -translate-x-1/2 z-[9999] bg-black max-w-[530px] w-full flex flex-col justify-between p-6 select-none shadow-2xl overflow-hidden`,
  },
  ye = {
    __name: `CtaSection`,
    props: {
      kode: { type: String, default: `` },
      tableName: { type: [String, Number], default: `` },
      isScrolled: { type: Boolean, default: !1 },
    },
    emits: [`toggle-navbar`],
    setup(t, { emit: r }) {
      let o = r,
        {
          kota: s,
          tableNumber: l,
          fetchData: u,
          storeLog: f,
          findNearestBranch: g,
        } = L(),
        _ = a(!1),
        v = a(!1),
        y = a(`pickup`),
        x = a(!1),
        S = a(!1),
        w = n({
          show: !1,
          title: ``,
          message: ``,
          icon: `⚠️`,
          color: `#EC008C`,
          isConfirm: !1,
          confirmText: `Mengerti`,
          onConfirm: null,
        }),
        T = null,
        E = async () => {
          try {
            let e = await g(await I.getCoords());
            e && e.distance != null && e.distance > 100 && (S.value = !0);
          } catch (e) {
            console.error(e);
          }
        };
      j(() => {
        (u(), E());
      });
      let O = (
          e,
          t,
          n = `⚠️`,
          r = `#EC008C`,
          i = !1,
          a = `Mengerti`,
          o = null,
        ) => {
          Object.assign(w, {
            show: !0,
            title: e,
            message: t,
            icon: n,
            color: r,
            isConfirm: i,
            confirmText: a,
            onConfirm: o,
          });
        },
        k = () => {
          (w.onConfirm && w.onConfirm(), (w.show = !1));
        },
        N = () => {
          ((w.show = !1), (_.value = !1));
        },
        P = (e) => {
          ((_.value = !1), (window.location.href = e));
        },
        R = async (e) => {
          if (((y.value = e), !_.value)) {
            _.value = !0;
            try {
              let t = await I.getCoords(),
                n = null,
                r = null,
                i = null,
                a = null,
                o = null,
                s = null;
              if (t) {
                ((i = t.lat), (a = t.lng));
                try {
                  let e = await (
                    await fetch(
                      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${t.lat}&lon=${t.lng}`,
                    )
                  ).json();
                  (e && e.display_name && (n = e.display_name),
                    e &&
                      e.address &&
                      (r =
                        e.address.city ||
                        e.address.town ||
                        e.address.county ||
                        e.address.state ||
                        null));
                } catch (e) {
                  console.error(`Failed to fetch address from Nominatim`, e);
                }
                try {
                  ((s = await g(t)), s && s.branch && (o = s.branch.no_code));
                } catch (e) {
                  console.error(`Failed to find nearest branch`, e);
                }
              }
              if ((await f(`Mode: ${e}`, n, i, a, o, r), !t)) {
                ((_.value = !1),
                  O(
                    `Lokasi Mati`,
                    `Aktifkan GPS Anda dan berikan izin akses lokasi untuk melanjutkan pemesanan.`,
                    `📍`,
                    `#F5C361`,
                  ));
                return;
              }
              if (e === `pickup`) {
                O(`Freshly Cooked!`, ``, `🍝`, `#1D3FBF`, !0, `Pesan`, () => {
                  ((_.value = !0), P(F.ESB_ORDER_BASE_PROD));
                });
                return;
              }
              if (e === `dinein`) {
                ((_.value = !1), z());
                return;
              }
              e === `takeaway` &&
                (s && s.branch && s.distance <= 50
                  ? P(`${F.ESB_ORDER_BASE_PROD}/${o}/order?mode=Take%20Away%20`)
                  : ((_.value = !1),
                    O(
                      `Lokasi terlalu jauh!`,
                      `Lokasi anda terlalu jauh dari resto, silahkan klik tombol "Pickup" jika ingin pesan di luar resto...`,
                      `🏃`,
                    )));
            } catch (e) {
              ((_.value = !1),
                console.error(`Penyebab Error Sebenarnya:`, e),
                O(
                  `Opps!`,
                  `Terjadi kesalahan sistem saat mencari resto terdekat. Silahkan coba lagi.`,
                ));
            }
          }
        },
        z = async () => {
          ((v.value = !0), o(`toggle-navbar`, !1));
          let e = 0,
            t = setInterval(() => {
              document.getElementById(`reader`)
                ? (clearInterval(t),
                  (T = new M(`reader`)),
                  T.start({ facingMode: `environment` }, { fps: 15 }, (e) => {
                    if ((B(), e.startsWith(`http`))) {
                      let t = e.includes(`mode=takeaway`),
                        n = e.includes(`mode=dinein`);
                      if (y.value === `dinein` && t) {
                        O(
                          `QR Code Salah`,
                          `Anda memilih mode Dine In, tapi memindai QR Code untuk Take Away.`,
                          `❌`,
                        );
                        return;
                      }
                      if (y.value === `takeaway` && n) {
                        O(
                          `QR Code Salah`,
                          `Anda memilih mode Take Away, tapi memindai QR Code untuk Dine In.`,
                          `❌`,
                        );
                        return;
                      }
                      ((_.value = !0), P(e));
                    } else O(`Gagal`, `QR Code tidak valid!`);
                  })
                    .then(() => {
                      let e = document.querySelector(`#reader video`);
                      e &&
                        ((e.style.width = `100%`),
                        (e.style.height = `100%`),
                        (e.style.objectFit = `cover`),
                        (e.style.position = `absolute`),
                        (e.style.top = `0`),
                        (e.style.left = `0`),
                        (e.style.zIndex = `1`));
                    })
                    .catch((e) => {
                      (console.error(`Kamera Error: `, e),
                        O(
                          `Kamera Error`,
                          `Pastikan izin kamera sudah diberikan.`,
                        ),
                        B());
                    }))
                : (e++,
                  e >= 20 &&
                    (clearInterval(t),
                    console.error(`Elemen #reader gagal dimuat di DOM.`),
                    O(
                      `Gagal`,
                      `Sistem lambat memuat UI kamera. Silakan coba lagi.`,
                    ),
                    B()));
            }, 100);
        },
        B = () => {
          (o(`toggle-navbar`, !0),
            T && T.isScanning
              ? T.stop()
                  .then(() => {
                    (T.clear(), (v.value = !1), (x.value = !1));
                  })
                  .catch(() => {
                    ((v.value = !1), (x.value = !1));
                  })
              : ((v.value = !1), (x.value = !1)));
        },
        V = async () => {
          if (T && T.isScanning)
            try {
              ((x.value = !x.value),
                await T.applyVideoConstraints({
                  advanced: [{ torch: x.value }],
                }));
            } catch {
              console.warn(`Torch API not supported.`);
            }
        };
      return (n, r) => (
        A(),
        h(
          d,
          null,
          [
            p(
              `section`,
              {
                class: e([
                  `max-w-[530px] mx-auto flex justify-center font-nunito overflow-hidden bg-white dark:bg-gray-900 border-none shadow-none transition-all duration-300`,
                  t.isScrolled ? `rounded-t-none` : `rounded-t-[30px]`,
                ]),
              },
              [
                p(`div`, ce, [
                  p(`div`, le, [
                    p(
                      `button`,
                      {
                        onClick: (r[0] ||= (e) => R(`pickup`)),
                        class: e([
                          `flex flex-col items-center justify-center aspect-square w-full md:w-[110px] md:h-[110px] rounded-[24px] transition-all duration-300 outline-none focus:outline-none touch-manipulation hover:scale-105 shadow-[0_6px_15px_rgba(0,0,0,0.15)] dark:shadow-none`,
                          `bg-[#EC008C] text-white`,
                        ]),
                      },
                      [
                        ...(r[3] ||= [
                          m(
                            `<div class="w-10 h-10 flex items-center justify-center mb-1"><svg width="64" height="42" viewBox="0 0 64 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M58.1327 24.2738H5.60163C3.5391 24.2738 1.86719 22.6019 1.86719 20.5394C1.86719 18.4768 3.5391 16.8049 5.60163 16.8049H58.1327C60.1953 16.8049 61.8672 18.4768 61.8672 20.5394C61.8672 22.6019 60.1953 24.2738 58.1327 24.2738Z" stroke="white" stroke-width="3.73444" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.60254 24.2737L9.84113 35.5767C10.6611 37.763 12.7511 39.2114 15.0861 39.2114H48.65C50.9851 39.2114 53.0751 37.763 53.8951 35.5767L58.1337 24.2737" stroke="white" stroke-width="3.73444" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M58.1337 16.8049L53.8951 5.50192C53.0751 3.31565 50.9851 1.86719 48.65 1.86719H15.0861C12.7511 1.86719 10.6611 3.31565 9.84113 5.50192L5.60254 16.8049" stroke="white" stroke-width="3.73444" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20.6641 35.4771V39.2115" stroke="white" stroke-width="3.73444" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M31.8672 35.4771V39.2115" stroke="white" stroke-width="3.73444" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M43.0713 35.4771V39.2115" stroke="white" stroke-width="3.73444" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path></svg></div><span class="font-extrabold text-[12px] xs:text-[13px] sm:text-[14px] md:text-[15px] tracking-tight whitespace-nowrap"> Pick Up </span>`,
                            2,
                          ),
                        ]),
                      ],
                    ),
                    p(
                      `button`,
                      {
                        onClick: (r[1] ||= (e) => R(`dinein`)),
                        disabled: _.value || S.value,
                        class: e([
                          `flex flex-col items-center justify-center aspect-square w-full md:w-[110px] md:h-[110px] rounded-[24px] transition-all duration-300 outline-none focus:outline-none touch-manipulation shadow-[0_6px_15px_rgba(0,0,0,0.15)] dark:shadow-none`,
                          S.value
                            ? `bg-gray-200 text-gray-400 cursor-not-allowed`
                            : `bg-[#EC008C] text-white hover:scale-105`,
                          _.value && !S.value
                            ? `opacity-50 cursor-not-allowed`
                            : ``,
                        ]),
                      },
                      [
                        ...(r[4] ||= [
                          p(
                            `div`,
                            {
                              class: `w-10 h-10 flex items-center justify-center mb-1`,
                            },
                            [
                              p(
                                `svg`,
                                {
                                  width: `66`,
                                  height: `50`,
                                  viewBox: `0 0 66 50`,
                                  fill: `none`,
                                  xmlns: `http://www.w3.org/2000/svg`,
                                },
                                [
                                  p(`path`, {
                                    d: `M63.582 35.8208H62.7524C62.295 28.5126 59.2325 21.705 54.0089 16.4814C50.0283 12.5008 45.1275 9.77602 39.7867 8.50131V7.03624C39.7867 3.15646 36.6303 0 32.7505 0C28.8707 0 25.7143 3.15646 25.7143 7.03624V8.50131C20.3735 9.77615 15.4727 12.5008 11.4921 16.4814C6.26852 21.705 3.20609 28.5126 2.74861 35.8208H1.91897C0.859189 35.8208 0 36.68 0 37.7398C0 44.4413 5.45206 49.8933 12.1535 49.8933H53.0916C56.3413 49.8933 59.4306 48.6373 61.7901 46.3565C64.183 44.0434 65.501 40.9833 65.501 37.7398C65.501 36.68 64.6418 35.8208 63.582 35.8208ZM29.5522 7.03624C29.5522 5.2727 30.987 3.83795 32.7505 3.83795C34.514 3.83795 35.9488 5.2727 35.9488 7.03624V7.84477C34.8933 7.73385 33.8265 7.6759 32.7505 7.6759C31.6745 7.6759 30.6076 7.73385 29.5522 7.84477V7.03624ZM32.7505 11.5138C46.5661 11.5138 57.9199 22.2523 58.906 35.8208H6.595C7.5811 22.2523 18.9349 11.5138 32.7505 11.5138ZM53.0916 46.0554H12.1535C8.22843 46.0554 4.92984 43.3221 4.06144 39.6588H61.4223C60.5021 43.2776 57.0598 46.0554 53.0916 46.0554Z`,
                                    fill: `white`,
                                  }),
                                ],
                              ),
                            ],
                            -1,
                          ),
                          p(
                            `span`,
                            {
                              class: `font-extrabold text-[12px] xs:text-[13px] sm:text-[14px] md:text-[15px] tracking-tight whitespace-nowrap`,
                            },
                            ` Dine In `,
                            -1,
                          ),
                        ]),
                      ],
                      10,
                      ue,
                    ),
                    p(
                      `button`,
                      {
                        onClick: (r[2] ||= (e) => R(`takeaway`)),
                        disabled: _.value || S.value,
                        class: e([
                          `flex flex-col items-center justify-center aspect-square w-full md:w-[110px] md:h-[110px] rounded-[24px] transition-all duration-300 outline-none focus:outline-none touch-manipulation shadow-[0_6px_15px_rgba(0,0,0,0.15)] dark:shadow-none`,
                          S.value
                            ? `bg-gray-200 text-gray-400 cursor-not-allowed`
                            : `bg-[#EC008C] text-white hover:scale-105`,
                          _.value && !S.value
                            ? `opacity-50 cursor-not-allowed`
                            : ``,
                        ]),
                      },
                      [
                        ...(r[5] ||= [
                          m(
                            `<div class="w-10 h-10 flex items-center justify-center mb-1"><svg width="59" height="51" viewBox="0 0 59 51" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M57.1523 15.9267H46.5243L53.6213 8.82974C55.6389 6.81216 55.6389 3.5293 53.6213 1.5116H53.6212C52.6465 0.53691 51.347 0.000114931 49.9622 0.000114931C48.5773 0.000114931 47.2777 0.53691 46.3031 1.5116L34.5939 13.2206C33.8282 13.9864 33.3537 14.9347 33.1693 15.9266H25.707C25.519 14.9057 25.0304 13.9676 24.2833 13.2206L12.5742 1.51149C11.5995 0.536795 10.3001 0 8.91507 0C7.53019 0 6.23064 0.536795 5.25606 1.5116C4.28136 2.4863 3.74457 3.78574 3.74457 5.17062C3.74457 6.5555 4.28136 7.85505 5.25606 8.82963L12.3531 15.9266H1.72492C0.772304 15.9266 0 16.6989 0 17.6516V26.0462C0 26.9988 0.772304 27.7711 1.72492 27.7711H3.57932C5.36277 33.9467 7.17704 40.2023 8.93496 46.263L9.20566 47.1962C9.86561 49.4714 11.9855 51.0001 14.481 51.0001H44.3885C46.8863 51.0001 49.0067 49.4696 49.6651 47.1919C51.5367 40.7177 53.4118 34.2443 55.2876 27.7712H57.1523C58.1049 27.7712 58.8772 26.9989 58.8772 26.0463V17.6517C58.8772 16.6989 58.1049 15.9267 57.1523 15.9267ZM37.0333 15.66L48.7424 3.95087C49.0655 3.62773 49.4986 3.44984 49.962 3.44984C50.4255 3.44984 50.8587 3.62773 51.1818 3.95087C51.8543 4.62347 51.8543 5.71776 51.1818 6.39025L39.4728 18.0995C38.8003 18.7722 37.706 18.7718 37.0333 18.0995C36.3607 17.4269 36.3608 16.3326 37.0333 15.66ZM7.19429 5.17062C7.19429 4.70719 7.37219 4.27412 7.69532 3.95098C8.03157 3.61474 8.47338 3.44662 8.91496 3.44662C9.35665 3.44662 9.79846 3.61474 10.1347 3.95098L21.8439 15.66C22.167 15.9831 22.3449 16.4163 22.3449 16.8797C22.3449 17.3431 22.167 17.7763 21.8439 18.0995C21.1714 18.7719 20.0771 18.7721 19.4045 18.0995L7.69532 6.39025C7.3723 6.06711 7.19429 5.63404 7.19429 5.17062ZM3.44984 19.3766H15.8028L16.9652 20.5389C17.974 21.5477 19.2991 22.052 20.6242 22.052C21.9492 22.052 23.2744 21.5477 24.2833 20.5388C24.6325 20.1896 24.9245 19.7982 25.1567 19.3766H33.7216C33.9511 19.7936 34.2409 20.1859 34.5939 20.5389C35.6028 21.5477 36.9279 22.052 38.2529 22.052C39.578 22.052 40.9033 21.5477 41.9121 20.5389L43.0743 19.3767H55.4274V24.3215H3.44984V19.3766ZM46.3507 46.234C46.1232 47.0213 45.3345 47.5503 44.3884 47.5503H14.4809C13.5356 47.5503 12.747 47.0217 12.5189 46.2352L12.2482 45.3021C10.5813 39.5555 8.86367 33.6333 7.17003 27.7712H51.6958C49.9127 33.9251 48.1299 40.0791 46.3507 46.234Z" fill="white"></path><path d="M18.0846 43.3667C18.2091 44.2257 18.9464 44.8445 19.7895 44.8445C19.8718 44.8445 19.9552 44.8387 20.039 44.8265C20.9819 44.6898 21.6354 43.8147 21.4987 42.872L19.8159 31.2611C19.6793 30.3184 18.8047 29.6649 17.8615 29.8015C16.9187 29.9381 16.2651 30.8131 16.4019 31.7559L18.0846 43.3667Z" fill="white"></path><path d="M29.428 44.8443C30.3808 44.8443 31.153 44.072 31.153 43.1194V31.5085C31.153 30.5559 30.3807 29.7836 29.428 29.7836C28.4754 29.7836 27.7031 30.5559 27.7031 31.5085V43.1194C27.7031 44.072 28.4754 44.8443 29.428 44.8443Z" fill="white"></path><path d="M38.8166 44.8264C38.9004 44.8386 38.9838 44.8444 39.0661 44.8444C39.9092 44.8444 40.6466 44.2255 40.771 43.3666L42.4537 31.7558C42.5903 30.813 41.9368 29.9379 40.9941 29.8013C40.0514 29.6645 39.1763 30.3182 39.0397 31.2609L37.3569 42.8718C37.2202 43.8148 37.8738 44.6898 38.8166 44.8264Z" fill="white"></path></svg></div><span class="font-extrabold text-[12px] xs:text-[13px] sm:text-[14px] md:text-[15px] tracking-tight whitespace-nowrap"> Take Away </span>`,
                            2,
                          ),
                        ]),
                      ],
                      10,
                      de,
                    ),
                  ]),
                ]),
              ],
              2,
            ),
            (A(),
            C(D, { to: `body` }, [
              _.value
                ? (A(),
                  h(`div`, fe, [
                    ...(r[6] ||= [
                      p(
                        `div`,
                        {
                          class: `w-14 h-14 md:w-16 md:h-16 border-4 border-white/20 border-t-[#EC008C] rounded-full animate-spin mb-4`,
                        },
                        null,
                        -1,
                      ),
                      p(
                        `p`,
                        {
                          class: `text-white text-xs md:text-sm font-bold tracking-widest animate-pulse`,
                        },
                        `MOHON TUNGGU...`,
                        -1,
                      ),
                    ]),
                  ]))
                : b(``, !0),
              w.show
                ? (A(),
                  h(`div`, pe, [
                    p(`div`, me, [
                      (r[13] ||= p(
                        `div`,
                        {
                          class: `w-24 h-24 xs:w-32 xs:h-32 flex items-center justify-center mb-4 xs:mb-6 animate-floating-card`,
                        },
                        [
                          p(`img`, {
                            src: `/background/icon (1).png`,
                            class: `w-full h-full object-contain drop-shadow-md`,
                            alt: `alert-icon`,
                          }),
                        ],
                        -1,
                      )),
                      p(`h3`, he, i(w.title), 1),
                      p(`p`, ge, [
                        w.title.toLowerCase().includes(`fresh`)
                          ? (A(),
                            h(
                              d,
                              { key: 0 },
                              [
                                (r[7] ||= c(
                                  ` Pesanan kamu akan langsung diproses setelah orderan masuk.`,
                                  -1,
                                )),
                                (r[8] ||= p(`br`, null, null, -1)),
                                (r[9] ||= p(
                                  `span`,
                                  {
                                    class: `font-bold text-black dark:text-white`,
                                  },
                                  `Siap diambil ya !`,
                                  -1,
                                )),
                              ],
                              64,
                            ))
                          : b(``, !0),
                        w.title.toLowerCase().includes(`jauh`)
                          ? (A(),
                            h(
                              d,
                              { key: 1 },
                              [
                                (r[10] ||= c(
                                  ` Lokasi anda terlalu jauh dari resto, silahkan klik tombol `,
                                  -1,
                                )),
                                (r[11] ||= p(
                                  `span`,
                                  {
                                    class: `font-bold text-black dark:text-white`,
                                  },
                                  `"Pickup"`,
                                  -1,
                                )),
                                (r[12] ||= c(
                                  ` jika ingin pesan di luar resto... `,
                                  -1,
                                )),
                              ],
                              64,
                            ))
                          : (A(), h(d, { key: 2 }, [c(i(w.message), 1)], 64)),
                      ]),
                      p(`div`, _e, [
                        w.isConfirm
                          ? (A(),
                            h(
                              `button`,
                              {
                                key: 0,
                                onClick: N,
                                class: `flex-1 bg-[#D4D4D4] hover:bg-gray-400 text-white font-bold text-[13px] xs:text-[14px] py-2.5 px-4 rounded-full shadow-md transition-all duration-200 outline-none focus:outline-none touch-manipulation`,
                              },
                              ` Batal `,
                            ))
                          : b(``, !0),
                        p(
                          `button`,
                          {
                            onClick: k,
                            class: `flex-1 bg-[#D12B7E] hover:bg-[#b5206b] text-white font-bold text-[13px] xs:text-[14px] py-2.5 px-4 rounded-full shadow-md transition-all duration-200 outline-none focus:outline-none touch-manipulation`,
                          },
                          i(w.confirmText),
                          1,
                        ),
                      ]),
                    ]),
                  ]))
                : b(``, !0),
              v.value
                ? (A(),
                  h(`div`, ve, [
                    p(
                      `div`,
                      {
                        class: `w-full flex justify-between items-center z-50 pt-4 px-2 bg-gradient-to-b from-black/60 to-transparent pb-6`,
                      },
                      [
                        p(
                          `button`,
                          {
                            onClick: V,
                            class: `w-12 h-12 flex items-center justify-center text-white active:scale-90 transition-transform bg-black/40 rounded-full backdrop-blur-sm border border-white/10`,
                          },
                          [
                            ...(r[14] ||= [
                              p(
                                `svg`,
                                {
                                  xmlns: `http://www.w3.org/2000/svg`,
                                  fill: `none`,
                                  viewBox: `0 0 24 24`,
                                  "stroke-width": `2.5`,
                                  stroke: `currentColor`,
                                  class: `w-7 h-7`,
                                },
                                [
                                  p(`path`, {
                                    "stroke-linecap": `round`,
                                    "stroke-linejoin": `round`,
                                    d: `M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z`,
                                  }),
                                ],
                                -1,
                              ),
                            ]),
                          ],
                        ),
                        p(
                          `button`,
                          {
                            onClick: B,
                            class: `w-12 h-12 bg-black/40 hover:bg-black/60 active:scale-95 text-white rounded-full flex items-center justify-center transition-all border border-white/30 backdrop-blur-md`,
                          },
                          [
                            ...(r[15] ||= [
                              p(
                                `svg`,
                                {
                                  xmlns: `http://www.w3.org/2000/svg`,
                                  fill: `none`,
                                  viewBox: `0 0 24 24`,
                                  "stroke-width": `3`,
                                  stroke: `currentColor`,
                                  class: `w-6 h-6`,
                                },
                                [
                                  p(`path`, {
                                    "stroke-linecap": `round`,
                                    "stroke-linejoin": `round`,
                                    d: `M6 18L18 6M6 6l12 12`,
                                  }),
                                ],
                                -1,
                              ),
                            ]),
                          ],
                        ),
                      ],
                    ),
                    (r[16] ||= p(
                      `div`,
                      {
                        class: `absolute inset-0 w-full h-full z-10 overflow-hidden bg-black flex items-center justify-center`,
                      },
                      [
                        p(`div`, {
                          id: `reader`,
                          class: `w-full h-full bg-black pointer-events-none`,
                        }),
                      ],
                      -1,
                    )),
                    (r[17] ||= p(
                      `div`,
                      {
                        class: `relative w-full flex-grow flex flex-col items-center justify-center z-30 pointer-events-none`,
                      },
                      [
                        p(
                          `p`,
                          {
                            class: `text-white font-bold text-xl xs:text-2xl text-center tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] mt-20`,
                          },
                          ` Scan a QR Code `,
                        ),
                      ],
                      -1,
                    )),
                  ]))
                : b(``, !0),
            ])),
          ],
          64,
        )
      );
    },
  },
  be = {
    class: `max-w-[530px] mx-auto py-6 md:py-8 bg-white dark:bg-gray-900 font-nunito transition-colors duration-300`,
  },
  xe = { class: `max-w-6xl mx-auto px-4 md:px-6` },
  Se = { class: `grid grid-cols-5 gap-2 sm:gap-4 max-w-5xl items-start` },
  Ce = {
    class: `relative w-full aspect-square flex items-center justify-center p-1.5 transition-transform duration-300 group-hover:scale-105`,
  },
  we = {
    class: `relative w-[90%] h-[90%] flex items-center justify-center z-10 overflow-visible`,
  },
  Te = [`src`, `alt`],
  Ee = {
    class: `mt-2 text-[#17308F] font-bold text-[8px] xs:text-[9px] md:text-[11px] text-center leading-tight whitespace-pre-line h-8 flex items-start justify-center`,
  },
  De = R(
    {
      __name: `FavoriteSection`,
      setup(e) {
        let t = a([
          {
            image: `/background/gacoan.png`,
            name: `Mie
Gacoan`,
            scale: 1.4,
          },
          {
            image: `/background/hompimpa.png`,
            name: `Mie
Hompimpa`,
            scale: 1.4,
          },
          {
            image: `/background/udangrambutan.png`,
            name: `Udang
Rambutan`,
            scale: 1.15,
          },
          {
            image: `/background/gobaksodor.png`,
            name: `Es Gobak
Sodor`,
            scale: 1.05,
          },
          {
            image: `/background/hazelnutchoco.png`,
            name: `Hazelnut
Choco`,
            scale: 0.85,
          },
        ]);
        return (e, n) => (
          A(),
          h(`section`, be, [
            p(`div`, xe, [
              (n[1] ||= p(
                `div`,
                { class: `mb-4` },
                [
                  p(
                    `h2`,
                    {
                      class: `text-xl md:text-2xl font-black text-[#17308F] dark:text-blue-400 tracking-wide`,
                    },
                    ` Gacoanku's Favorite `,
                  ),
                ],
                -1,
              )),
              p(`div`, Se, [
                (A(!0),
                h(
                  d,
                  null,
                  o(
                    t.value,
                    (e, t) => (
                      A(),
                      h(
                        `div`,
                        { key: t, class: `flex flex-col items-center group` },
                        [
                          p(`div`, Ce, [
                            (n[0] ||= p(
                              `div`,
                              {
                                class: `absolute inset-0 rounded-full bg-[#17308F] shadow-md`,
                              },
                              null,
                              -1,
                            )),
                            p(`div`, we, [
                              p(
                                `img`,
                                {
                                  src: e.image,
                                  alt: e.name,
                                  style: _({
                                    transform: e.scale
                                      ? `scale(${e.scale})`
                                      : `scale(1)`,
                                  }),
                                  class: `w-full h-full object-contain filter drop-shadow-[0_4px_4px_rgba(0,0,0,0.3)] group-hover:animate-wobble`,
                                },
                                null,
                                12,
                                Te,
                              ),
                            ]),
                          ]),
                          p(`span`, Ee, i(e.name), 1),
                        ],
                      )
                    ),
                  ),
                  128,
                )),
              ]),
            ]),
          ])
        );
      },
    },
    [[`__scopeId`, `data-v-d350100b`]],
  ),
  Oe = {
    class: `max-w-[530px] mx-auto bg-white dark:bg-gray-900 pb-16 pt-4 flex justify-center px-4 md:px-8 font-nunito transition-colors duration-300`,
  },
  ke = {
    class: `w-full max-w-4xl flex flex-col transition-colors duration-300`,
  },
  Ae = { class: `w-full space-y-5 md:space-y-6` },
  je = {
    class: `w-10 h-10 md:w-12 md:h-12 shrink-0 flex items-center justify-center p-0.5 mt-1`,
  },
  Me = [`src`, `alt`],
  Ne = { class: `flex-grow pt-0 md:pt-0.5` },
  Pe = {
    class: `text-base md:text-xl font-black mb-1 md:mb-1.5 leading-tight tracking-tight text-[#EC008C]`,
  },
  Fe = {
    class: `text-[11px] md:text-sm font-extrabold leading-tight text-[#17308F] max-w-[280px]`,
  },
  Q = {
    __name: `InfoBanner`,
    setup(e) {
      let t = a([
        {
          title: `Tentuin Cara Ordermu!`,
          description: `Mau Pick-up? Dine in? Take Away? Sesuaikan dengan kebutuhanmu!`,
          icon: `/background/asset (1).png`,
        },
        {
          title: `Pilih Menu`,
          description: `Scan QR atau buka web, pilih menu favoritmu sesuka hati.`,
          icon: `/background/asset (2).png`,
        },
        {
          title: `Bayar Cashless`,
          description: `Bayar instan pake QRIS, dompet digital, atau transfer bank.`,
          icon: `/background/asset (3).png`,
        },
        {
          title: `Tunggu Disiapin`,
          description: `Tim Gacoan bakal langsung bikinin pesananmu. Siap di ambil dalam 20 menit!`,
          icon: `/background/asset (4).png`,
        },
        {
          title: `Ambil & Gas!`,
          description: `Dateng ke resto, tunjukin nomor pesanan di area khusus Pick-up, langsung bawa pulang!`,
          icon: `/background/asset (5).png`,
        },
      ]);
      return (e, n) => (
        A(),
        h(`section`, Oe, [
          p(`div`, ke, [
            (n[0] ||= p(
              `div`,
              { class: `w-full mb-6 md:mb-8 flex justify-start` },
              [
                p(
                  `div`,
                  {
                    class: `bg-[#EC008C] text-white px-5 py-2 md:px-7 md:py-2.5 rounded-lg inline-flex items-center gap-1.5 font-black text-lg md:text-xl tracking-wide shadow-sm`,
                  },
                  [p(`span`, null, `5 Langkah Order`)],
                ),
              ],
              -1,
            )),
            p(`div`, Ae, [
              (A(!0),
              h(
                d,
                null,
                o(
                  t.value,
                  (e, t) => (
                    A(),
                    h(
                      `div`,
                      {
                        key: t,
                        class: `flex flex-row items-start gap-4 md:gap-5`,
                      },
                      [
                        p(`div`, je, [
                          p(
                            `img`,
                            {
                              src: e.icon,
                              alt: `Icon ` + e.title,
                              class: `w-full h-full object-contain`,
                            },
                            null,
                            8,
                            Me,
                          ),
                        ]),
                        p(`div`, Ne, [
                          p(`h2`, Pe, i(e.title), 1),
                          p(`p`, Fe, i(e.description), 1),
                        ]),
                      ],
                    )
                  ),
                ),
                128,
              )),
            ]),
          ]),
        ])
      );
    },
  },
  Ie = {
    class: `min-h-screen flex flex-col items-center relative text-gray-900 dark:text-gray-100`,
  },
  Le = { key: 0, class: `w-full min-h-screen flex flex-col` },
  Re = {
    class: `bg-white rounded-t-[30px] flex-grow pt-20 mt-[120px] w-full max-w-[530px]`,
  },
  ze = {
    key: 1,
    class: `flex flex-col min-h-screen w-full transition-opacity duration-500 max-w-[530px] mx-auto`,
  },
  Be = {
    key: 0,
    class: `fixed bottom-4 left-4 right-4 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.15)] z-[9999] p-5 rounded-3xl border border-[#EC008C]/10 dark:border-pink-900/30 md:bottom-10 md:left-1/2 md:-translate-x-1/2 md:w-[500px] transition-colors duration-300`,
  },
  Ve = { class: `flex items-center gap-4` },
  He = {
    class: `w-14 h-14 bg-gradient-to-br from-[#EC008C] to-[#D12B7E] rounded-2xl flex items-center justify-center shadow-lg shadow-[#EC008C]/25 flex-shrink-0`,
  },
  Ue = { class: `flex gap-3 mt-5` },
  We = {
    key: 0,
    class: `fixed inset-0 z-[999999] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center`,
  },
  Ge = [
    {
      path: `/`,
      name: `Home`,
      component: R(
        {
          __name: `Home`,
          setup(t) {
            let { kota: n, tableNumber: r, fetchData: i, storeLog: f } = L(),
              g = a(!0),
              x = a(!1),
              S = a(null),
              w = a(!0),
              T = a(!1),
              E = a(!1),
              D = a(!1),
              k = a(!1),
              M = async () => {
                ((g.value = !0),
                  (k.value = !1),
                  (await I.getCoords()) || (k.value = !0),
                  (g.value = !1));
              },
              N = () => {
                ((x.value = !x.value),
                  localStorage.setItem(`theme`, x.value ? `dark` : `light`));
              },
              P = () => {
                (window.scrollY > 20 ? (D.value = !0) : (D.value = !1),
                  window.scrollY > 100 ? (E.value = !0) : (E.value = !1));
              },
              F = () => {
                /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                  navigator.userAgent,
                ) &&
                  setTimeout(() => {
                    T.value = !0;
                  }, 1e3);
              },
              R = async () => {
                T.value = !1;
                let e = document.createElement(`a`);
                ((e.href = `/Gacoan.apk`),
                  (e.download = `Gacoan.apk`),
                  document.body.appendChild(e),
                  e.click(),
                  document.body.removeChild(e),
                  f(`📥 Download APK Started`));
              },
              z = () => {
                ((T.value = !1), f(`User Clicked Dismiss`));
              };
            return (
              j(async () => {
                (localStorage.getItem(`theme`) === `dark` && (x.value = !0),
                  i(),
                  window.addEventListener(`scroll`, P),
                  window.addEventListener(`beforeinstallprompt`, (e) => {
                    (e.preventDefault(), (S.value = e), g.value || F());
                  }),
                  (await I.getCoords())
                    ? setTimeout(() => {
                        ((g.value = !1), S.value && F());
                      }, 1e3)
                    : ((k.value = !0), (g.value = !1)));
              }),
              u(() => {
                window.removeEventListener(`scroll`, P);
              }),
              (t, r) => (
                A(),
                h(
                  `div`,
                  {
                    class: e([
                      { dark: x.value },
                      `font-fredoka transition-colors duration-300 bg-[#17308F]`,
                    ]),
                  },
                  [
                    p(`div`, Ie, [
                      g.value
                        ? (A(),
                          h(`div`, Le, [
                            (r[3] ||= p(
                              `div`,
                              {
                                class: `fixed w-full bg-[#17308F] dark:bg-gray-900 h-20 border-b border-white/10 top-0 z-50 flex items-center px-6 transition-colors duration-300`,
                              },
                              [
                                p(`div`, {
                                  class: `w-32 h-10 bg-white/10 animate-pulse rounded-xl`,
                                }),
                              ],
                              -1,
                            )),
                            p(`main`, Re, [
                              (A(),
                              h(
                                d,
                                null,
                                o(3, (e) =>
                                  p(
                                    `div`,
                                    {
                                      key: e,
                                      class: `w-full max-w-7xl mx-auto p-6`,
                                    },
                                    [
                                      ...(r[2] ||= [
                                        p(
                                          `div`,
                                          {
                                            class: `w-full h-48 bg-gray-200 animate-pulse rounded-3xl mb-6`,
                                          },
                                          null,
                                          -1,
                                        ),
                                      ]),
                                    ],
                                  ),
                                ),
                                64,
                              )),
                            ]),
                          ]))
                        : (A(),
                          h(`div`, ze, [
                            O(
                              B,
                              {
                                "show-navbar": w.value,
                                kota: v(n),
                                onToggleDark: N,
                                "is-dark": x.value,
                                "is-scrolled": D.value,
                              },
                              null,
                              8,
                              [`show-navbar`, `kota`, `is-dark`, `is-scrolled`],
                            ),
                            p(
                              `main`,
                              {
                                class: e([
                                  `flex-grow block relative bg-white dark:bg-gray-900 w-full mt-[160px] md:mt-[180px] shadow-[0_-10px_20px_rgba(0,0,0,0.05)] pt-2 pb-10 transition-all duration-300`,
                                  D.value
                                    ? `rounded-t-none`
                                    : `rounded-t-[30px]`,
                                ]),
                              },
                              [
                                p(
                                  `div`,
                                  {
                                    class: `cta-frozen-wrapper`,
                                    style: _({
                                      top: D.value ? `80px` : `140px`,
                                    }),
                                  },
                                  [
                                    (A(),
                                    C(y, null, {
                                      default: s(() => [
                                        O(
                                          ye,
                                          {
                                            "is-scrolled": D.value,
                                            onToggleNavbar: (r[0] ||= (e) =>
                                              (w.value = e)),
                                          },
                                          null,
                                          8,
                                          [`is-scrolled`],
                                        ),
                                      ]),
                                      fallback: s(() => [
                                        ...(r[4] ||= [
                                          p(
                                            `div`,
                                            {
                                              class: `max-w-[530px] mx-auto sm:py-12 mt-10 pt-7 md:pt-0 h-[190px] flex items-center justify-center font-nunito rounded-3xl bg-white/40 dark:bg-gray-800/60 backdrop-blur-xl border border-white/60 dark:border-gray-700/50 shadow-sm`,
                                            },
                                            [
                                              p(
                                                `div`,
                                                {
                                                  class: `flex flex-col items-center`,
                                                },
                                                [
                                                  p(`div`, {
                                                    class: `w-10 h-10 border-4 border-[#EC008C]/20 border-t-[#EC008C] rounded-full animate-spin mb-3`,
                                                  }),
                                                  p(
                                                    `p`,
                                                    {
                                                      class: `text-sm font-bold text-[#D12B7E] dark:text-pink-400 animate-pulse`,
                                                    },
                                                    `Menyiapkan Lokasi...`,
                                                  ),
                                                ],
                                              ),
                                            ],
                                            -1,
                                          ),
                                        ]),
                                      ]),
                                      _: 1,
                                    })),
                                  ],
                                  4,
                                ),
                                (r[5] ||= p(
                                  `div`,
                                  { class: `cta-spacer` },
                                  null,
                                  -1,
                                )),
                                O(se),
                                O(De),
                                O(Q),
                              ],
                              2,
                            ),
                            O(G),
                          ])),
                      O(
                        l,
                        { name: `fade-bounce` },
                        {
                          default: s(() => [
                            E.value && !g.value
                              ? (A(),
                                h(
                                  `a`,
                                  {
                                    key: 0,
                                    href: `http://cs.miegacoan.id/`,
                                    target: `_blank`,
                                    rel: `noopener noreferrer`,
                                    class: `fixed bottom-6 right-6 min-[530px]:right-[calc(50%-265px+16px)] z-[999] w-[88px] h-[88px] mx-auto md:w-24 md:h-24 bg-[#EC008C] rounded-[22px] p-2 shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 dynamic-bounce flex flex-col items-center justify-center text-center select-none decoration-none backdrop-blur-sm`,
                                    onClick: (r[1] ||= (e) =>
                                      v(f)(
                                        `Click: Floating Complaint Button Right`,
                                      )),
                                  },
                                  [
                                    ...(r[6] ||= [
                                      p(
                                        `div`,
                                        {
                                          class: `w-10 h-10 md:w-12 md:h-12 flex items-center justify-center mb-1`,
                                        },
                                        [
                                          p(`img`, {
                                            src: `/background/iconkeluhan.png`,
                                            alt: `Icon Keluhan`,
                                            class: `w-full h-full object-contain`,
                                          }),
                                        ],
                                        -1,
                                      ),
                                      p(
                                        `span`,
                                        {
                                          class: `text-white font-bold text-[9px] md:text-[10px] tracking-wide leading-tight`,
                                        },
                                        ` Ada Keluhan? `,
                                        -1,
                                      ),
                                    ]),
                                  ],
                                ))
                              : b(``, !0),
                          ]),
                          _: 1,
                        },
                      ),
                      O(
                        l,
                        { name: `fade-slide` },
                        {
                          default: s(() => [
                            T.value
                              ? (A(),
                                h(`div`, Be, [
                                  p(`div`, Ve, [
                                    p(`div`, He, [
                                      O(Z, {
                                        name: `takeaway`,
                                        class: `w-8 h-8 text-white`,
                                      }),
                                    ]),
                                    (r[7] ||= p(
                                      `div`,
                                      { class: `flex-grow` },
                                      [
                                        p(
                                          `h3`,
                                          {
                                            class: `font-black text-gray-900 dark:text-white text-lg leading-tight`,
                                          },
                                          `Mie Gacoan App `,
                                        ),
                                        p(
                                          `p`,
                                          {
                                            class: `text-sm text-gray-500 dark:text-gray-400`,
                                          },
                                          `Pasang di layar utama untuk akses lebih cepat!`,
                                        ),
                                      ],
                                      -1,
                                    )),
                                    p(
                                      `button`,
                                      {
                                        onClick: z,
                                        class: `text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors`,
                                      },
                                      [
                                        O(Z, {
                                          name: `close`,
                                          class: `w-6 h-6`,
                                        }),
                                      ],
                                    ),
                                  ]),
                                  p(`div`, Ue, [
                                    O(
                                      X,
                                      {
                                        variant: `white`,
                                        class: `flex-1 !shadow-none bg-gray-100 dark:bg-gray-700 dark:text-white rounded-xl`,
                                        onClick: z,
                                      },
                                      {
                                        default: s(() => [
                                          ...(r[8] ||= [c(` Nanti Saja `, -1)]),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                    O(
                                      X,
                                      {
                                        variant: `primary`,
                                        class: `flex-1 rounded-xl !bg-gradient-to-r !from-[#EC008C] !to-[#D12B7E]`,
                                        onClick: R,
                                      },
                                      {
                                        default: s(() => [
                                          ...(r[9] ||= [
                                            c(` INSTALL SEKARANG `, -1),
                                          ]),
                                        ]),
                                        _: 1,
                                      },
                                    ),
                                  ]),
                                ]))
                              : b(``, !0),
                          ]),
                          _: 1,
                        },
                      ),
                    ]),
                    !g.value && k.value
                      ? (A(),
                        h(`div`, We, [
                          p(
                            `div`,
                            {
                              class: `bg-white dark:bg-gray-800 rounded-3xl p-8 max-w-sm w-full shadow-2xl flex flex-col items-center`,
                            },
                            [
                              (r[10] ||= m(
                                `<div class="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6" data-v-364bdd8e><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-10 h-10" data-v-364bdd8e><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" data-v-364bdd8e></path><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" data-v-364bdd8e></path></svg></div><h2 class="text-2xl font-black text-gray-900 dark:text-white mb-2" data-v-364bdd8e>Akses Lokasi Diperlukan!</h2><p class="text-sm text-gray-600 dark:text-gray-300 mb-8 leading-relaxed" data-v-364bdd8e> Aplikasi Mie Gacoan membutuhkan akses lokasi untuk mencari resto terdekat. Mohon izinkan akses lokasi pada browser Anda dan muat ulang halaman. </p>`,
                                3,
                              )),
                              p(
                                `button`,
                                {
                                  onClick: M,
                                  class: `w-full bg-gradient-to-r from-[#EC008C] to-[#D12B7E] text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all`,
                                },
                                ` Coba Lagi `,
                              ),
                            ],
                          ),
                        ]))
                      : b(``, !0),
                  ],
                  2,
                )
              )
            );
          },
        },
        [[`__scopeId`, `data-v-364bdd8e`]],
      ),
    },
  ],
  Ke = x({ history: w(), routes: Ge }),
  $ = S(N);
($.use(g()), $.use(Ke), $.mount(`#app`));
