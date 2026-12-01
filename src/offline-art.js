export const unknowns = [
    { id: "coconut", name: "Coconut-wielding Unknown", dark: "#21544d", fabric: "#3c8676", light: "#f2bd74", trim: "#e16c49" },
    { id: "kettle", name: "Kettle-helmed Unknown", dark: "#3c496d", fabric: "#647da3", light: "#d8dae1", trim: "#d88d42" },
    { id: "moth", name: "Lamp-chasing Unknown", dark: "#51415f", fabric: "#9e759c", light: "#f5d894", trim: "#c67f5c" },
    { id: "turnip", name: "Turnip-toting Unknown", dark: "#4d5340", fabric: "#77865a", light: "#e9c6be", trim: "#ad6486" },
    { id: "clock", name: "Clockwork Unknown", dark: "#5d4636", fabric: "#aa704d", light: "#f1d18d", trim: "#669185" },
];

export const petes = [
    { id: "slate", dark: "#2b3d51", feather: "#6c8e9d", light: "#c2d5d2", sheen: "#609e8c", glove: "#aa493d", head: "M80 61Q74 30 97 27L94 17l18 8 10-13 4 16 16-7-3 17q17 12 12 40l-18 26-37-3z" },
    { id: "soot", dark: "#353146", feather: "#686177", light: "#c0afc5", sheen: "#ad676d", glove: "#53857a", head: "M79 63q-3-21 13-31l4-16 11 13 20-14-1 15q24 4 28 27l-5 25-19 22-31-5z" },
    { id: "chalk", dark: "#434955", feather: "#9a9c9b", light: "#e8ddc4", sheen: "#a4739a", glove: "#5f7ab1", head: "M81 67q-4-29 17-36 1-10-5-17 15 3 20 13l13-12 2 14q27 5 28 35l-9 22-19 20-30-7z" },
    { id: "copper", dark: "#513735", feather: "#9c6c5f", light: "#e3bca3", sheen: "#348e84", glove: "#75734b", head: "M77 66q1-20 15-30l-2-16 19 8 19-12-3 14q26 3 29 35l-11 28-19 13-30-8z" },
    { id: "bramble", dark: "#313f42", feather: "#718379", light: "#d6ccb2", sheen: "#8777a5", glove: "#b95f52", head: "M79 64q-3-23 11-29l3-15 14 9 7-16 11 16 11-6 1 11q20 6 18 32l-10 26-19 13-30-7z" },
];

