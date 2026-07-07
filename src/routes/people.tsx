import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";

import {
  CRAFT_FEATURES,
  CULTURE_MOMENTS,
  LEADERSHIP_STORIES,
  PEOPLE_GALLERY,
  PROTOTYPING_STATS,
  TEAM_CONSTELLATION_LOCATION_GROUPS,
  TEAM_CONSTELLATION_MEMBERS,
  TERRITORY_DESKS,
  type TeamConstellationFilter,
  type TeamConstellationLocationGroup,
  type TeamConstellationMember,
} from "../data/dreamContent";
import { DATA_TRANSLATIONS, useCopy, useI18n, type Language } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

export const Route = createFileRoute("/people")({
  head: () => ({
    meta: [
      { title: "Team — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Meet Dream Colour Printing's leadership, global territory desks, CSR support teams, regional handoff model, factory culture and skilled dummy makers.",
      },
      { property: "og:title", content: "Team — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Leadership, regional publishing support, CSR desks, factory culture and practical paper craft at Dream Colour.",
      },
      { property: "og:url", content: absoluteUrl("/people") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/people") }],
  }),
  component: PeoplePage,
});

function PeoplePage() {
  const copy = useCopy();
  const { language } = useI18n();

  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.people.eyebrow}</p>
            <h1 className="display mt-6 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.people.title}
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-4 md:col-start-9 md:self-end">
            {copy.people.intro}
          </p>
        </div>
      </section>

      <TeamConstellationSection language={language} />

      <ProfileShowcaseSection language={language} />

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.people.craftEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.people.craftTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.people.craftBody}
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-5 md:grid-cols-3">
              {PROTOTYPING_STATS.map((stat) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.prototypingStats[stat.value] : null;

                return (
                  <article key={stat.value} className="border border-border/55 bg-card p-6">
                    <p className="display text-5xl text-ink-yellow">{stat.value}</p>
                    <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                      {translated?.label ?? stat.label}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                      {translated?.note ?? stat.note}
                    </p>
                  </article>
                );
              })}
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {CRAFT_FEATURES.map((feature) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.craftFeatures[feature.id] : null;

                return (
                  <article key={feature.id} className="border border-border/55 bg-card p-6">
                    <h3 className="display text-2xl leading-tight">
                      {translated?.title ?? feature.title}
                    </h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                      {translated?.body ?? feature.body}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1600px] gap-6 md:grid-cols-12">
          <div className="grid gap-6 md:col-span-5">
            {CULTURE_MOMENTS.map((moment) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.cultureMoments[moment.id] : null;
              const title = translated?.title ?? moment.title;
              const body = translated?.body ?? moment.body;

              return (
                <article
                  key={moment.id}
                  className="overflow-hidden border border-border/55 bg-card"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={moment.image}
                      alt={title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="block h-1 w-10" style={{ backgroundColor: moment.accent }} />
                    <h3 className="display mt-7 text-3xl leading-tight">{title}</h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">{body}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-px bg-border/40 sm:grid-cols-3 md:col-span-7 lg:grid-cols-5">
            {PEOPLE_GALLERY.map((image, index) => (
              <div key={image} className="relative aspect-[4/5] overflow-hidden bg-card">
                <img
                  src={image}
                  alt={`${copy.people.galleryTitle} ${index + 1}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-[1600px]">
          <Link
            to="/contact"
            className="mono contact-hover-link inline-flex w-fit border-b border-foreground/40 pb-1 text-[10px] uppercase"
          >
            {copy.people.sendDetails}
          </Link>
        </div>
      </section>
    </>
  );
}

type PeopleProfileCard = {
  id: string;
  name: string;
  role: string;
  region: string;
  image: string;
  accent: string;
  kind: "leadership" | "territory";
  summary: string;
  paragraphs: readonly string[];
  details: readonly string[];
  support?: string;
  personal?: string;
  csrTeam?: string;
};

const PROFILE_PANEL_TRANSITION_MS = 660;

function ProfileShowcaseSection({ language }: { language: Language }) {
  const copy = useCopy();
  const profileCopy = copy.people.profileShowcase;
  const [allProfilesOpen, setAllProfilesOpen] = useState(false);
  const [isAllProfilesClosing, setIsAllProfilesClosing] = useState(false);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null);
  const [isProfileClosing, setIsProfileClosing] = useState(false);
  const allPanelRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const profileRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const allProfileRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const allProfilesButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastProfileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const leadershipProfiles: PeopleProfileCard[] = LEADERSHIP_STORIES.map((story) => {
    const translated = language === "zh" ? DATA_TRANSLATIONS.leadershipStories[story.id] : null;
    const role = translated?.role ?? story.role;
    const paragraphs = translated?.paragraphs ?? story.paragraphs;
    const details = translated?.details ?? story.details;

    return {
      id: `leadership-${story.id}`,
      name: story.name,
      role,
      region: profileCopy.globalRegion,
      image: story.image,
      accent: story.accent,
      kind: "leadership",
      summary: paragraphs[0],
      paragraphs,
      details,
    };
  });

  const territoryProfiles: PeopleProfileCard[] = TERRITORY_DESKS.map((desk) => {
    const translated = language === "zh" ? DATA_TRANSLATIONS.territoryDesks[desk.id] : null;
    const region = translated?.region ?? desk.region;
    const role = translated?.leadRole ?? desk.leadRole;
    const csrTeam = translated?.csrTeam ?? desk.csrTeam;
    const summary = translated?.summary ?? desk.summary;
    const support = translated?.support ?? desk.support;
    const personal = translated?.personal ?? desk.personal;

    return {
      id: `territory-${desk.id}`,
      name: desk.leadName,
      role,
      region,
      image: desk.image,
      accent: desk.accent,
      kind: "territory",
      summary,
      paragraphs: [summary],
      details: [],
      support,
      personal,
      csrTeam,
    };
  });

  const profiles = [...leadershipProfiles, ...territoryProfiles];
  const featuredProfiles = profiles.slice(0, 4);
  const activeProfile = profiles.find((profile) => profile.id === activeProfileId) ?? null;
  const panelVisible = allProfilesOpen || Boolean(activeProfile);

  const openProfile = useCallback((profileId: string, trigger: HTMLButtonElement | null) => {
    if (trigger) lastProfileTriggerRef.current = trigger;
    setIsProfileClosing(false);
    setActiveProfileId(profileId);
  }, []);

  const closeProfile = useCallback(() => {
    if (!activeProfileId || isProfileClosing) return;

    const focusTarget = lastProfileTriggerRef.current;
    setIsProfileClosing(true);
    window.setTimeout(() => {
      setActiveProfileId(null);
      setIsProfileClosing(false);
      window.setTimeout(() => focusTarget?.focus(), 0);
    }, PROFILE_PANEL_TRANSITION_MS);
  }, [activeProfileId, isProfileClosing]);

  const openAllProfiles = useCallback(() => {
    setIsAllProfilesClosing(false);
    setAllProfilesOpen(true);
  }, []);

  const closeAllProfiles = useCallback(() => {
    if (!allProfilesOpen || isAllProfilesClosing) return;

    const focusTarget = allProfilesButtonRef.current;
    setActiveProfileId(null);
    setIsProfileClosing(false);
    setIsAllProfilesClosing(true);
    window.setTimeout(() => {
      setAllProfilesOpen(false);
      setIsAllProfilesClosing(false);
      window.setTimeout(() => focusTarget?.focus(), 0);
    }, PROFILE_PANEL_TRANSITION_MS);
  }, [allProfilesOpen, isAllProfilesClosing]);

  useEffect(() => {
    if (!panelVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [panelVisible]);

  useEffect(() => {
    if (!panelVisible) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (activeProfile) {
        closeProfile();
        return;
      }
      if (allProfilesOpen) closeAllProfiles();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeProfile, allProfilesOpen, closeAllProfiles, closeProfile, panelVisible]);

  useEffect(() => {
    if (!panelVisible) return;

    const focusTimer = window.setTimeout(() => {
      if (activeProfile && !isProfileClosing) {
        drawerRef.current?.focus();
        return;
      }
      if (allProfilesOpen && !isAllProfilesClosing) allPanelRef.current?.focus();
    }, 120);

    return () => window.clearTimeout(focusTimer);
  }, [activeProfile, allProfilesOpen, isAllProfilesClosing, isProfileClosing, panelVisible]);

  const handleProfileBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) closeProfile();
  };

  const handleAllProfilesBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && !activeProfile) closeAllProfiles();
  };

  const renderProfileCard = (
    profile: PeopleProfileCard,
    variant: "featured" | "compact",
    surface: "main" | "all",
  ) => {
    const refStore = surface === "main" ? profileRefs : allProfileRefs;

    return (
      <button
        key={`${surface}-${profile.id}`}
        ref={(node) => {
          refStore.current[profile.id] = node;
        }}
        type="button"
        className={`profile-news-card profile-news-card-${variant}`}
        onClick={(event) => openProfile(profile.id, event.currentTarget)}
        aria-label={`${profileCopy.openProfile}: ${profile.name}`}
      >
        <span className="profile-news-media">
          <img
            src={profile.image}
            alt={`${profile.name}, ${profile.role}`}
            loading={surface === "all" ? "eager" : "lazy"}
          />
        </span>
        <span className="profile-news-copy">
          <span className="profile-accent" style={{ backgroundColor: profile.accent }} />
          <span className="mono profile-news-kicker">
            {profile.kind === "leadership" ? profileCopy.leadershipLabel : profile.region}
          </span>
          <span className="display profile-news-title">{profile.name}</span>
          <span className="mono profile-news-role">{profile.role}</span>
        </span>
      </button>
    );
  };

  return (
    <section className="profile-showcase border-t border-border/40" aria-labelledby="profile-title">
      <div className={`profile-showcase-canvas ${panelVisible ? "is-receded" : ""}`}>
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="chapter-num">{profileCopy.eyebrow}</p>
              <h2
                id="profile-title"
                className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none"
              >
                {profileCopy.title}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-foreground/68 md:col-span-5 md:col-start-8 md:self-end">
              {profileCopy.body}
            </p>
          </div>

          <div className="profile-showcase-toolbar mt-16 border-t border-border/40 pt-8">
            <p className="mono text-[10px] uppercase text-muted-foreground">
              {profileCopy.cardHint}
            </p>
            <button
              ref={allProfilesButtonRef}
              type="button"
              className="profile-view-all-button"
              onClick={openAllProfiles}
              aria-haspopup="dialog"
              aria-expanded={allProfilesOpen}
            >
              {profileCopy.viewAllProfiles}
            </button>
          </div>

          <div className="profile-featured-grid mt-8">
            {featuredProfiles.map((profile) => renderProfileCard(profile, "featured", "main"))}
          </div>
        </div>
      </div>

      {allProfilesOpen ? (
        <div
          className={`profile-all-layer ${isAllProfilesClosing ? "is-closing" : ""}`}
          onMouseDown={handleAllProfilesBackdropClick}
        >
          <aside
            ref={allPanelRef}
            className="profile-all-panel"
            role="dialog"
            aria-modal={activeProfile ? false : true}
            aria-labelledby="profile-all-title"
            tabIndex={-1}
          >
            <div className="profile-all-header">
              <div>
                <p className="chapter-num">{profileCopy.allProfilesEyebrow}</p>
                <h2 id="profile-all-title" className="display mt-3 text-5xl leading-none">
                  {profileCopy.allProfilesTitle}
                </h2>
              </div>
              <button type="button" className="profile-drawer-close" onClick={closeAllProfiles}>
                {profileCopy.closeAllProfiles}
              </button>
            </div>
            <p className="profile-all-body">{profileCopy.allProfilesBody}</p>
            <div className="profile-all-grid">
              {profiles.map((profile) => renderProfileCard(profile, "compact", "all"))}
            </div>
          </aside>
        </div>
      ) : null}

      {activeProfile ? (
        <div
          className={`profile-drawer-layer ${isProfileClosing ? "is-closing" : ""}`}
          onMouseDown={handleProfileBackdropClick}
        >
          <aside
            ref={drawerRef}
            className="profile-drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-drawer-title"
            aria-describedby="profile-drawer-summary"
            tabIndex={-1}
          >
            <button type="button" className="profile-drawer-close" onClick={closeProfile}>
              {profileCopy.closeProfile}
            </button>
            <div className="profile-drawer-media">
              <img src={activeProfile.image} alt={`${activeProfile.name}, ${activeProfile.role}`} />
            </div>
            <div className="profile-drawer-content">
              <span className="profile-accent" style={{ backgroundColor: activeProfile.accent }} />
              <p className="mono mt-8 text-[10px] uppercase text-muted-foreground">
                {activeProfile.kind === "leadership"
                  ? profileCopy.leadershipLabel
                  : activeProfile.region}
              </p>
              <h2 id="profile-drawer-title" className="display mt-3 text-5xl leading-none">
                {activeProfile.name}
              </h2>
              <p className="mono mt-5 text-[10px] uppercase text-foreground/72">
                {activeProfile.role}
              </p>
              <p id="profile-drawer-summary" className="mt-8 text-lg leading-relaxed">
                {activeProfile.summary}
              </p>

              {activeProfile.csrTeam ? (
                <div className="profile-drawer-block">
                  <p className="mono text-[10px] uppercase text-muted-foreground">
                    {copy.people.csrLabel}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/74">
                    {activeProfile.csrTeam}
                  </p>
                </div>
              ) : null}

              {activeProfile.paragraphs.slice(1).length > 0 ? (
                <div className="profile-drawer-block">
                  <p className="mono text-[10px] uppercase text-muted-foreground">
                    {profileCopy.profileLabel}
                  </p>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/74">
                    {activeProfile.paragraphs.slice(1).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ) : null}

              {activeProfile.support ? (
                <div className="profile-drawer-block">
                  <p className="mono text-[10px] uppercase text-muted-foreground">
                    {copy.people.supportLabel}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/74">
                    {activeProfile.support}
                  </p>
                </div>
              ) : null}

              {activeProfile.details.length > 0 ? (
                <div className="profile-drawer-block">
                  <p className="mono text-[10px] uppercase text-muted-foreground">
                    {profileCopy.detailsLabel}
                  </p>
                  <div className="mt-4 grid gap-3">
                    {activeProfile.details.map((detail) => (
                      <p
                        key={detail}
                        className="border-l border-border/70 pl-4 text-sm leading-relaxed text-foreground/72"
                      >
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ) : null}

              {activeProfile.personal ? (
                <p className="profile-drawer-personal">{activeProfile.personal}</p>
              ) : null}
            </div>
          </aside>
        </div>
      ) : null}
    </section>
  );
}

function TeamConstellationSection({ language }: { language: Language }) {
  const copy = useCopy();
  const [filter, setFilter] = useState<TeamConstellationFilter>("All");
  const [locationFilter, setLocationFilter] = useState<TeamConstellationLocationGroup>("USA");
  const [selectedMemberId, setSelectedMemberId] = useState(TEAM_CONSTELLATION_MEMBERS[0].id);
  const [lockedMemberId, setLockedMemberId] = useState<string | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const suppressClickRef = useRef(false);
  const dragRef = useRef({
    active: false,
    dragged: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const visibleMembers = useMemo(() => {
    if (filter === "Leadership") {
      return TEAM_CONSTELLATION_MEMBERS.filter((member) => member.isLeadership);
    }

    if (filter === "Location") {
      return TEAM_CONSTELLATION_MEMBERS.filter((member) => member.group === locationFilter);
    }

    return TEAM_CONSTELLATION_MEMBERS;
  }, [filter, locationFilter]);

  useEffect(() => {
    if (visibleMembers.some((member) => member.id === selectedMemberId)) return;

    const nextMember = visibleMembers[0] ?? TEAM_CONSTELLATION_MEMBERS[0];
    setSelectedMemberId(nextMember.id);
    setLockedMemberId(null);
  }, [selectedMemberId, visibleMembers]);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) return;

    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const activeMember =
    visibleMembers.find((member) => member.id === selectedMemberId) ??
    visibleMembers[0] ??
    TEAM_CONSTELLATION_MEMBERS[0];

  const translatedRole = translateTeamValue(
    language,
    DATA_TRANSLATIONS.teamRoles,
    activeMember.role,
  );
  const translatedRegion = translateTeamValue(
    language,
    DATA_TRANSLATIONS.teamRegions,
    activeMember.region,
  );
  const stageLabel = `${copy.people.teamExplorer.teamCountLabel} (${TEAM_CONSTELLATION_MEMBERS.length})`;

  const clampOffset = (x: number, y: number) => ({
    x: Math.max(-260, Math.min(260, x)),
    y: Math.max(-180, Math.min(180, y)),
  });

  const handleFilterChange = (nextFilter: TeamConstellationFilter) => {
    setFilter(nextFilter);
    setLockedMemberId(null);
    setOffset({ x: 0, y: 0 });
  };

  const handleLocationChange = (nextLocation: TeamConstellationLocationGroup) => {
    setFilter("Location");
    setLocationFilter(nextLocation);
    setLockedMemberId(null);
    setOffset({ x: 0, y: 0 });
  };

  const previewMember = (member: TeamConstellationMember) => {
    if (lockedMemberId) return;
    setSelectedMemberId(member.id);
  };

  const focusMember = (member: TeamConstellationMember) => {
    setSelectedMemberId(member.id);
    setLockedMemberId(null);
  };

  const lockMember = (member: TeamConstellationMember) => {
    if (suppressClickRef.current) return;
    setSelectedMemberId(member.id);
    setLockedMemberId(member.id);
  };

  const handleCloudPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (target.closest("[data-team-controls], .team-cloud-name")) return;

    dragRef.current = {
      active: true,
      dragged: false,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleCloudPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      drag.dragged = true;
    }

    setOffset(clampOffset(drag.originX + deltaX, drag.originY + deltaY));
  };

  const handleCloudPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    drag.active = false;

    if (drag.dragged) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const primaryFilters = [
    { id: "All" as const, label: copy.people.teamExplorer.filters.all },
    { id: "Location" as const, label: copy.people.teamExplorer.filters.location },
    { id: "Leadership" as const, label: copy.people.teamExplorer.filters.leadership },
  ];

  return (
    <section
      className="team-constellation border-t border-border/40"
      aria-labelledby="team-explorer-title"
    >
      <div
        className="team-constellation-stage"
        onPointerDown={handleCloudPointerDown}
        onPointerMove={handleCloudPointerMove}
        onPointerUp={handleCloudPointerUp}
        onPointerCancel={handleCloudPointerUp}
      >
        <div className="team-constellation-copy">
          <p className="chapter-num">{copy.people.teamExplorer.eyebrow}</p>
          <h2
            id="team-explorer-title"
            className="display mt-4 text-[clamp(1.65rem,2.6vw,3rem)] leading-none"
          >
            {copy.people.teamExplorer.title}
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-foreground/62">
            {copy.people.teamExplorer.body}
          </p>
        </div>

        <p className="team-constellation-count team-constellation-count-left">{stageLabel}</p>
        <p className="team-constellation-count team-constellation-count-right">
          ({TEAM_CONSTELLATION_LOCATION_GROUPS.length}){" "}
          {copy.people.teamExplorer.territoryCountLabel}
        </p>

        <div
          className={`team-cloud-viewport ${reducedMotion ? "is-reduced-motion" : ""}`}
          aria-label={copy.people.teamExplorer.dragHint}
        >
          <div
            className="team-cloud"
            style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
          >
            {visibleMembers.map((member) => {
              const active = member.id === activeMember.id;

              return (
                <button
                  key={member.id}
                  type="button"
                  className={`team-cloud-name ${active ? "is-active" : ""} ${
                    member.isLeadership ? "is-leadership" : ""
                  }`}
                  onPointerEnter={() => previewMember(member)}
                  onPointerMove={() => previewMember(member)}
                  onMouseEnter={() => previewMember(member)}
                  onMouseMove={() => previewMember(member)}
                  onFocus={() => focusMember(member)}
                  onClick={() => lockMember(member)}
                  aria-pressed={active}
                >
                  {member.name}
                </button>
              );
            })}
          </div>
        </div>

        <article className="team-member-card" aria-live="polite">
          <div className="team-member-card-image">
            <img src={activeMember.image} alt={`${activeMember.name}, ${translatedRole}`} />
          </div>
          <div className="team-member-card-caption">
            <h3 className="display text-[clamp(1.55rem,2.1vw,2.4rem)] leading-none">
              {activeMember.name}
            </h3>
            <p className="mono mt-3 text-[10px] uppercase text-foreground/78">{translatedRole}</p>
            <p className="mt-2 text-sm text-foreground/58">{translatedRegion}</p>
          </div>
        </article>

        <div className="team-filter-shell" data-team-controls>
          <div
            className="team-filter-row"
            role="group"
            aria-label={copy.people.teamExplorer.eyebrow}
          >
            {primaryFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`team-filter-button ${filter === item.id ? "is-active" : ""}`}
                onClick={() => handleFilterChange(item.id)}
                aria-pressed={filter === item.id}
              >
                {item.label}
              </button>
            ))}
            <span className="team-filter-divider" aria-hidden="true" />
            {TEAM_CONSTELLATION_LOCATION_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                className={`team-filter-button ${
                  filter === "Location" && locationFilter === group ? "is-active" : ""
                }`}
                onClick={() => handleLocationChange(group)}
                aria-pressed={filter === "Location" && locationFilter === group}
              >
                {copy.people.teamExplorer.regions[group]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function translateTeamValue<T extends Record<string, string>>(
  language: Language,
  map: T,
  value: string,
) {
  return language === "zh" ? (map[value] ?? value) : value;
}
