import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  EXPERIENCES,
  ExperienceItem,
  INITIAL_SKILLS,
  PROFILE,
  ProfileFact,
  PROJECTS,
  ProjectItem,
  SkillItem,
} from '../data/portfolio';

export type EditorTab = 'profile' | 'skills' | 'experience' | 'projects';

export interface EditableProfile {
  initials: string;
  name: string;
  kicker: string;
  headline: string;
  heroDescription: string;
  location: string;
  roleLine: string;
  focusLine: string;
  defaultPortrait: string;
  portraitAlt: string;
  coverImage: string;
  aboutParagraphs: [string, string, string];
  facts: ProfileFact[];
  anchorHighlights: ProfileFact[];
}

export interface PortfolioSnapshot {
  version: number;
  profile: EditableProfile;
  skills: SkillItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
}

const STUDIO_STORAGE_KEY = 'ar_portfolio_studio_v1';
const EDITOR_UNLOCK_SESSION_KEY = 'ar_portfolio_editor_unlocked_v1';
const EDITOR_PIN_SALT = 'ar_pin_salt_v1';
const EDITOR_PIN_HASH = 'bc52164e13e190550fc64231366fac8b464ef66869e3a0324785076e75ca6b77';
const DEFAULT_COVER_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-29_at_20.52.50_90edcc08.jpeg';