const unknownEquipment = {
    coconut: {
        head: '<path fill="#c59669" d="M77 84 72 59q0-31 35-35 27 2 36 26l-2 33-18 23H93z"/><path fill="#28574e" d="M72 62q0-29 28-39 33-7 44 28l-20-6-23 14z"/><path fill="#f2bd74" d="M76 57l68-12 3 13-25 7-33 6z"/><path fill="#ba714c" d="m91 86 12 7 23-6-7 15-21 2z"/>',
        prop: '<path fill="#634434" d="M40 131q-24 0-25-24-3-17 14-30 19-9 35 9 17 20 2 36z"/><path fill="#a47143" d="M22 102q-2-13 12-20 18-5 29 10l-5 11-15 13-15-2z"/><path fill="#eedcb1" d="m38 94 7-7 13 3 1 9-10 8-13-4z"/><path d="m40 97 1 1m6-4 1 1m5 4 1 1m-24 13-3 8m24-3-2 9"/>',
    },
    kettle: {
        head: '<path fill="#7b899e" d="M76 82 69 53q3-27 33-32h24q24 4 28 33l-9 34-21 17-27-2z"/><path fill="#d8dae1" d="M70 51q5-22 33-25l24 3 17 17-6 10-57 13z"/><path fill="#45506a" d="M77 65l67-10-5 21-53 6z"/><path fill="#d88d42" d="m91 32 1-12 21-6 16 5-2 9z"/><path fill="#a9afbd" d="m145 49 15-3 16-19 10 3-9 23-25 23z"/><path fill="none" d="M70 54Q41 48 45 73q2 15 28 15"/>',
        prop: '<path fill="#989eae" d="m30 131-9-30 18-16 26 4 12 27-14 18z"/><path fill="#d8dae1" d="m24 106 47-9 5 17-45 10z"/><path d="m33 101 3 6m11-10 3 6m11-10 3 6"/>',
    },
    moth: {
        head: '<path fill="#9e759c" d="M76 87Q63 66 71 47l-6-28 25 17 16-6 12 6 31-20-6 29q13 13 6 41l-22 20-36-1z"/><path fill="#51415f" d="M83 53q14-15 28-12 23-2 33 18l-8 27-25 14-22-15z"/><path fill="#cdaed0" d="m72 50 9 26 8 9-4 18-13-12-11 4 5-22zm68-5 4 27-9 19 7 10 14-16-1-24z"/><path fill="#f5d894" d="m96 84 14 7 13-8-4 13-15 2z"/>',
        prop: '<path fill="none" d="M31 93v-9q6-13 18-5l4 16"/><path fill="#8e6454" d="m26 93 29-3 8 10-2 23-30 6-9-13z"/><path fill="#f4ca75" d="m29 101 24-4-1 21-20 4z"/><path stroke="#fff1b6" d="m40 106 2 8m-28-19-9-4m12 15-9 1m49-27 4-8"/>',
    },
    turnip: {
        head: '<path fill="#b98375" d="M78 79 74 56q5-32 40-32 31 0 34 31l-5 26-16 24-29 1z"/><path fill="#ad6486" d="M69 59q-1-26 20-36l10-10 15 4 13 6 15 2 12 24-7 11-37-6z"/><path fill="#deaaae" d="m76 46 34-9 37 4-6 15-30-3-37 10z"/><path fill="#54413c" d="m88 80 18 8 18-6 12 3-11 18-25 2z"/>',
        prop: '<path fill="#758c55" d="M49 95 28 77l-3-16 15 6 13 18 13-21 14-7-7 27-17 14z"/><path fill="#f0dcc1" d="M24 106q3-16 31-16 21 0 22 18-1 17-27 24l-12 8 1-11q-19-6-15-23z"/><path fill="#ad6486" d="M27 99q10-11 26-10 15 0 22 10l-12 8-17-5-17 6z"/><path d="m35 115 7 2m15-4 9-3m-14 12 6-2"/>',
    },
    clock: {
        head: '<path fill="#ab794b" d="M74 71 77 45l13-17 29-7 26 14 9 30-12 26-18 14-25-2z"/><path fill="#e3b679" d="m81 45 37-17 23 14 5 15-67 10z"/><path fill="#3e3d3b" d="m84 65 62-12-4 24-53 7z"/><path fill="#669185" d="m94 84 37-6-7 20-24 2z"/><path d="m102 85 2 12m10-14 1 12m9-15 1 10"/><circle cx="79" cy="74" r="8" fill="#f1d18d"/><circle cx="147" cy="68" r="7" fill="#f1d18d"/>',
        prop: '<path fill="#b38355" d="m35 131-12-22 11-22 25 1 16 17-9 23z"/><circle cx="48" cy="107" r="16" fill="#669185"/><circle cx="48" cy="107" r="10" fill="#f1d18d"/><path d="M48 101v7l5 2M44 88v-7h8v7"/>',
    },
};

