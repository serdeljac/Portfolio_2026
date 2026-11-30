<template>
    <section id="projects" class="projects">
      <div class="reveal">
        <p class="section-label">// 01 — Projects</p>
        <h2 class="section-title">Things I've Built</h2>
        <div class="section-divider"></div>
      </div>

      <!-- Featured project -->
      <article class="featured reveal">
        <div class="featured-body">
          <p class="project-kicker">{{ featuredProject.kicker }}</p>
          <h3 class="featured-title">{{ featuredProject.title }}</h3>
          <p class="project-desc">{{ featuredProject.desc }}</p>

          <ul class="project-points">
            <li v-for="point in featuredProject.points" :key="point">{{ point }}</li>
          </ul>

          <ul class="project-tags">
            <li class="tag" v-for="tag in featuredProject.tags" :key="tag">{{ tag }}</li>
          </ul>

          <div class="featured-links">
            <a
              v-for="(link, i) in featuredProject.links"
              :key="link.url"
              :href="link.url"
              :class="i === 0 ? 'btn-primary' : 'btn-ghost'"
              target="_blank"
              rel="noopener"
            >{{ link.label }}<span class="visually-hidden"> ({{ featuredProject.title }})</span></a>
          </div>
        </div>

        <div class="featured-media">
          <a
            v-for="image in featuredProject.images"
            :key="image.src"
            :href="featuredProject.links[0]?.url"
            target="_blank"
            rel="noopener"
          >
            <img :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" loading="lazy" />
          </a>
        </div>

        <dl class="featured-stats">
          <div v-for="stat in featuredProject.stats" :key="stat.label">
            <dt>{{ stat.label }}</dt>
            <dd>{{ stat.value }}</dd>
          </div>
        </dl>
      </article>

      <!-- Other projects -->
      <div class="project-grid reveal">
        <article class="project-card" v-for="project in otherProjects" :key="project.title">
          <p class="project-kicker">{{ project.kicker }}</p>
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-desc">{{ project.desc }}</p>
          <ul class="project-points">
            <li v-for="point in project.points" :key="point">{{ point }}</li>
          </ul>
          <ul class="project-tags">
            <li class="tag" v-for="tag in project.tags" :key="tag">{{ tag }}</li>
          </ul>
          <div v-if="project.links.length" class="project-links">
            <a v-for="link in project.links" :key="link.url" :href="link.url" class="project-link" target="_blank" rel="noopener">
              {{ link.label }}<span class="visually-hidden"> ({{ project.title }})</span>
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M2 10L10 2M5 2h5v5"/>
              </svg>
            </a>
          </div>
        </article>
      </div>

      <p class="project-earlier reveal">
        {{ earlierProject.text }}
        <a :href="earlierProject.url" target="_blank" rel="noopener">Source code<span class="visually-hidden"> (CrossEdge)</span></a>
      </p>
    </section>
</template>

<script lang="ts" setup>
    import { featuredProject, otherProjects, earlierProject } from '../lib/library.ts'
</script>

<script lang="ts">
    export default {
        name: "Projects"
    }
</script>

<style scoped lang="scss">
  .projects {
    background: $bg2;

    > * {
      max-width: 1312px;
      margin-inline: auto;
    }
  }

  .section-divider {
    margin-bottom: 3rem;
  }

  // ── Featured project: text left, screenshots right, numbers underneath ──
  .featured {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2.5rem;
    padding: 2.5rem;
    background: $bg;
    border: 1px solid rgba($accent, 0.25);
    border-radius: 8px;

    @media (max-width: 1000px) {
      grid-template-columns: minmax(0, 1fr);
    }

    @include mobile {
      padding: 1.5rem;
      gap: 2rem;
    }
  }

  .featured-title {
    font-family: $font-display;
    font-size: clamp(1.7rem, 3vw, 2.4rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.1;
    margin-bottom: 1rem;
  }

  .featured-media {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    a {
      display: block;
      border: 1px solid $border;
      border-radius: 6px;
      overflow: hidden;
      transition: border-color 0.2s;

      &:hover {
        border-color: rgba($accent, 0.5);
      }
    }

    img {
      display: block;
      width: 100%;
      height: auto;
    }
  }

  .featured-links {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .btn-primary {
    @include button-base;
    background: $accent;
    color: #060a09;
    border: 1px solid $accent;
    transition: transform 0.2s, box-shadow 0.2s;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba($accent, 0.2);
    }
  }

  .btn-ghost {
    @include button-base;
    color: $text;
    border: 1px solid rgba(#fff, 0.2);
    transition: border-color 0.2s, color 0.2s;

    &:hover {
      border-color: $accent;
      color: $accent;
    }
  }

  .featured-stats {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(#fff, 0.08);

    @include mobile {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    // The label comes first in the markup (dt, dd); the number is shown on top.
    > div {
      display: flex;
      flex-direction: column-reverse;
      justify-content: flex-end;
      gap: 0.35rem;
    }

    dd {
      font-family: $font-display;
      font-size: 1.7rem;
      font-weight: 700;
      line-height: 1.1;
      color: $accent;
    }

    dt {
      font-size: 0.78rem;
      line-height: 1.6;
      color: $subtle;
    }
  }

  // ── Other projects ──
  .project-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;

    @include mobile {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .project-card {
    display: flex;
    flex-direction: column;
    background: $bg;
    border: 1px solid $border;
    border-radius: 8px;
    padding: 2rem;
    transition: border-color 0.3s;

    &:hover {
      border-color: rgba($accent, 0.2);
    }

    @include mobile {
      padding: 1.5rem;
    }
  }

  .project-title {
    font-family: $font-display;
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    margin-bottom: 0.75rem;
  }

  .project-earlier {
    margin-top: 1.5rem;
    font-size: 0.84rem;
    line-height: 1.7;
    color: $subtle;

    a {
      color: $accent2;

      &:hover {
        color: $accent;
      }
    }
  }

  // ── Shared pieces ──
  .project-kicker {
    @include uppercase-label(0.7rem, 0.12em);
    color: $accent;
    margin-bottom: 0.8rem;
  }

  .project-desc {
    font-size: 0.88rem;
    line-height: 1.75;
    color: $subtle;
    margin-bottom: 1.25rem;
  }

  .project-points {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    margin-bottom: 1.5rem;

    li {
      position: relative;
      padding-left: 1.1rem;
      font-size: 0.84rem;
      line-height: 1.65;
      color: $subtle;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.65em;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: $accent;
      }
    }
  }

  .project-tags {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: auto;
    margin-bottom: 1.5rem;
  }

  .tag {
    font-size: 0.7rem;
    letter-spacing: 0.04em;
    padding: 0.25rem 0.65rem;
    border: 1px solid rgba(#fff, 0.14);
    border-radius: 2rem;
    color: $subtle;
  }

  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
  }

  .project-link {
    @include uppercase-label(0.75rem, 0.08em);
    color: $accent2;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 0.3rem;
    transition: color 0.2s;

    &:hover {
      color: $accent;
    }

    svg {
      width: 12px;
      height: 12px;
    }
  }
</style>
