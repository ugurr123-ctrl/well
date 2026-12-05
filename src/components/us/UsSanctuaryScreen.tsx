import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  Camera,
  Check,
  Fingerprint,
  Heart,
  Lock,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { GAMES_CATALOG } from '../../data/gamesCatalog';
import { lt, pick, t } from '../../i18n/translations';
import { hashPin, verifyBiometricLock } from '../../services/security';
import type {
  CoupleGoal,
  CoupleMemory,
  CoupleNote,
  CoupleProfile,
  GameId,
  SpecialDate,
  VelouraState,
} from '../../types/veloura';
import { haptics } from '../../utils/haptics';
import { soundEngine } from '../../utils/soundEngine';

interface UsSanctuaryScreenProps {
  state: VelouraState;
  onUpdateProfile: (patch: Partial<CoupleProfile>) => void;
  onAddSpecialDate: (item: SpecialDate) => void;
  onDeleteSpecialDate: (id: string) => void;
  onAddGoal: (item: CoupleGoal) => void;
  onToggleGoal: (id: string) => void;
  onDeleteGoal: (id: string) => void;
  onAddNote: (item: CoupleNote) => void;
  onDeleteNote: (id: string) => void;
  onAddMemory: (item: CoupleMemory) => void;
  onDeleteMemory: (id: string) => void;
  onOpenGame: (id: GameId) => void;
}