export function unknownPortrait(variant) {
    const { id, dark, fabric, light, trim } = variant;
    const { head, prop } = unknownEquipment[id];
    return `<svg class="offline-portrait" data-portrait="${id}" viewBox="0 0 220 230" aria-hidden="true">
        <ellipse cx="108" cy="216" rx="87" ry="9" fill="#16111b" opacity=".72"/>
        <path d="M45 167Q25 91 78 53q49-35 106 11 37 38 9 102z" fill="${fabric}" opacity=".28"/>
        <g stroke="#211b23" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <path fill="${dark}" d="M69 150 51 195l-18 10 4 11h51l18-44 16 2 9 41h49l9-10-21-15-13-46z"/>
            <path fill="${light}" d="m35 205 43-5 7 12H36zm106-2 34-7 12 10-11 7h-39z"/>
            <path fill="${fabric}" d="M88 92q-23-1-36 14l-8 24 23 17-5 22q51 21 104-3l-7-19 23-16-9-22q-22-21-43-17z"/>
            <path fill="${dark}" d="M104 107 88 136l10 42 14 3 8-47 17-27z"/>
            <path fill="none" stroke="${light}" opacity=".72" d="m65 143 19 5m-19 5 21 5m48-35 19 4m-24 28 23-6m-24 15 26-6m-77 27-7 14m76-12 9 9"/>
            ${head}
            <path fill="#fff4cb" stroke-width="2" d="m94 72 11-3-1 6-9 1zm26-4 12-3-3 7-9 1z"/>
            <path fill="${trim}" d="M84 98q26 8 51-4l9 11-20 14-28-1-10 20-10-14z"/>
            <path fill="${trim}" d="M154 127q-10-7-21 1-12 12 3 26l16 5q11 15 25 4l17-22q9-21-12-29-14-5-28 15z"/>
            <path fill="none" stroke="${light}" opacity=".8" d="M167 123q12-8 20 1m-23 8 15 4m-31 18 11-12m-8 15 11-12"/>
            <path fill="${dark}" d="M45 114q-14 4-10 18l15 14 22-5 1-16-9-12z"/>
            ${prop}
        </g>
    </svg>`;
}

const peteKit = {
    canal: '<path fill="#9dc6c0" d="M83 99q-16 10-21 23l-9 44 18 2 12-37 13-20 6-14z"/><path stroke="#518686" d="m60 151 14 4m-16 2 14 4"/>',
    roof: '<path fill="#a2ad62" d="M80 53q34-22 66-13l29 14 6 8-40-9-61 10z"/><path fill="#567e57" d="M78 56q29-20 64-15l4 10-66 14z"/>',
    sunday: '<path fill="#826752" d="M74 54q8-34 36-32 26-2 43 20l20 8-23 7-18-7-53 12z"/><path fill="none" stroke="#d4b58f" d="m85 48 16-14m-7 13 18-16m-5 15 15-11"/><path fill="#876151" d="m84 107 20 16 20-6 13-19 16 4-11 59-16 8-43-9z"/><path fill="#efe3c7" d="m101 118 14 8 16-11-8 24-17 10z"/>',
};

const peteDetails = {
    slate: '<path fill="#9f4c42" d="m71 114 13-8 21 20-9 9-17-9z"/><path stroke="#f4c2a0" stroke-width="2" d="m84 113 9 8"/>',
    soot: '<path fill="#dabc7d" d="m100 40 9-3-5 14-8 3z"/><path fill="#ac8b68" d="m70 153 27 8-2 10-32-9z"/>',
    chalk: '<path fill="#f2dfbc" d="m78 112 13-8 14 17-12 9z"/><path stroke="#5f7ab1" stroke-width="2" d="m83 111 13 15m-8-18 13 15"/><path stroke="#fcf0d0" stroke-width="2" d="m71 156 14 6m-10 1 11 4"/>',
    copper: '<path fill="none" stroke="#e9bc6c" stroke-width="3" d="M87 55q-6 10-1 14 5 5 9-5"/><path fill="#d09e64" d="m101 163 15-1 6 9-10 7-11-5z"/>',
    bramble: '<path fill="#dfbbd4" d="m99 106 13 8 10-3 7 7-6 9-10-5-12 2z"/><path fill="#e3cfaa" d="m60 154 15 5-5 9-15-4z"/>',
};

