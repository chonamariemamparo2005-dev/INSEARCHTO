export type FlowCategory = 'Home' | 'Scan' | 'History' | 'Settings';

export type MockupScreenId =
  | 'home-hero'
  | 'home-dashboard'
  | 'scan-camera'
  | 'field-history'
  | 'profile-avatars'
  | 'field-settings';

export interface ScreenshotItem {
  id: string;
  title: string;
  category: FlowCategory;
  route: string;
  captureTime: string;
  imagePath: string;
  pairedMockupId: MockupScreenId;
  summary: string;
  uiHighlights: string[];
}

export interface ComparisonPair {
  id: MockupScreenId;
  indexLabel: string;
  shortTitle: string;
  fullTitle: string;
  category: FlowCategory;
  figmaFrameName: string;
  dimensions: string;
  gridSpec: string;
  primaryScreenshotPath: string;
  alternateScreenshots?: {
    label: string;
    path: string;
    caption: string;
  }[];
  uxGoal: string;
  composeMapping: string;
  fidelityNotes: string;
  annotations: {
    label: string;
    spec: string;
  }[];
}

export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  role: string;
  contrastNote: string;
  isLight?: boolean;
}

export interface TypeSpec {
  role: string;
  figmaStyle: string;
  sizeWeight: string;
  lineHeight: string;
  usage: string;
}

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: 'home-hero',
    indexLabel: '01',
    shortTitle: 'Home Hero',
    fullTitle: 'Home Scanner Entry & Primary CTA',
    category: 'Home',
    figmaFrameName: '01_Home_Hero_NightField',
    dimensions: '390 × 844 dp',
    gridSpec: '4-col · 16dp margin · 8dp baseline',
    primaryScreenshotPath: '/assets/aistudio/Screenshot_2026-12-14_222608_d1009ac0.png',
    uxGoal:
      'Give field researchers immediate one-thumb access to live camera capture or gallery upload without navigating submenus, using a deep botanical hero container that minimizes screen glare at dusk.',
    composeMapping:
      'TopAppBar + ElevatedCard (containerColor = #123D24) + Button (High-Contrast White) + OutlinedButton',
    fidelityNotes:
      'The running Android build matches the 24dp card radius, 16dp horizontal gutters, and inverted white primary button contrast from the Figma frame, adding the persistent top-right quick Scan action.',
    annotations: [
      { label: 'Hero Container', spec: 'r=24dp · pad 24dp · #123D24' },
      { label: 'Primary CTA', spec: 'h=52dp · r=16dp · #FFFFFF / #0B110D' },
      { label: 'Secondary CTA', spec: 'h=52dp · 1dp stroke rgba(255,255,255,0.22)' },
    ],
  },
  {
    id: 'home-dashboard',
    indexLabel: '02',
    shortTitle: 'Field Metrics',
    fullTitle: 'Home Summary Grid & Recent Identifications',
    category: 'Home',
    figmaFrameName: '02_Home_Metrics_RecentLog',
    dimensions: '390 × 844 dp',
    gridSpec: '2×2 KPI Grid · 12dp gutter · Bottom Nav 68dp',
    primaryScreenshotPath: '/assets/aistudio/Screenshot_2026-12-14_222649_2b8803e2.png',
    uxGoal:
      'Surface specimen totals, hazard warnings, deceased/molt counts, and bookmarked entries at a glance, paired directly with the latest identified specimen card.',
    composeMapping:
      'LazyVerticalGrid (2 columns) + Surface Metric Cards + ListItem Specimen Row + NavigationBar (4 tabs)',
    fidelityNotes:
      'Tabular numerals align vertically across all four KPI cards. Hazard Alerts pair coral #F87171 with an explicit shield icon and label so danger states never rely on hue alone.',
    annotations: [
      { label: 'KPI Surface', spec: 'r=20dp · #111A14 · 1dp #1F2D24' },
      { label: 'Recent Specimen', spec: 'Morpho peleides · Harmless · Alive · 7h ago' },
      { label: 'Bottom Navigation', spec: '4 destinations · active emerald capsule' },
    ],
  },
  {
    id: 'scan-camera',
    indexLabel: '03',
    shortTitle: 'Camera Scanner',
    fullTitle: 'CameraX Capture & Permission Fallback Flow',
    category: 'Scan',
    figmaFrameName: '03_Scan_CameraX_Fallback',
    dimensions: '390 × 844 dp',
    gridSpec: 'Segmented Toggle · Centered Action Stack',
    primaryScreenshotPath: '/assets/aistudio/Screenshot_2026-12-14_222707_b740531d.png',
    uxGoal:
      'Prevent dead-ends when camera permission is denied or unavailable by keeping Back Camera, Front Camera, and Gallery Upload immediately reachable inside the capture viewport.',
    composeMapping:
      'SegmentedButtonRow (Back/Front) + CameraX PreviewView Fallback Card + 3 Full-Width Action Buttons',
    fidelityNotes:
      'All three capture actions maintain 52dp+ touch targets and 12dp vertical spacing for reliable single-handed use outdoors while wearing field gloves.',
    annotations: [
      { label: 'Lens Switcher', spec: 'Back Cam / Front Cam · r=14dp container' },
      { label: 'Fallback State', spec: 'Clear recovery copy + zero dead taps' },
      { label: 'Gallery Action', spec: 'Inverted white surface for primary contrast' },
    ],
  },
  {
    id: 'field-history',
    indexLabel: '04',
    shortTitle: 'Field History',
    fullTitle: 'Offline Room SQLite Log, Search & Filters',
    category: 'History',
    figmaFrameName: '04_History_Search_EmptyState',
    dimensions: '390 × 844 dp',
    gridSpec: 'Search Bar 48dp · Horizontal Filter Row',
    primaryScreenshotPath: '/assets/aistudio/Screenshot_2026-12-14_222729_d7adf387.png',
    uxGoal:
      'Allow researchers to query locally stored specimens by common name, local dialect name, or safety status—even without cellular reception—with an actionable empty state.',
    composeMapping:
      'OutlinedTextField (Search) + LazyRow FilterChip (All, Dangerous, Alive, Dead / Molt) + EmptyState Card',
    fidelityNotes:
      'The empty state directs users straight back to the Scanner via a single high-contrast green CTA, eliminating stranded screens on first launch or filtered zero-match queries.',
    annotations: [
      { label: 'Local Storage Subhead', spec: 'Stored locally on your device · 0 specimens' },
      { label: 'Filter Chips', spec: 'All · Dangerous · Alive · Dead / Molt' },
      { label: 'Empty State CTA', spec: 'Open Scanner · r=16dp · #185A37' },
    ],
  },
  {
    id: 'profile-avatars',
    indexLabel: '05',
    shortTitle: 'Profile & Avatars',
    fullTitle: 'Researcher Identity & Field Avatar Picker',
    category: 'Settings',
    figmaFrameName: '05_Settings_Profile_Avatars',
    dimensions: '390 × 844 dp',
    gridSpec: '96dp Avatar · 2-col Avatar Chip Grid',
    primaryScreenshotPath: '/assets/aistudio/Screenshot_2026-12-14_222743_e47db19d.png',
    uxGoal:
      'Provide fast identity verification and playful entomology-themed avatars (Emblem, Beetle, Mantis, Cicada) alongside custom upload and Google Photo sync.',
    composeMapping:
      'CircleAvatar (96dp) + Verified Inline Row + Action Stack + FlowRow Avatar Selectors',
    fidelityNotes:
      'Selected avatar state uses both a crisp emerald outline and elevated green fill so selection remains unambiguous in low-light outdoor conditions.',
    annotations: [
      { label: 'Avatar Ring', spec: '96dp emblem + 34dp camera badge overlay' },
      { label: 'Verified Status', spec: 'Inline icon + #4ADE80 text next to name' },
      { label: 'Quick Avatars', spec: 'Emblem · Beetle · Mantis · Cicada' },
    ],
  },
  {
    id: 'field-settings',
    indexLabel: '06',
    shortTitle: 'Field Modes',
    fullTitle: 'Night Field Controls, Android Install & Storage',
    category: 'Settings',
    figmaFrameName: '06_Settings_Modes_Storage',
    dimensions: '390 × 844 dp',
    gridSpec: 'Form Inputs · Switch Rows · Destructive Zone',
    primaryScreenshotPath: '/assets/aistudio/Screenshot_2026-12-14_222756_60e2df14.png',
    alternateScreenshots: [
      {
        label: 'Profile & Modes',
        path: '/assets/aistudio/Screenshot_2026-12-14_222756_60e2df14.png',
        caption: 'Display Name, Field Bio / Location, Offline Demo Mode, and Night Field Dark Mode switches.',
      },
      {
        label: 'Android Install',
        path: '/assets/aistudio/Screenshot_2026-12-14_222809_0cfe8a76.png',
        caption: 'Physical Android phone install guide and Kotlin + Jetpack Compose project export.',
      },
      {
        label: 'Log Storage',
        path: '/assets/aistudio/Screenshot_2026-12-14_222820_1ff622dd.png',
        caption: 'Field Log Storage management with Restore Sample Specimens and destructive Clear All History.',
      },
    ],
    uxGoal:
      'Group profile editing, dusk-friendly display toggles, native APK/Compose export, and destructive storage controls into clear visual tiers to prevent accidental data loss.',
    composeMapping:
      'OutlinedTextField + Row(Save / Log Out) + Material3 Switch Rows + Destructive OutlinedButton',
    fidelityNotes:
      'Destructive actions (Log Out, Clear All History) are isolated with muted crimson borders and explicit icons, separated from safe primary green actions.',
    annotations: [
      { label: 'Dual Action Row', spec: 'Save Profile (#185A37) · Log Out (#F87171)' },
      { label: 'Field Switches', spec: 'Offline Demo Mode · Night Field Dark Mode' },
      { label: 'Storage Guardrail', spec: 'Clear All History isolated at bottom tier' },
    ],
  },
];