export const UsSanctuaryScreen: React.FC<UsSanctuaryScreenProps> = ({
  state,
  onUpdateProfile,
  onAddSpecialDate,
  onDeleteSpecialDate,
  onAddGoal,
  onToggleGoal,
  onDeleteGoal,
  onAddNote,
  onDeleteNote,
  onAddMemory,
  onDeleteMemory,
  onOpenGame,
}) => {
  const locale = state.settings.language;
  const isLockedInitially = Boolean(state.settings.usPinHash);
  const [unlocked, setUnlocked] = useState(!isLockedInitially);
  const [pinEntry, setPinEntry] = useState('');
  const [pinError, setPinError] = useState(false);

  // Forms
  const [editingNames, setEditingNames] = useState(false);
  const [nameA, setNameA] = useState(state.profile.partnerA);
  const [nameB, setNameB] = useState(state.profile.partnerB);
  const [startDate, setStartDate] = useState(state.profile.relationshipStartDate);

  const [newDateTitle, setNewDateTitle] = useState('');
  const [newDateVal, setNewDateVal] = useState('');

  const [newGoalText, setNewGoalText] = useState('');
  const [newNoteText, setNewNoteText] = useState('');
  const [noteAuthorSlot, setNoteAuthorSlot] = useState<'A' | 'B'>('A');
  const noteAuthor = noteAuthorSlot === 'A' ? state.profile.partnerA : state.profile.partnerB;

  useEffect(() => {
    if (!editingNames) {
      setNameA(state.profile.partnerA);
      setNameB(state.profile.partnerB);
      setStartDate(state.profile.relationshipStartDate);
    }
  }, [
    editingNames,
    state.profile.partnerA,
    state.profile.partnerB,
    state.profile.relationshipStartDate,
  ]);

  const [memTitle, setMemTitle] = useState('');
  const [memDesc, setMemDesc] = useState('');
  const [memDate, setMemDate] = useState(new Date().toISOString().slice(0, 10));

  const daysTogether = useMemo(() => {
    const start = new Date(state.profile.relationshipStartDate);
    if (Number.isNaN(start.getTime())) return 1;
    const diff = Date.now() - start.getTime();
    return Math.max(1, Math.floor(diff / 86400000) + 1);
  }, [state.profile.relationshipStartDate]);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.settings.usPinHash) return;
    const hashed = await hashPin(pinEntry);
    if (hashed === state.settings.usPinHash) {
      soundEngine.playRevealChime();
      haptics.medium();
      setUnlocked(true);
      setPinError(false);
    } else {
      haptics.light();
      setPinError(true);
      setPinEntry('');
    }
  };

  const handleBiometricUnlock = async () => {
    const ok = await verifyBiometricLock();
    if (ok) {
      soundEngine.playRevealChime();
      haptics.medium();
      setUnlocked(true);
    }
  };

  const handlePhotoUpload = (
    partner: 'A' | 'B',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : undefined;
      if (!rawUrl) return;
      const img = new Image();
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          onUpdateProfile(partner === 'A' ? { partnerAPhoto: rawUrl } : { partnerBPhoto: rawUrl });
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        onUpdateProfile(
          partner === 'A' ? { partnerAPhoto: compressed } : { partnerBPhoto: compressed }
        );
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  };

  if (!unlocked) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm rounded-[2rem] bg-[#120B20] border border-[#8B5CF6]/40 p-8 text-center veloura-rim"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#1C122B] border border-[#C4B5FD]/20 flex items-center justify-center text-[#C4B5FD] mb-5">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F8F5FF]">
            {t(locale, 'usLockedTitle')}
          </h1>
          <p className="mt-2 text-xs text-[#A49AB8] leading-relaxed">
            {t(locale, 'usLockedSubtitle')}
          </p>

          <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pinEntry}
              onChange={(e) => {
                setPinEntry(e.target.value.replace(/\D/g, ''));
                setPinError(false);
              }}
              placeholder="••••"
              className="w-full min-h-[50px] text-center tracking-[0.5em] font-mono-tabular text-xl rounded-2xl bg-[#08060D] border border-[#C4B5FD]/20 text-[#F8F5FF] focus:outline-none focus:border-[#8B5CF6]"
            />
            {pinError && <p className="text-xs text-[#C4B5FD]">{t(locale, 'pinIncorrect')}</p>}
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors"
            >
              {t(locale, 'next')}
            </button>
          </form>

          {state.settings.biometricEnabled && (
            <button
              type="button"
              onClick={handleBiometricUnlock}
              className="mt-4 w-full min-h-[46px] rounded-2xl bg-[#1C122B] border border-[#C4B5FD]/15 text-xs text-[#C4B5FD] inline-flex items-center justify-center gap-2 hover:border-[#8B5CF6]"
            >
              <Fingerprint className="w-4 h-4" />
              <span>{t(locale, 'unlockBiometric')}</span>
            </button>
          )}
        </motion.div>
      </div>
    );
  }

  const favGames = GAMES_CATALOG.filter((g) => state.favoriteGameIds.includes(g.id));

  return (
    <div className="space-y-10 pb-28 lg:pb-12 w-full min-w-0">
      {/* Couple Identity Header */}
      <section className="rounded-[2rem] bg-gradient-to-br from-[#1C122B] via-[#120B20] to-[#08060D] border border-[#8B5CF6]/30 p-6 sm:p-8 veloura-rim">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Overlapping Partner Avatars with optional photo upload */}
            <div className="flex items-center -space-x-3 shrink-0">
              {(['A', 'B'] as const).map((slot) => {
                const photo =
                  slot === 'A' ? state.profile.partnerAPhoto : state.profile.partnerBPhoto;
                const initial = (
                  slot === 'A' ? state.profile.partnerA : state.profile.partnerB
                )
                  .slice(0, 1)
                  .toUpperCase();
                return (
                  <label
                    key={slot}
                    className="relative w-16 h-16 rounded-full border-2 border-[#08060D] bg-[#25153D] overflow-hidden flex items-center justify-center cursor-pointer group"
                    title={pick(locale, {
                      tr: 'Fotoğraf seç',
                      en: 'Choose photo',
                      de: 'Foto auswählen',
                      fr: 'Choisir une photo',
                      es: 'Elegir foto',
                      it: 'Scegli foto',
                      pt: 'Escolher foto',
                    })}
                  >
                    {photo ? (
                      <img
                        src={photo}
                        alt={slot === 'A' ? state.profile.partnerA : state.profile.partnerB}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-display text-2xl font-semibold text-[#C4B5FD]">
                        {initial}
                      </span>
                    )}
                    <span className="absolute inset-0 bg-[#08060D]/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Camera className="w-4 h-4 text-[#F8F5FF]" />
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handlePhotoUpload(slot, e)}
                    />
                  </label>
                );
              })}
            </div>

            <div>
              <p className="text-xs text-[#C4B5FD]">{t(locale, 'usTitle')}</p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
                {state.profile.partnerA} &amp; {state.profile.partnerB}
              </h1>
              <button
                type="button"
                onClick={() => setEditingNames((v) => !v)}
                className="mt-1 text-xs text-[#A49AB8] hover:text-[#C4B5FD] underline underline-offset-4"
              >
                {editingNames
                  ? t(locale, 'close')
                  : pick(locale, {
                      tr: 'İsimleri ve başlangıç tarihini düzenle',
                      en: 'Edit names & start date',
                      de: 'Namen & Startdatum bearbeiten',
                      fr: 'Modifier les prénoms et la date',
                      es: 'Editar nombres y fecha de inicio',
                      it: 'Modifica nomi e data d’inizio',
                      pt: 'Editar nomes e data de início',
                    })}
              </button>
            </div>
          </div>

          {/* Live Tabular Metrics */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 border-t md:border-t-0 md:border-l border-[#C4B5FD]/10 pt-5 md:pt-0 md:pl-8">
            <div>
              <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#F8F5FF]">
                {daysTogether}
              </p>
              <p className="text-[11px] text-[#A49AB8] mt-0.5">{t(locale, 'daysTogether')}</p>
            </div>
            <div>
              <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#F8F5FF]">
                {state.totalCompletedGames}
              </p>
              <p className="text-[11px] text-[#A49AB8] mt-0.5">{t(locale, 'completedGames')}</p>
            </div>
            <div>
              <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#C4B5FD]">
                {state.desireMatches.length}
              </p>
              <p className="text-[11px] text-[#A49AB8] mt-0.5">{t(locale, 'sharedMatches')}</p>
            </div>
          </div>
        </div>

        {editingNames && (
          <div className="mt-6 pt-6 border-t border-[#C4B5FD]/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={nameA}
              onChange={(e) => setNameA(e.target.value)}
              placeholder={t(locale, 'partnerALabel')}
              className="min-h-[44px] px-3.5 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-sm text-[#F8F5FF]"
            />
            <input
              type="text"
              value={nameB}
              onChange={(e) => setNameB(e.target.value)}
              placeholder={t(locale, 'partnerBLabel')}
              className="min-h-[44px] px-3.5 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-sm text-[#F8F5FF]"
            />
            <div className="flex flex-col sm:flex-row gap-2 min-w-0">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="flex-1 w-full max-w-full min-w-0 min-h-[44px] px-3 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-xs font-mono-tabular text-[#F8F5FF]"
              />
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onUpdateProfile({
                    partnerA: nameA.trim() || state.profile.partnerA,
                    partnerB: nameB.trim() || state.profile.partnerB,
                    relationshipStartDate: startDate || state.profile.relationshipStartDate,
                  });
                  setEditingNames(false);
                }}
                className="min-h-[44px] px-4 rounded-xl bg-[#8B5CF6] text-xs font-medium text-[#F8F5FF] shrink-0"
              >
                {t(locale, 'save')}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Main 2-column Asymmetric Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Special Dates + Couple Goals + Favorite Games */}
        <div className="lg:col-span-6 min-w-0 space-y-8">
          {/* Special Dates */}
          <section className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#C4B5FD]" />
              <h2 className="font-display text-2xl font-semibold text-[#F8F5FF]">
                {t(locale, 'specialDates')}
              </h2>
            </div>

            <div className="space-y-2.5">
              {state.specialDates.map((sd) => (
                <div
                  key={sd.id}
                  className="flex items-center justify-between gap-3 py-2.5 border-b border-[#C4B5FD]/10 last:border-b-0"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F8F5FF]">{sd.title}</p>
                    <p className="text-xs font-mono-tabular text-[#A49AB8]">{sd.date}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteSpecialDate(sd.id)}
                    aria-label={t(locale, 'delete')}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#A49AB8] hover:text-[#F8F5FF]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newDateTitle.trim() || !newDateVal) return;
                soundEngine.playTap();
                onAddSpecialDate({
                  id: `sd-${Date.now()}`,
                  title: newDateTitle.trim(),
                  date: newDateVal,
                });
                setNewDateTitle('');
                setNewDateVal('');
              }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2"
            >
              <input
                type="text"
                value={newDateTitle}
                onChange={(e) => setNewDateTitle(e.target.value)}
                placeholder={pick(locale, {
                  tr: 'Örn. İlk Tatilimiz',
                  en: 'e.g. First Trip',
                  de: 'z. B. Unser erster Urlaub',
                  fr: 'ex. Premier voyage',
                  es: 'ej. Nuestro primer viaje',
                  it: 'es. Primo viaggio',
                  pt: 'ex. Primeira viagem',
                })}
                className="sm:col-span-6 w-full min-w-0 min-h-[42px] px-3 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-xs text-[#F8F5FF]"
              />
              <input
                type="date"
                value={newDateVal}
                onChange={(e) => setNewDateVal(e.target.value)}
                className="sm:col-span-4 w-full max-w-full min-w-0 min-h-[42px] px-2.5 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-xs font-mono-tabular text-[#F8F5FF]"
              />
              <button
                type="submit"
                className="sm:col-span-2 min-h-[42px] rounded-xl bg-[#8B5CF6] text-[#F8F5FF] flex items-center justify-center"
                aria-label={t(locale, 'add')}
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </section>

          {/* Couple Goals */}
          <section className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F8F5FF]">
              {t(locale, 'coupleGoals')}
            </h2>

            <div className="space-y-2.5">
              {state.coupleGoals.map((goal) => (
                <div
                  key={goal.id}
                  className="flex items-center justify-between gap-3 py-2 border-b border-[#C4B5FD]/10 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      onToggleGoal(goal.id);
                    }}
                    className="flex items-center gap-3 text-left flex-1 min-w-0"
                  >
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                        goal.completed
                          ? 'bg-[#8B5CF6] border-[#8B5CF6] text-[#F8F5FF]'
                          : 'border-[#A49AB8]/40'
                      }`}
                    >
                      {goal.completed && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span
                      className={`text-sm ${
                        goal.completed ? 'line-through text-[#A49AB8]' : 'text-[#F8F5FF]'
                      }`}
                    >
                      {goal.text}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteGoal(goal.id)}
                    aria-label={t(locale, 'delete')}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#A49AB8] hover:text-[#F8F5FF]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newGoalText.trim()) return;
                soundEngine.playTap();
                onAddGoal({
                  id: `cg-${Date.now()}`,
                  text: newGoalText.trim(),
                  completed: false,
                  createdAt: new Date().toISOString().slice(0, 10),
                });
                setNewGoalText('');
              }}
              className="flex gap-2 pt-1"
            >
              <input
                type="text"
                value={newGoalText}
                onChange={(e) => setNewGoalText(e.target.value)}
                placeholder={pick(locale, {
                  tr: 'Yeni çift hedefi ekle...',
                  en: 'Add a shared couple goal...',
                  de: 'Neues Paarziel hinzufügen...',
                  fr: 'Ajouter un objectif à deux...',
                  es: 'Añadir una meta en pareja...',
                  it: 'Aggiungi un obiettivo di coppia...',
                  pt: 'Adicionar uma meta do casal...',
                })}
                className="flex-1 min-w-0 min-h-[42px] px-3.5 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-xs text-[#F8F5FF]"
              />
              <button
                type="submit"
                className="min-h-[42px] px-4 rounded-xl bg-[#8B5CF6] text-xs font-medium text-[#F8F5FF] shrink-0"
              >
                {t(locale, 'add')}
              </button>
            </form>
          </section>

          {/* Favorite Games & Shared Matches */}
          <section className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-6 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F8F5FF] mb-3">
                {t(locale, 'favoriteGames')}
              </h2>
              {favGames.length === 0 ? (
                <p className="text-xs text-[#A49AB8]">
                  {pick(locale, {
                    tr: 'Henüz favori oyun eklenmedi.',
                    en: 'No favorite games marked yet.',
                    de: 'Noch keine Lieblingsspiele markiert.',
                    fr: 'Aucun jeu favori pour le moment.',
                    es: 'Aún no hay juegos favoritos.',
                    it: 'Nessun gioco preferito aggiunto.',
                    pt: 'Nenhum jogo favorito ainda.',
                  })}
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {favGames.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => onOpenGame(g.id)}
                      className="min-h-[38px] px-3.5 rounded-xl bg-[#1C122B] border border-[#8B5CF6]/30 text-xs text-[#F8F5FF] hover:border-[#A855F7] inline-flex items-center gap-1.5"
                    >
                      <Heart className="w-3.5 h-3.5 text-[#A855F7] fill-[#A855F7]" />
                      <span>{lt(g.title, locale)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#C4B5FD]/10">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#C4B5FD]" />
                <h3 className="font-display text-xl font-semibold text-[#F8F5FF]">
                  {t(locale, 'sharedMatches')}
                </h3>
              </div>
              {state.desireMatches.length === 0 ? (
                <p className="text-xs text-[#A49AB8]">
                  {pick(locale, {
                    tr: 'Gizli Arzular oyunundan eşleşmeleriniz burada güvenle saklanır.',
                    en: 'Your mutual matches from Secret Desires appear here.',
                    de: 'Eure gemeinsamen Treffer aus Geheime Wünsche erscheinen hier.',
                    fr: 'Vos désirs communs de Désirs Secrets apparaissent ici.',
                    es: 'Vuestras coincidencias de Deseos Secretos aparecerán aquí.',
                    it: 'Le vostre intese di Desideri Segreti compaiono qui.',
                    pt: 'Suas combinações de Desejos Secretos aparecem aqui.',
                  })}
                </p>
              ) : (
                <div className="space-y-2.5">
                  {state.desireMatches.slice(0, 5).map((m) => (
                    <p key={m.id} className="text-sm text-[#F8F5FF] bg-[#1C122B]/70 p-3.5 rounded-2xl">
                      {lt(m.text, locale)}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Private Notes + Shared Memories */}
        <div className="lg:col-span-6 min-w-0 space-y-8">
          {/* Private Notes */}
          <section className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F8F5FF]">
              {t(locale, 'privateNotes')}
            </h2>

            {state.coupleNotes.length === 0 ? (
              <p className="text-xs text-[#A49AB8]">
                {pick(locale, {
                  tr: 'Birbirinize küçük aşk notları veya akşam hatırlatmaları bırakın.',
                  en: 'Leave short love notes or private thoughts for each other here.',
                  de: 'Hinterlasst euch hier kleine Liebesnotizen oder geheime Gedanken.',
                  fr: 'Laissez-vous ici de petits mots doux ou pensées privées.',
                  es: 'Dejaos aquí breves notas de amor o pensamientos privados.',
                  it: 'Lasciatevi qui brevi biglietti d’amore o pensieri privati.',
                  pt: 'Deixem aqui pequenos bilhetes de amor ou pensamentos privados.',
                })}
              </p>
            ) : (
              <div className="space-y-3">
                {state.coupleNotes.map((note) => (
                  <div
                    key={note.id}
                    className="p-4 rounded-2xl bg-[#1C122B]/80 border border-[#C4B5FD]/10 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-[11px] text-[#C4B5FD]">
                        {note.author} · {note.createdAt}
                      </p>
                      <p className="mt-1 text-sm text-[#F8F5FF] leading-relaxed">{note.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      aria-label={t(locale, 'delete')}
                      className="min-h-[34px] min-w-[34px] flex items-center justify-center text-[#A49AB8] hover:text-[#F8F5FF]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newNoteText.trim()) return;
                soundEngine.playTap();
                onAddNote({
                  id: `note-${Date.now()}`,
                  author: noteAuthor,
                  text: newNoteText.trim(),
                  createdAt: new Date().toISOString().slice(0, 10),
                });
                setNewNoteText('');
              }}
              className="space-y-2.5 pt-2"
            >
              <div className="flex gap-2">
                {(['A', 'B'] as const).map((slot) => {
                  const name = slot === 'A' ? state.profile.partnerA : state.profile.partnerB;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setNoteAuthorSlot(slot)}
                      className={`px-3 py-1.5 rounded-xl text-xs transition-colors ${
                        noteAuthorSlot === slot
                          ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                          : 'bg-[#1C122B] text-[#A49AB8]'
                      }`}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder={pick(locale, {
                    tr: 'Özel bir not yaz...',
                    en: 'Write a private note...',
                    de: 'Private Notiz schreiben...',
                    fr: 'Écrire une note privée...',
                    es: 'Escribe una nota privada...',
                    it: 'Scrivi una nota privata...',
                    pt: 'Escreva uma nota privada...',
                  })}
                  className="flex-1 min-w-0 min-h-[42px] px-3.5 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-xs text-[#F8F5FF]"
                />
                <button
                  type="submit"
                  className="min-h-[42px] px-4 rounded-xl bg-[#8B5CF6] text-xs font-medium text-[#F8F5FF] shrink-0"
                >
                  {t(locale, 'add')}
                </button>
              </div>
            </form>
          </section>

          {/* Shared Memories */}
          <section className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F8F5FF]">
              {t(locale, 'sharedMemories')}
            </h2>

            {state.coupleMemories.length === 0 ? (
              <p className="text-xs text-[#A49AB8]">
                {pick(locale, {
                  tr: 'Birlikte yaşadığınız özel geceleri ve anıları burada arşivleyin.',
                  en: 'Archive your favorite evenings and shared milestones here.',
                  de: 'Bewahrt hier eure schönsten gemeinsamen Abende und Erinnerungen auf.',
                  fr: 'Archivez ici vos plus belles soirées et souvenirs à deux.',
                  es: 'Guardad aquí vuestras noches más especiales y recuerdos juntos.',
                  it: 'Custodite qui le vostre serate più belle e i ricordi condivisi.',
                  pt: 'Guardem aqui suas noites favoritas e memórias especiais juntos.',
                })}
              </p>
            ) : (
              <div className="space-y-3">
                {state.coupleMemories.map((mem) => (
                  <div
                    key={mem.id}
                    className="p-5 rounded-2xl bg-[#1C122B]/80 border border-[#C4B5FD]/10 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-mono-tabular text-[#C4B5FD]">{mem.date}</p>
                      <h3 className="font-display text-xl font-semibold text-[#F8F5FF] mt-0.5">
                        {mem.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#A49AB8] leading-relaxed">
                        {mem.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteMemory(mem.id)}
                      aria-label={t(locale, 'delete')}
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#A49AB8] hover:text-[#F8F5FF]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!memTitle.trim() || !memDesc.trim()) return;
                soundEngine.playRevealChime();
                onAddMemory({
                  id: `mem-${Date.now()}`,
                  title: memTitle.trim(),
                  description: memDesc.trim(),
                  date: memDate,
                });
                setMemTitle('');
                setMemDesc('');
              }}
              className="space-y-2.5 pt-2 border-t border-[#C4B5FD]/10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={memTitle}
                  onChange={(e) => setMemTitle(e.target.value)}
                  placeholder={pick(locale, {
                    tr: 'Anı başlığı',
                    en: 'Memory title',
                    de: 'Titel der Erinnerung',
                    fr: 'Titre du souvenir',
                    es: 'Título del recuerdo',
                    it: 'Titolo del ricordo',
                    pt: 'Título da memória',
                  })}
                  className="sm:col-span-2 w-full min-w-0 min-h-[42px] px-3.5 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-xs text-[#F8F5FF]"
                />
                <input
                  type="date"
                  value={memDate}
                  onChange={(e) => setMemDate(e.target.value)}
                  className="w-full max-w-full min-w-0 min-h-[42px] px-3 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-xs font-mono-tabular text-[#F8F5FF]"
                />
              </div>
              <textarea
                rows={2}
                value={memDesc}
                onChange={(e) => setMemDesc(e.target.value)}
                placeholder={pick(locale, {
                  tr: 'Bu geceden aklınızda kalanlar...',
                  en: 'What made this night unforgettable...',
                  de: 'Was diese Nacht unvergesslich machte...',
                  fr: 'Ce qui a rendu cette nuit inoubliable...',
                  es: 'Lo que hizo inolvidable esta noche...',
                  it: 'Ciò che ha reso indimenticabile questa notte...',
                  pt: 'O que tornou esta noite inesquecível...',
                })}
                className="w-full p-3 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-xs text-[#F8F5FF]"
              />
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-xl bg-[#8B5CF6] hover:bg-[#A855F7] text-xs font-medium text-[#F8F5FF] transition-colors"
              >
                {pick(locale, {
                  tr: 'Anıyı Kaydet',
                  en: 'Save Memory',
                  de: 'Erinnerung speichern',
                  fr: 'Enregistrer le souvenir',
                  es: 'Guardar recuerdo',
                  it: 'Salva ricordo',
                  pt: 'Salvar memória',
                })}
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};