const peteBodyVariants = {
    prawn: ({ dark, feather, light, sheen, glove }) => `
        <ellipse cx="111" cy="215" rx="84" ry="9" fill="#16111b" opacity=".72"/>
        <path d="M36 168Q23 100 69 61q41-35 98-3 37 32 35 110z" fill="${sheen}" opacity=".29"/>
        <g stroke="#201d28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <path fill="none" stroke="${light}" stroke-width="3" d="M97 38Q62 14 40 28M127 36Q160 10 184 22"/>
            <path fill="${dark}" d="M74 166l-10 38-20 8 4 8h34l10-32 22 2 10 30h34l4-9-18-10-8-35z"/>
            <path fill="${feather}" d="M62 88q10-44 50-48 44 2 52 46l-12 72-38 14-42-12z"/>
            <path fill="${light}" d="M76 76l74-4-5 20-64 4zm4 32l66-3-5 19-57 3zm6 30l54-2-4 17-46 2z"/>
            <path fill="${dark}" d="M98 48q14-12 28 0l-6 18h-16z"/>
            <circle cx="98" cy="54" r="4" fill="#1d1822"/><circle cx="128" cy="54" r="4" fill="#1d1822"/>
            <path fill="${glove}" d="M38 118q-18-12-8-30 14-16 34 2l16 24-18 22z"/>
            <path fill="${glove}" d="M150 112q14-26 36-14 14 14-2 34l-24 14-20-16z"/>
        </g>`,
    postbox: ({ dark, feather, light, sheen, glove }) => `
        <ellipse cx="111" cy="215" rx="84" ry="9" fill="#16111b" opacity=".72"/>
        <path d="M40 172Q32 82 110 46q78 36 72 126z" fill="${sheen}" opacity=".26"/>
        <g stroke="#201d28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <path fill="${dark}" d="M78 176v32H54l4 8h40v-38h24v38h40l4-8h-24v-32z"/>
            <path fill="#b93e32" d="M64 62q0-34 46-36 46 2 46 36v116H64z"/>
            <path fill="#8e2c24" d="M56 58q54-12 108 0l4 13H52z"/>
            <path fill="${dark}" d="M78 86h64v14H78z"/>
            <path fill="#f4d898" stroke-width="2" d="M88 90h14l-2 6H88zm30 0h14v6h-12z"/>
            <path fill="${light}" d="M84 114h52v34H84z"/>
            <path fill="none" stroke="${dark}" stroke-width="2" d="M92 124h36m-36 10h24"/>
            <path fill="${glove}" d="M40 120q-12 14 2 28l22 2 6-26zm138 0l-28 4 6 26 22-2q14-14 0-28z"/>
        </g>`,
    boiler: ({ dark, feather, light, sheen, glove }) => `
        <ellipse cx="111" cy="215" rx="84" ry="9" fill="#16111b" opacity=".72"/>
        <path d="M36 168Q23 92 74 52q46-30 94 2 34 36 30 114z" fill="${sheen}" opacity=".28"/>
        <g stroke="#201d28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <path fill="${dark}" d="M70 166l-14 42H38l4 8h42l12-34h28l12 34h42l4-8h-18l-14-42z"/>
            <path fill="${feather}" d="M58 98q12-16 52-16t52 16l10 68-62 12-62-12z"/>
            <path fill="#c48a47" d="M74 44q8-24 36-24t36 24l4 42H70z"/>
            <circle cx="94" cy="60" r="10" fill="${light}"/><circle cx="128" cy="60" r="10" fill="${light}"/>
            <path fill="${dark}" d="M90 58h8v5h-8zm34 0h8v5h-8z"/>
            <path fill="none" stroke="${light}" stroke-width="3" d="M78 108v52m64-52v52m-64 16h64"/>
            <path fill="${glove}" d="M36 128q-12-10-4-24l24-6 18 22-14 22zm148 0l-24 14-14-22 18-22 24 6q8 14-4 24z"/>
        </g>`,
    turnstile: ({ dark, feather, light, sheen, glove }) => `
        <ellipse cx="111" cy="215" rx="84" ry="9" fill="#16111b" opacity=".72"/>
        <path d="M36 168Q25 94 72 56q44-32 96 4 32 32 28 108z" fill="${sheen}" opacity=".27"/>
        <g stroke="#201d28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <path fill="${dark}" d="M74 164l-12 44H40l6 8h38l12-36h28l12 36h38l6-8h-22l-12-44z"/>
            <path fill="${feather}" d="M66 90l44-8 44 8 10 74-54 10-54-10z"/>
            <path fill="${light}" d="M84 48q26-18 52 0l-4 36H88z"/>
            <path fill="${dark}" d="M78 44q32-18 66-2l18 6-24 8H82z"/>
            <path fill="#d8a94c" d="M60 122h100v14H60z"/>
            <circle cx="110" cy="129" r="12" fill="#e8c468"/>
            <path fill="${glove}" d="M36 116q-10 14 4 28l24 2 6-24zm148 0l-34 6 6 24 24-2q14-14 4-28z"/>
        </g>`,
    kettledrum: ({ dark, feather, light, sheen, glove }) => `
        <ellipse cx="111" cy="215" rx="84" ry="9" fill="#16111b" opacity=".72"/>
        <path d="M36 168Q22 96 72 54q44-32 96 2 34 34 30 112z" fill="${sheen}" opacity=".28"/>
        <g stroke="#201d28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <path fill="${dark}" d="M74 170l-12 38H40l4 8h40l12-34h28l12 34h40l4-8h-22l-12-38z"/>
            <path fill="#c87b4b" d="M48 112q62 18 124 0l-10 56q-52 16-104 0z"/>
            <ellipse cx="110" cy="112" rx="62" ry="14" fill="${light}"/>
            <path fill="${feather}" d="M82 52q28-18 56 0l-4 42H86z"/>
            <path fill="#8b96a6" d="M74 52q36-28 72 0l8 8H66z"/>
            <path fill="${glove}" d="M36 96l18 28-14 14-20-26zm148 0l16 16-20 26-14-14z"/>
            <circle cx="32" cy="90" r="10" fill="#f3e0b8"/><circle cx="188" cy="90" r="10" fill="#f3e0b8"/>
        </g>`,
};

