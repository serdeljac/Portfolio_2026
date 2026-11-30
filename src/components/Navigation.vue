<template>
    <nav>
      <a class="nav-logo" href="/" aria-label="stjepanerdeljac.com, back to top" @click.prevent="scrollToTop"><span>//</span> <span class="nav-logo-full">stjepanerdeljac.com</span><span class="nav-logo-short" aria-hidden="true">SE</span></a>
      <ul class="nav-links">
        <li><a href="#projects">Projects</a></li>
        <li><a href="#about">About</a></li>
        <li><a :href="resumeUrl" target="_blank" rel="noopener">Résumé</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
</template>

<script lang="ts" setup>
    import { resumeUrl } from '../lib/library.ts'
</script>

<script lang="ts">
    export default {
        name: "Navigation Bar",
        methods: {
            // The logo links to "/" for crawlers; on the page itself it just scrolls back up.
            scrollToTop() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    }
</script>

<style scoped lang="scss">
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    padding: 1.5rem $gutter;
    display: flex;
    align-items: center;
    justify-content: space-between;
    backdrop-filter: blur(12px);
    background: rgba($bg, 0.6);
    border-bottom: 1px solid $border;

    @include mobile {
      padding: 1.2rem $gutter-mobile;
    }
  }

  .nav-logo {
    font-family: $font-display;
    font-weight: 800;
    font-size: 1.1rem;
    letter-spacing: -0.02em;
    color: $text;
    text-decoration: none;

    span:first-child {
      color: $accent;
    }
  }

  // Phones get a short logo, so the links fit beside it.
  .nav-logo-short {
    display: none;
  }

  @include mobile {
    .nav-logo-full {
      display: none;
    }

    .nav-logo-short {
      display: inline;
    }
  }

  .nav-links {
    display: flex;
    gap: 2.5rem;
    list-style: none;

    @include mobile {
      gap: 1rem;
    }

    a {
      font-size: 0.78rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: $muted;
      text-decoration: none;
      transition: color 0.2s;

      @include mobile {
        font-size: 0.7rem;
        letter-spacing: 0.02em;
      }

      &:hover {
        color: $accent;
      }
    }
  }
</style>