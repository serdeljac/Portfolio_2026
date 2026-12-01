<template>
    <section class="about" id="about">
      <div class="reveal">
        <p class="section-label">// 02 — About</p>
        <h2 class="section-title">Who I Am</h2>
        <div class="section-divider"></div>
      </div>
      <div class="about-grid reveal">
        <div class="about-text">
          <p>
            I'm <strong>Stjepan Erdeljac</strong>, a full stack developer in Metro Vancouver. I have freelanced since
            2018, building WordPress client sites, some for web agencies, and earned a web certificate at BCIT in 2019. In 2026 I
            shipped <strong>FFXIV Radar</strong>, a production app I designed, built and run.
          </p>
          <p>
            I learn by building something real and keeping it running. Taskco, my current project, is where I'm going deeper
            on the backend: schema design, permissions, testing and deployment.
          </p>
          <p>
            <strong>On AI tools:</strong> I use Claude Code and say where. On FFXIV Radar I wrote the core app first, then used it
            to add tables, improve timing and tests, and fix accessibility. On Taskco I make the engineering decisions, and it
            supplies the code and has written some parts directly. Both repos record the split.
          </p>
          <p>
            I'm looking for a junior or early-career role on a team with real code review. Away from the keyboard I hike,
            take photos and read about design history.
          </p>
        </div>

        <div class="toolkit">
          <div class="toolkit-head">
            <p class="section-label">// Toolkit</p>
            <p class="toolkit-legend">
              <span class="toolkit-legend-swatch" aria-hidden="true"></span>
              Core stack
            </p>
          </div>

          <div class="toolkit-row" v-for="(group, i) in skillGroups" :key="group.title">
            <h3 class="toolkit-label">
              <span class="toolkit-num">{{ String(i + 1).padStart(2, '0') }}</span>
              {{ group.title }}
            </h3>
            <ul class="toolkit-chips">
              <li
                v-for="skill in group.items"
                :key="skill"
                class="skill-chip"
                :class="{ 'skill-chip--core': coreSkills.includes(skill) }"
              >{{ skill }}</li>
            </ul>
          </div>

          <p class="toolkit-other"><span>Learning, on Taskco:</span> {{ learningSkills.join(', ') }}</p>
          <p class="toolkit-other"><span>Also familiar with:</span> {{ otherSkills.join(', ') }}</p>
        </div>
      </div>
    </section>
</template>

<script lang="ts" setup>
  import { skillGroups, coreSkills, learningSkills, otherSkills } from '../lib/library.ts'
</script>

<script lang="ts">
    export default {
        name: "About"
    }
</script>

<style scoped lang="scss">
  .about {
    background: $bg;

    // Center the heading and grid like the other sections on wide screens.
    > * {
      max-width: 1312px;
      margin-inline: auto;
    }
  }

  .about-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 5rem;
    align-items: flex-start;

    @include mobile {
      gap: 3rem;
    }
  }

  // Bio and toolkit share the row evenly (same grow + basis), stacking on narrow screens.
  .about-text {
    flex: 1 1 400px;
    min-width: 0;
    font-size: 0.94rem;
    line-height: 1.9;
    color: $subtle;
    font-weight: 300;

    p + p {
      margin-top: 1.2rem;
    }

    strong {
      color: $text;
      font-weight: 400;
    }
  }

  // ── Toolkit: one row per group, label left + chips right ──
  .toolkit {
    flex: 1 1 400px;
    min-width: 0;
  }

  .toolkit-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.75rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(#fff, 0.08);

    .section-label {
      margin-bottom: 0;
    }
  }

  .toolkit-legend {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.7rem;
    letter-spacing: 0.06em;
    color: $subtle;
  }

  .toolkit-legend-swatch {
    width: 8px;
    height: 8px;
    border-radius: 2px;
    border: 1px solid $accent;
    background: rgba($accent, 0.07);
  }

  .toolkit-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
    padding: 1.25rem 0;
    border-bottom: 1px solid rgba(#fff, 0.08);
  }

  .toolkit-label {
    flex: 0 0 150px;
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    padding-top: 6px;
    @include uppercase-label(0.7rem, 0.15em);
    font-weight: 400;
    color: $text;

    @include mobile {
      flex-basis: 100%;
      padding-top: 0;
    }
  }

  .toolkit-num {
    font-size: 0.65rem;
    letter-spacing: 0.12em;
    color: $accent;
    opacity: 0.7;
  }

  .toolkit-chips {
    flex: 1 1 280px;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
  }

  // Secondary skills: small, but real readable text.
  .toolkit-other {
    padding-top: 1.25rem;

    & + & {
      padding-top: 0.5rem;
    }
    font-size: 0.75rem;
    line-height: 1.8;
    color: $subtle;

    span {
      color: $text;
    }
  }

  .skill-chip {
    padding: 6px 12px;
    background: $bg3;
    border: 1px solid rgba(#fff, 0.09);
    border-radius: 4px;
    font-size: 0.78rem;
    letter-spacing: 0.04em;
    color: $subtle;
    white-space: nowrap;
    transition: border-color 0.2s, color 0.2s;

    &:hover {
      border-color: rgba($accent, 0.3);
      color: $text;
    }

    &--core {
      border-color: $accent;
      background: rgba($accent, 0.07);
      color: $accent;

      &:hover {
        color: $accent;
      }
    }
  }
</style>