export function petePortrait(variant, silhouetteOrKit = "pigeon") {
    const { id, dark, feather, light, sheen, glove, head } = variant;
    const isLegacyKit = ["canal", "roof", "sunday"].includes(silhouetteOrKit);
    const silhouette = isLegacyKit ? "pigeon" : (peteBodyVariants[silhouetteOrKit] ? silhouetteOrKit : "pigeon");
    const kitAttr = isLegacyKit ? `data-kit="${silhouetteOrKit}"` : `data-silhouette="${silhouette}"`;
    if (silhouette !== "pigeon") {
        return `<svg class="offline-portrait" data-portrait="${id}" ${kitAttr} viewBox="0 0 220 230" aria-hidden="true">${peteBodyVariants[silhouette](variant)}</svg>`;
    }
    return `<svg class="offline-portrait" data-portrait="${id}" ${kitAttr} viewBox="0 0 220 230" aria-hidden="true">
        <ellipse cx="111" cy="215" rx="84" ry="9" fill="#16111b" opacity=".72"/>
        <path d="M36 168Q23 100 69 61q41-35 98-3 37 32 35 110z" fill="${sheen}" opacity=".29"/>
        <g stroke="#201d28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
            <path fill="${dark}" d="m51 143-25 24 13 9 20-3-5 13 18-3 13-19z"/>
            <path fill="#d0965b" d="m88 165-8 32-21 8 2 9 30-2 10-10 7-28 12 24-13 9 6 8h35l6-9-15-11-7-28z"/>
            <path fill="${dark}" d="M52 139q0-27 23-47l68-7q30 21 27 61l-12 27-22 12-60-5z"/>
            <path fill="${feather}" d="M72 113q-11 15-3 35 18 24 66 21l21-14q11-24-11-50z"/>
            <path fill="${sheen}" d="m82 58 13-16 46 5 13 22-8 21 10 20-17 16-28-1-25-12-9-22z"/>
            <path fill="${feather}" d="${head}"/>
            <path fill="${light}" d="M96 45q20-13 43 3l11 14-10 26-24 7-13-10 8-10-15-4-7-12z"/>
            <path fill="#dab378" d="m147 64 30 14-20 9-17-5 1-14z"/>
            <path fill="#f3ddbc" stroke-width="2" d="m141 64 9 1 6 8-14 3z"/>
            <path fill="#e5a65b" stroke-width="2" d="m122 52 19 5-6 10-10-1-6-6z"/>
            <path fill="#211d28" stroke="none" d="m127 56 8 2-1 6-7-1z"/>
            <path fill="none" stroke="${light}" stroke-width="2" opacity=".85" d="m89 101 14 8m-18-1 12 9m4-16 12 8m17-12-8 10m-3 3-10 10m25-6 10-6m-47 38 14 8m-25-7 11 7"/>
            <path fill="${feather}" d="M76 112q-20-4-35 13l-11 17 12 16 32 3 28-23z"/>
            <path fill="none" stroke="${light}" stroke-width="3" opacity=".7" d="m48 128 32 8m-39-1 33 8m-30 1 20 5"/>
            ${peteDetails[id]}
            <g class="portrait-tell">${isLegacyKit ? (peteKit[silhouetteOrKit] ?? "") : ""}</g>
            <path fill="${glove}" d="M157 132q-8-9-18-3-13 8-4 22l19 11 17 1 18-14q13-13 4-26-16-15-36 9z"/>
            <path fill="none" stroke="${light}" stroke-width="2" opacity=".82" d="M169 129q10-6 17 0m-19 8 14 3m-30 14 12-14m-7 16 10-12m-95 63 10-3m40 3 10-3"/>
        </g>
    </svg>`;
}