export const ALL_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'cap-01',
    title: 'Home — Scanner Hero',
    category: 'Home',
    route: '/home (top fold)',
    captureTime: '22:26:08',
    imagePath: '/assets/aistudio/Screenshot_2026-12-14_222608_d1009ac0.png',
    pairedMockupId: 'home-hero',
    summary:
      'Primary landing screen displaying the INSEARCHTO header, signed-in researcher greeting, and Gemini Vision Dead or Alive Scanner CTA card.',
    uiHighlights: ['High-contrast white Scan Camera CTA', 'Glare-reduced botanical green container', 'Persistent top-bar Scan button'],
  },
  {
    id: 'cap-02',
    title: 'Home — Metrics & Recent Log',
    category: 'Home',
    route: '/home (scrolled)',
    captureTime: '22:26:49',
    imagePath: '/assets/aistudio/Screenshot_2026-12-14_222649_2b8803e2.png',
    pairedMockupId: 'home-dashboard',
    summary:
      '2×2 telemetry grid (Total Logged, Hazard Alerts, Dead / Molt, Bookmarked) above Recent Identifications featuring Peleides Blue Morpho.',
    uiHighlights: ['Tabular numeric hierarchy', 'Explicit safety text + icon pairing', '4-tab Material 3 bottom navigation'],
  },
  {
    id: 'cap-03',
    title: 'Scan — CameraX & Upload',
    category: 'Scan',
    route: '/scan',
    captureTime: '22:27:07',
    imagePath: '/assets/aistudio/Screenshot_2026-12-14_222707_b740531d.png',
    pairedMockupId: 'scan-camera',
    summary:
      'Dedicated specimen capture screen with Back/Front lens switcher and graceful fallback buttons when camera permission is blocked.',
    uiHighlights: ['Segmented Back/Front Cam selector', 'Full-width 52dp touch targets', 'Zero dead-end permission recovery'],
  },
  {
    id: 'cap-04',
    title: 'History — Field Log & Filters',
    category: 'History',
    route: '/history',
    captureTime: '22:27:29',
    imagePath: '/assets/aistudio/Screenshot_2026-12-14_222729_d7adf387.png',
    pairedMockupId: 'field-history',
    summary:
      'On-device Room SQLite specimen log featuring instant search, status filter chips (All, Dangerous, Alive, Dead / Molt), and guided empty state.',
    uiHighlights: ['Local-first specimen counter', 'Scrollable category filter row', 'Direct Open Scanner recovery CTA'],
  },
  {
    id: 'cap-05',
    title: 'Settings — Profile & Field Avatars',
    category: 'Settings',
    route: '/settings (profile)',
    captureTime: '22:27:43',
    imagePath: '/assets/aistudio/Screenshot_2026-12-14_222743_e47db19d.png',
    pairedMockupId: 'profile-avatars',
    summary:
      'Researcher account header with verified indicator, profile photo upload options, and curated entomology avatar picker.',
    uiHighlights: ['Custom INSEARCHTO emblem mark', 'Upload or Google Photo sync', '4 quick field avatars (Emblem, Beetle, Mantis, Cicada)'],
  },
  {
    id: 'cap-06',
    title: 'Settings — Bio & Night Field Modes',
    category: 'Settings',
    route: '/settings (modes)',
    captureTime: '22:27:56',
    imagePath: '/assets/aistudio/Screenshot_2026-12-14_222756_60e2df14.png',
    pairedMockupId: 'field-settings',
    summary:
      'Editable Display Name and Field Bio/Location inputs paired with Offline Demo Mode and Night Field Dark Mode Material switches.',
    uiHighlights: ['Clear Save vs. Log Out visual hierarchy', 'Offline weak-signal fallback toggle', 'Dusk low-glare dark mode switch'],
  },
  {
    id: 'cap-07',
    title: 'Settings — Android Install & Kotlin Export',
    category: 'Settings',
    route: '/settings (android export)',
    captureTime: '22:28:09',
    imagePath: '/assets/aistudio/Screenshot_2026-12-14_222809_0cfe8a76.png',
    pairedMockupId: 'field-settings',
    summary:
      'On-device Android installation instructions alongside direct export of the native Kotlin, Jetpack Compose, Material 3, Room SQLite, and CameraX project.',
    uiHighlights: ['Physical device install walkthrough', 'Full Android Studio .zip download CTA', 'Architecture summary copy'],
  },
  {
    id: 'cap-08',
    title: 'Settings — Field Log Storage',
    category: 'Settings',
    route: '/settings (storage)',
    captureTime: '22:28:20',
    imagePath: '/assets/aistudio/Screenshot_2026-12-14_222820_1ff622dd.png',
    pairedMockupId: 'field-settings',
    summary:
      'Local database maintenance panel with record counter, welcome screen replay, sample specimen restoration, and guarded history wipe.',
    uiHighlights: ['Live saved record count', 'Restore Sample Specimens utility', 'Isolated crimson destructive action'],
  },
];

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Field Obsidian',
    token: 'surface.canvas',
    hex: '#0B110D',
    role: 'Primary Night Field dark backdrop engineered to reduce pupil strain during dusk scouting.',
    contrastNote: '17.4:1 with Foreground',
  },
  {
    name: 'Canopy Surface',
    token: 'surface.container',
    hex: '#121B15',
    role: 'Elevated card containers, search input fills, and bottom navigation bar foundation.',
    contrastNote: '14.8:1 with Foreground',
  },
  {
    name: 'Botanical Primary',
    token: 'accent.primary',
    hex: '#185A37',
    role: 'Primary interactive buttons, active filter tabs, and the Home scanner hero anchor.',
    contrastNote: '7.9:1 with Pure White',
  },
  {
    name: 'Chlorophyll Mint',
    token: 'accent.signal',
    hex: '#4ADE80',
    role: 'Active navigation icons, verified status markers, and harmless specimen safety states.',
    contrastNote: '10.6:1 on Obsidian',
  },
  {
    name: 'Venom Coral',
    token: 'semantic.hazard',
    hex: '#F87171',
    role: 'Hazard Alert counters, Log Out, and Clear All History destructive guardrails.',
    contrastNote: '6.8:1 on Canopy',
  },
  {
    name: 'Field Paper White',
    token: 'foreground.primary',
    hex: '#F3F6F4',
    role: 'Primary typography and inverted high-emphasis camera/upload action surfaces.',
    contrastNote: 'WCAG AAA Body Text',
    isLight: true,
  },
];