async function hashPin(pin: string): Promise<string> {
  const payload = `${EDITOR_PIN_SALT}:${pin}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(payload);
    const buffer = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  return '';
}

function loadInitialUnlockState(): boolean {
  try {
    return sessionStorage.getItem(EDITOR_UNLOCK_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

const DEFAULT_PROFILE: EditableProfile = {
  initials: PROFILE.initials,
  name: PROFILE.name,
  kicker: PROFILE.kicker,
  headline: PROFILE.headline,
  heroDescription: PROFILE.heroDescription,
  location: PROFILE.location,
  roleLine: PROFILE.roleLine,
  focusLine: PROFILE.focusLine,
  defaultPortrait: PROFILE.defaultPortrait,
  portraitAlt: PROFILE.portraitAlt,
  coverImage: DEFAULT_COVER_IMAGE,
  aboutParagraphs: [
    PROFILE.aboutParagraphs[0] ?? '',
    PROFILE.aboutParagraphs[1] ?? '',
    PROFILE.aboutParagraphs[2] ?? '',
  ],
  facts: PROFILE.facts.map((f) => ({ ...f })),
  anchorHighlights: PROFILE.anchorHighlights.map((h) => ({ ...h })),
};

const DEFAULT_SNAPSHOT: PortfolioSnapshot = {
  version: 1,
  profile: DEFAULT_PROFILE,
  skills: INITIAL_SKILLS.map((s) => ({ ...s })),
  experiences: EXPERIENCES.map((e) => ({ ...e })),
  projects: PROJECTS.map((p) => ({
    ...p,
    highlights: [...p.highlights],
    technologies: [...p.technologies],
  })),
};

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function formatProjectNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

function sanitizeSnapshot(raw: unknown): PortfolioSnapshot | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<PortfolioSnapshot>;

  const migrateProdi = (text: string) =>
    text
      .replace(/S1 Bisnis Digital/g, 'S1 Sistem Informasi')
      .replace(/mahasiswa Bisnis Digital/g, 'mahasiswa Sistem Informasi')
      .replace(/Digital Business Student/g, 'Information Systems Student')
      .replace(
        /Digital Business, Technology, UI\/UX, Web Development/g,
        'Information Systems, Technology, UI/UX, Web Development'
      );

  const profileRaw = candidate.profile as Partial<EditableProfile> | undefined;
  const mergedProfile: EditableProfile = {
    ...DEFAULT_PROFILE,
    ...(profileRaw && typeof profileRaw === 'object' ? profileRaw : {}),
    roleLine:
      typeof profileRaw?.roleLine === 'string'
        ? migrateProdi(profileRaw.roleLine)
        : DEFAULT_PROFILE.roleLine,
    heroDescription:
      typeof profileRaw?.heroDescription === 'string'
        ? migrateProdi(profileRaw.heroDescription)
        : DEFAULT_PROFILE.heroDescription,
    aboutParagraphs:
      Array.isArray(profileRaw?.aboutParagraphs) && profileRaw.aboutParagraphs.length === 3
        ? [
            migrateProdi(String(profileRaw.aboutParagraphs[0] ?? '')),
            String(profileRaw.aboutParagraphs[1] ?? ''),
            String(profileRaw.aboutParagraphs[2] ?? ''),
          ]
        : [...DEFAULT_PROFILE.aboutParagraphs],
    facts: Array.isArray(profileRaw?.facts) && profileRaw.facts.length > 0
      ? profileRaw.facts.map((f) => ({
          label: String(f?.label ?? ''),
          value: migrateProdi(String(f?.value ?? '')),
        }))
      : DEFAULT_PROFILE.facts.map((f) => ({ ...f })),
    anchorHighlights:
      Array.isArray(profileRaw?.anchorHighlights) && profileRaw.anchorHighlights.length > 0
        ? profileRaw.anchorHighlights.map((h) => ({
            label: String(h?.label ?? ''),
            value: migrateProdi(String(h?.value ?? '')),
          }))
        : DEFAULT_PROFILE.anchorHighlights.map((h) => ({ ...h })),
  };

  const skills = Array.isArray(candidate.skills)
    ? candidate.skills.filter((s): s is SkillItem => Boolean(s && s.id && s.name && s.category))
    : DEFAULT_SNAPSHOT.skills;

  const experiences = Array.isArray(candidate.experiences)
    ? candidate.experiences.filter(
        (e): e is ExperienceItem => Boolean(e && e.id && e.role && e.organization)
      )
    : DEFAULT_SNAPSHOT.experiences;

  const projects = Array.isArray(candidate.projects)
    ? candidate.projects
        .filter((p): p is ProjectItem => Boolean(p && p.id && p.title))
        .map((p, idx) => ({
          ...p,
          number: p.number || formatProjectNumber(idx),
          highlights: Array.isArray(p.highlights) ? p.highlights : [],
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
        }))
    : DEFAULT_SNAPSHOT.projects;

  return {
    version: 1,
    profile: mergedProfile,
    skills,
    experiences,
    projects,
  };
}

function loadInitialSnapshot(): PortfolioSnapshot {
  try {
    const saved = localStorage.getItem(STUDIO_STORAGE_KEY);
    if (!saved) return DEFAULT_SNAPSHOT;
    const parsed = sanitizeSnapshot(JSON.parse(saved));
    return parsed ?? DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

export interface PortfolioContextValue {
  profile: EditableProfile;
  skills: SkillItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  hasCustomData: boolean;
  storageWarning: string | null;
  editorOpen: boolean;
  editorTab: EditorTab;
  editingItemId: string | null;
  isEditorUnlocked: boolean;
  openEditor: (tab?: EditorTab, itemId?: string | null) => void;
  closeEditor: () => void;
  setEditorTab: (tab: EditorTab) => void;
  clearEditingItem: () => void;
  verifyAndUnlock: (pin: string) => Promise<boolean>;
  lockEditor: () => void;
  updateProfile: (patch: Partial<EditableProfile>) => void;
  addSkill: (input: Omit<SkillItem, 'id'>) => void;
  updateSkill: (id: string, patch: Partial<Omit<SkillItem, 'id'>>) => void;
  deleteSkill: (id: string) => void;
  addExperience: (input: Omit<ExperienceItem, 'id'>) => void;
  updateExperience: (id: string, patch: Partial<Omit<ExperienceItem, 'id'>>) => void;
  deleteExperience: (id: string) => void;
  addProject: (input: Omit<ProjectItem, 'id' | 'number'>) => void;
  updateProject: (id: string, patch: Partial<Omit<ProjectItem, 'id'>>) => void;
  deleteProject: (id: string) => void;
  resetAllData: () => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonText: string) => { ok: boolean; error?: string };
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<PortfolioSnapshot>(() => loadInitialSnapshot());
  const [hasCustomData, setHasCustomData] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(STUDIO_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('profile');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [isEditorUnlocked, setIsEditorUnlocked] = useState<boolean>(() =>
    loadInitialUnlockState()
  );

  const persistSnapshot = useCallback((next: PortfolioSnapshot) => {
    setSnapshot(next);
    setHasCustomData(true);
    try {
      localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(next));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Ruang penyimpanan browser penuh (biasanya karena ukuran foto terlalu besar). Gunakan gambar lebih kecil atau ekspor cadangan JSON.'
      );
    }
  }, []);

  useEffect(() => {
    document.title = `${snapshot.profile.name} — Personal Portfolio`;
  }, [snapshot.profile.name]);

  const openEditor = useCallback((tab: EditorTab = 'profile', itemId: string | null = null) => {
    setEditorTab(tab);
    setEditingItemId(itemId);
    setEditorOpen(true);
  }, []);

  const closeEditor = useCallback(() => {
    setEditorOpen(false);
    setEditingItemId(null);
  }, []);

  const clearEditingItem = useCallback(() => {
    setEditingItemId(null);
  }, []);

  const verifyAndUnlock = useCallback(async (pin: string): Promise<boolean> => {
    const clean = pin.trim();
    if (!/^\d{6}$/.test(clean)) return false;
    const digest = await hashPin(clean);
    const valid = digest === EDITOR_PIN_HASH;
    if (valid) {
      setIsEditorUnlocked(true);
      try {
        sessionStorage.setItem(EDITOR_UNLOCK_SESSION_KEY, '1');
      } catch {
        // Ignore session storage errors
      }
    }
    return valid;
  }, []);

  const lockEditor = useCallback(() => {
    setIsEditorUnlocked(false);
    setEditingItemId(null);
    try {
      sessionStorage.removeItem(EDITOR_UNLOCK_SESSION_KEY);
    } catch {
      // Ignore session storage errors
    }
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<EditableProfile>) => {
      persistSnapshot({
        ...snapshot,
        profile: { ...snapshot.profile, ...patch },
      });
    },
    [persistSnapshot, snapshot]
  );

  const addSkill = useCallback(
    (input: Omit<SkillItem, 'id'>) => {
      const nextSkill: SkillItem = { ...input, id: makeId('skill') };
      persistSnapshot({
        ...snapshot,
        skills: [...snapshot.skills, nextSkill],
      });
    },
    [persistSnapshot, snapshot]
  );

  const updateSkill = useCallback(
    (id: string, patch: Partial<Omit<SkillItem, 'id'>>) => {
      persistSnapshot({
        ...snapshot,
        skills: snapshot.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      });
    },
    [persistSnapshot, snapshot]
  );

  const deleteSkill = useCallback(
    (id: string) => {
      persistSnapshot({
        ...snapshot,
        skills: snapshot.skills.filter((s) => s.id !== id),
      });
    },
    [persistSnapshot, snapshot]
  );

  const addExperience = useCallback(
    (input: Omit<ExperienceItem, 'id'>) => {
      const nextExp: ExperienceItem = { ...input, id: makeId('exp') };
      persistSnapshot({
        ...snapshot,
        experiences: [nextExp, ...snapshot.experiences],
      });
    },
    [persistSnapshot, snapshot]
  );

  const updateExperience = useCallback(
    (id: string, patch: Partial<Omit<ExperienceItem, 'id'>>) => {
      persistSnapshot({
        ...snapshot,
        experiences: snapshot.experiences.map((e) => (e.id === id ? { ...e, ...patch } : e)),
      });
    },
    [persistSnapshot, snapshot]
  );

  const deleteExperience = useCallback(
    (id: string) => {
      persistSnapshot({
        ...snapshot,
        experiences: snapshot.experiences.filter((e) => e.id !== id),
      });
    },
    [persistSnapshot, snapshot]
  );

  const addProject = useCallback(
    (input: Omit<ProjectItem, 'id' | 'number'>) => {
      const nextProject: ProjectItem = {
        ...input,
        id: makeId('proj'),
        number: formatProjectNumber(snapshot.projects.length),
      };
      persistSnapshot({
        ...snapshot,
        projects: [...snapshot.projects, nextProject],
      });
    },
    [persistSnapshot, snapshot]
  );

  const updateProject = useCallback(
    (id: string, patch: Partial<Omit<ProjectItem, 'id'>>) => {
      persistSnapshot({
        ...snapshot,
        projects: snapshot.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      });
    },
    [persistSnapshot, snapshot]
  );

  const deleteProject = useCallback(
    (id: string) => {
      const remaining = snapshot.projects
        .filter((p) => p.id !== id)
        .map((p, idx) => ({ ...p, number: formatProjectNumber(idx) }));
      persistSnapshot({
        ...snapshot,
        projects: remaining,
      });
    },
    [persistSnapshot, snapshot]
  );

  const resetAllData = useCallback(() => {
    setSnapshot(DEFAULT_SNAPSHOT);
    setHasCustomData(false);
    setStorageWarning(null);
    setEditingItemId(null);
    try {
      localStorage.removeItem(STUDIO_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(snapshot, null, 2);
  }, [snapshot]);

  const importBackupJson = useCallback(
    (jsonText: string): { ok: boolean; error?: string } => {
      try {
        const parsed = sanitizeSnapshot(JSON.parse(jsonText));
        if (!parsed) {
          return { ok: false, error: 'Format file JSON tidak sesuai struktur portfolio.' };
        }
        persistSnapshot(parsed);
        return { ok: true };
      } catch {
        return { ok: false, error: 'File JSON tidak valid atau rusak.' };
      }
    },
    [persistSnapshot]
  );

  return (
    <PortfolioContext.Provider
      value={{
        profile: snapshot.profile,
        skills: snapshot.skills,
        experiences: snapshot.experiences,
        projects: snapshot.projects,
        hasCustomData,
        storageWarning,
        editorOpen,
        editorTab,
        editingItemId,
        isEditorUnlocked,
        openEditor,
        closeEditor,
        setEditorTab,
        clearEditingItem,
        verifyAndUnlock,
        lockEditor,
        updateProfile,
        addSkill,
        updateSkill,
        deleteSkill,
        addExperience,
        updateExperience,
        deleteExperience,
        addProject,
        updateProject,
        deleteProject,
        resetAllData,
        exportBackupJson,
        importBackupJson,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