export const venues = [
    { name: "The Boiler Room", id: "boiler", accent: "#f1b481", wall: "#442b37", floor: "#382a39", marks: '<path d="M8 78h149V20h136v58h149m-383 14h124V43h84v49h124"/><circle cx="225" cy="61" r="35"/><circle cx="225" cy="61" r="24"/>' },
    { name: "The Railway Arch", id: "arch", accent: "#ced58e", wall: "#293c39", floor: "#292d38", marks: '<path d="M105 125V78a120 95 0 0 1 240 0v47M124 125V80a101 76 0 0 1 202 0v45M189 16l9 20m62-20-9 20M144 47l18 12m144-12-18 12"/>' },
    { name: "The Canal Lock", id: "lock", accent: "#87c6be", wall: "#23404a", floor: "#263340", marks: '<path d="M92 106V30h266v76M147 30v76m78-76v76m78-76v76M92 67h266m-241 52 36-4 36 4 36-4 36 4 36-4 36 4"/>' },
    { name: "The Print Cellar", id: "print", accent: "#df9fa5", wall: "#482c45", floor: "#35293e", marks: '<path d="M99 21h86v88H99zm172 0h80v88h-80zM109 33h66m-66 12h66m-66 12h66m-66 12h66m-66 12h39m133-48h60m-60 12h60m-60 12h60m-60 12h60m-60 12h34"/>' },
    { name: "The Loading Bay", id: "bay", accent: "#a4bacc", wall: "#30364b", floor: "#353042", marks: '<path d="M135 126V19h180v107M145 30h160M145 44h160M145 58h160M145 72h160M145 86h160m-160 14h160M83 71h30v45H83zm254 0h30v45h-30z"/>' },
];

