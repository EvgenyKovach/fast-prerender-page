<script setup>
import { ref } from 'vue'
import lendLogo from '../assets/images/lend_logo.svg'

// TODO: replace with real auth state from store/api.
const isAuthorized = ref(false)
</script>

<template>
  <header class="l-header">
    <div class="landing__container">
      <div class="l-header__inner">
        <a class="l-header__logo" href="/" aria-label="EGE FLEX">
          <img :src="lendLogo" alt="EGE FLEX" width="72" height="34" />
        </a>

        <nav class="l-header__nav" aria-label="Главная навигация">
          <a class="l-header__link" href="/market">Курсы</a>
          <a class="l-header__link" href="#reviews">Отзывы</a>
          <a class="l-header__link" href="#teachers">Преподаватели</a>
          <a class="l-header__link l-header__link--accent" href="/open_tasks_bank">Банк заданий</a>
        </nav>

        <div class="l-header__actions">
          <template v-if="!isAuthorized">
            <a class="l-header__btn l-header__btn--ghost" href="#auth">Вход</a>
            <a class="l-header__btn l-header__btn--primary" href="https://t.me/FlexSchoolBot?start=obshiypl" target="_blank" rel="noopener">Бесплатные материалы</a>
          </template>
          <a v-else class="l-header__btn l-header__btn--ghost" href="/platform">Личный кабинет</a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.l-header {
  position: relative;
  z-index: 30;
  background: #fff;
  border-bottom: 1px solid #e6e8ec;
}

.l-header__inner {
  min-height: 72px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 28px;
}

.l-header__logo {
  display: inline-flex;
  align-items: center;
  line-height: 1;
}

.l-header__nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
}

.l-header__link {
  color: #2e2f33;
  text-decoration: none;
  font-size: 13px;
  line-height: 1;
  transition: opacity 0.2s ease;
}

.l-header__link:hover {
  opacity: 0.65;
}

.l-header__link--accent {
  font-weight: 700;
}

.l-header__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.l-header__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.l-header__btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.l-header__btn--ghost {
  color: #2e2f33;
  border: 1px solid #d9dde4;
  background: #fff;
}

.l-header__btn--primary {
  color: #fff;
  border: 1px solid transparent;
  background: linear-gradient(135deg, #8f78ff 0%, #bd7eff 100%);
}

@media (max-width: 1100px) {
  .l-header__nav {
    gap: 14px;
  }

  .l-header__link {
    font-size: 12px;
  }
}

@media (max-width: 920px) {
  .l-header__inner {
    grid-template-columns: 1fr auto;
    gap: 12px;
    min-height: 64px;
  }

  .l-header__nav {
    display: none;
  }

  .l-header__actions {
    justify-content: flex-end;
  }
}
</style>
