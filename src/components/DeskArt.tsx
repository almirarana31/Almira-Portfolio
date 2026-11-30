export type DeskObject = 'laptop' | 'controller' | 'notebook' | 'folder' | 'coffee'

export function Bloom({ size = 24 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M24 8c5-13 17 0 10 9 13-3 17 13 4 16-2 0-4 0-6-1 5 12-10 18-15 7-1-2-1-4 0-6C4 38 0 22 12 18c3-1 5-1 7 0-3-4 1-9 5-10Z" fill="currentColor"/>
    <circle cx="24" cy="25" r="4.5" fill="var(--bg, #fff9f0)"/>
  </svg>
}

export function DeskArt({ kind }: { kind: DeskObject }) {
  return <svg aria-hidden="true" viewBox="0 0 260 190" fill="none" className="desk-art" stroke="#302b3d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    {kind === 'laptop' && <>
      <path d="M43 117 22 145l6 12 202 4 12-13-25-28" fill="#ad90e8"/>
      <rect x="40" y="22" width="179" height="105" rx="10" fill="#b49ae8"/>
      <rect x="50" y="32" width="159" height="84" rx="4" fill="#302b3d"/>
      <path d="M42 122 22 145l220 3-24-25z" fill="#d8c6fa"/>
      <path d="m109 136-6 8 54 1-5-8z" fill="#b49ae8" strokeWidth="1.5"/>
      <path d="m66 48 5 4-5 4m11 0h18m-29 9h28m-21 10h11m7 0h32m-50 11h23m-30 12h38" stroke="#cde8b5" strokeWidth="2.5"/>
      <path d="M166 53c-3-9-13-9-15 0-11-5-17 6-9 11-7 8 1 17 9 11 3 10 15 8 16-3 11 2 14-10 4-13 2-3-1-7-5-6Z" fill="#ffc6d9" stroke="none"/>
      <circle cx="156" cy="64" r="4" fill="#ffe59a" stroke="none"/>
      <path d="M122 28h13" stroke="#6b548a" strokeWidth="2"/>
    </>}
    {kind === 'controller' && <>
      <path d="M64 69c16-4 44 1 66 1s49-5 65-1c27 7 39 51 40 68 1 23-17 29-32 12l-29-28h-87l-30 28c-15 17-33 11-31-12 1-17 12-61 38-68Z" fill="#ffc6d9"/>
      <path d="M61 92h13v14h14v12H74v14H61v-14H47v-12h14z" fill="#6a527e" strokeWidth="2"/>
      <circle cx="177" cy="104" r="7" fill="#c5b4f8"/><circle cx="196" cy="116" r="7" fill="#cde8b5"/>
      <circle cx="215" cy="104" r="7" fill="#ffe59a"/><circle cx="196" cy="91" r="7" fill="#f789ac"/>
      <path d="M113 107h8m19 0h8m-18-40c-11-39 38-38 27-55" fill="none"/>
      <path d="m37 139 5-25m180 23-5-20" stroke="#f188af" strokeWidth="4"/>
    </>}
    {kind === 'notebook' && <>
      <path d="m71 21 115 6 10 130-124 6z" fill="#f2a8bc"/>
      <path d="m76 28 112 5 2 118-114 8z" fill="#fff9f0"/>
      <path d="m80 37 99 4 2 103-101 7z" fill="#ffc6d9"/>
      <path d="M104 66h44m-44 14h45m-45 15h32m-32 15h18" stroke="#8a4d70" strokeWidth="2.5"/>
      <path d="M68 47c16-5 20 3 11 5m-11 17c16-5 20 3 11 5m-11 17c16-5 20 3 11 5m-11 17c16-5 20 3 11 5m-11 17c16-5 20 3 11 5"/>
      <path d="m159 94 8 14 16 1-12 10 4 15-15-8-14 9 2-16-12-9 16-3z" fill="#ffe59a" strokeWidth="2"/>
    </>}
    {kind === 'folder' && <>
      <path d="M42 55V35l67 1 20 21h89l-2 87-173 4z" fill="#e9ad67"/>
      <path d="M83 51l108-8 12 78-114 11z" fill="#fff5dc"/>
      <path d="M38 75 222 68l-15 84-171-3z" fill="#ffe59a"/>
      <path d="M136 102c-3-9-14-8-14 1 0 6 6 11 14 16 8-5 14-10 14-16 0-9-11-10-14-1Z" fill="#f0a1bb" strokeWidth="2"/>
      <path d="M53 85h39" stroke="#d59b55" strokeWidth="2"/>
    </>}
    {kind === 'coffee' && <>
      <ellipse cx="130" cy="136" rx="74" ry="18" fill="#d1a0e9"/>
      <path d="M168 68c46-12 54 34 17 43l-17-2 5-11c22-1 24-21 0-17z" fill="#e6ac80"/>
      <path d="M70 64h113l-10 53c-8 22-82 22-91 0z" fill="#ffd5aa"/>
      <ellipse cx="126" cy="64" rx="56" ry="16" fill="#ffd5aa"/>
      <ellipse cx="126" cy="66" rx="44" ry="9" fill="#775048" strokeWidth="1.8"/>
      <path d="M103 32c-12-12 9-17 0-29m24 36c-14-16 13-19 4-32m18 30c-8-12 10-17 6-26" stroke="#855f91" strokeWidth="2" strokeDasharray="5 5"/>
      <path d="M110 103q5-6 10 0m16 0q5-6 10 0m-26 10q8 7 15 0" strokeWidth="2"/>
    </>}
  </svg>
}