const UI_ICONS = {
    power: '<path fill="currentColor" fill-opacity=".18" d="M3 6.5A2.5 2.5 0 0 1 5.5 4H10a3 3 0 0 1 3 3v2.2a3.3 3.3 0 0 1-3.3 3.3H6.2A3.2 3.2 0 0 1 3 9.3z"/><path d="M5.5 4H10a3 3 0 0 1 3 3v2.2a3.3 3.3 0 0 1-3.3 3.3H6.2A3.2 3.2 0 0 1 3 9.3V6.5A2.5 2.5 0 0 1 5.5 4Zm0 3.2h4.2M6 12.5v1.5h4v-1.5"/>',
    speed: '<path fill="currentColor" fill-opacity=".18" d="M9.5 1.8 4 8.8h4.2l-1 5.4L12.5 7.2H8.3z"/><path d="M9.5 1.8 4 8.8h4.2l-1 5.4L12.5 7.2H8.3z"/>',
    guard: '<path fill="currentColor" fill-opacity=".18" d="M8 1.8 13.5 4v4c0 3.2-2.2 5.4-5.5 6.4C4.7 13.4 2.5 11.2 2.5 8V4z"/><path d="M8 1.8 13.5 4v4c0 3.2-2.2 5.4-5.5 6.4C4.7 13.4 2.5 11.2 2.5 8V4zM8 4.8v6.4"/>',
    health: '<path fill="currentColor" fill-opacity=".18" d="M8 13.4S2.5 9.8 2.5 6.2A3 3 0 0 1 8 4.4a3 3 0 0 1 5.5 1.8C13.5 9.8 8 13.4 8 13.4Z"/><path d="M8 13.4S2.5 9.8 2.5 6.2A3 3 0 0 1 8 4.4a3 3 0 0 1 5.5 1.8C13.5 9.8 8 13.4 8 13.4ZM8 6.4v3.4M6.3 8.1h3.4"/>',
    trick: '<path fill="currentColor" fill-opacity=".18" d="M8 1.8 9.8 6.2 14.2 8 9.8 9.8 8 14.2 6.2 9.8 1.8 8l4.4-1.8z"/><path d="M8 1.8 9.8 6.2 14.2 8 9.8 9.8 8 14.2 6.2 9.8 1.8 8l4.4-1.8z"/>',
    strength: '<path d="M4.2 11.2 8 7.4l3.8 3.8M4.2 6.8 8 3l3.8 3.8"/>',
    weakness: '<circle cx="8" cy="8" r="5.5"/><path d="m6 3.5 2.4 3L6.8 9l2.2 3.5"/>',
    quirk: '<path d="M8 2.2v11.6M3 5.1l10 5.8M13 5.1 3 10.9"/>',
    look: '<path d="M2 8s2.4-3.8 6-3.8S14 8 14 8s-2.4 3.8-6 3.8S2 8 2 8Z"/><circle cx="8" cy="8" r="1.7" fill="currentColor"/>',
    edge: '<path fill="currentColor" fill-opacity=".18" d="M4.2 10.2a3.8 3.8 0 0 1 7.6 0l1 2H3.2z"/><path d="M8 2v1.2M4.2 10.2a3.8 3.8 0 0 1 7.6 0l1 2H3.2zM6.5 12.6a1.5 1.5 0 0 0 3 0"/>',
};

const ICON_ALIAS = {
    strike: "power",
    feint: "speed",
    brace: "guard",
    hp: "health",
};

export function uiIcon(kind = "power") {
    const key = ICON_ALIAS[kind] || kind;
    const paths = UI_ICONS[key] || UI_ICONS.power;
    return `<svg class="ui-icon ui-icon-${key}" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" shape-rendering="geometricPrecision" aria-hidden="true">${paths}</svg>`;
}

export function venueScenery(venue) {
    return `<svg viewBox="0 0 450 200" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="2" opacity=".23">${venue.marks}</g>
        <path d="M0 130h450v70H0z" fill="#171520" opacity=".36"/>
        <path d="M65 133h320l57 56H8z" fill="var(--venue-floor)" stroke="currentColor" stroke-width="2" stroke-opacity=".45"/>
        <path d="M8 189h434v7H8z" fill="#16131d"/>
        <path d="M41 176h368M76 150h298m-260 27 20-27m202 27-20-27" fill="none" stroke="currentColor" stroke-opacity=".24"/>
        <path d="M41 173V111m368 62v-62M70 142V97m310 45V97" fill="none" stroke="#18151f" stroke-width="6"/>
        <path d="M41 133l29-17h310l29 17M41 151l29-16m310 0 29 16" fill="none" stroke="currentColor" stroke-opacity=".37" stroke-width="2"/>
        <path d="M36 111h10m358 0h10M66 97h8m302 0h8" stroke="currentColor" stroke-width="4"/>
    </svg>`;
}