export const TYPE_SPECS: TypeSpec[] = [
  {
    role: 'Hero Display',
    figmaStyle: 'Display / Bold 28',
    sizeWeight: '28 sp · Bold 700',
    lineHeight: '1.15 · -0.02em',
    usage: 'Home scanner hero headline ("Scan or upload any insect, dead or alive.")',
  },
  {
    role: 'Section Title',
    figmaStyle: 'Headline / SemiBold 22',
    sizeWeight: '22 sp · SemiBold 600',
    lineHeight: '1.25 · -0.01em',
    usage: 'Screen headers ("Field Log & History", "Recent Identifications")',
  },
  {
    role: 'KPI Metric Value',
    figmaStyle: 'Metric / Tabular 28',
    sizeWeight: '28 sp · Bold 700 (tnum)',
    lineHeight: '1.10 · Tabular',
    usage: 'Dashboard totals (Total Logged, Hazard Alerts, Dead / Molt, Bookmarked)',
  },
  {
    role: 'Body & Guidance',
    figmaStyle: 'Body / Regular 15',
    sizeWeight: '15 sp · Regular 400',
    lineHeight: '1.55 · +0.01em',
    usage: 'Scanner guidance copy, settings explanations, and specimen descriptions',
  },
  {
    role: 'Controls & Nav',
    figmaStyle: 'Label / SemiBold 13',
    sizeWeight: '13 sp · SemiBold 600',
    lineHeight: '1.20 · Single-line',
    usage: 'Bottom bar labels, segmented camera toggles, and filter chips',
  },
];
