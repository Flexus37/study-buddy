<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const navItems = [
  { label: 'Функции', href: '#features' },
  { label: 'Преимущества', href: '#benefits' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Скачать', href: '#download' }
]

const features = [
  {
    icon: '01',
    title: 'Планирование по приоритету',
    lead: 'Разделяйте задачи на срочные, важные и учебные привычки.',
    details:
      'StudyBuddy помогает быстро собрать список дел на день, выделить дедлайны и понять, с чего начать подготовку к парам, экзаменам или проектам.',
    result: 'Минус хаос в расписании'
  },
  {
    icon: '02',
    title: 'Уведомления и напоминания',
    lead: 'Получайте мягкие напоминания до дедлайна, а не после него.',
    details:
      'Настройте напоминания для контрольных точек: начать конспект, отправить лабораторную, повторить материал или подготовиться к защите.',
    result: 'Дедлайны видны заранее'
  },
  {
    icon: '03',
    title: 'Визуализация прогресса',
    lead: 'Видите, сколько уже сделано и что осталось закрыть.',
    details:
      'Прогресс отображается через статусы, цветовые метки и недельную статистику, поэтому учебная нагрузка становится понятной и менее напряженной.',
    result: 'Больше мотивации'
  },
  {
    icon: '04',
    title: 'Совместная работа',
    lead: 'Планируйте групповые проекты и распределяйте роли.',
    details:
      'Для командных заданий можно создать общий список задач, назначить ответственных и следить, чтобы подготовка шла без путаницы.',
    result: 'Команда понимает роли'
  }
]

const benefits = [
  {
    title: 'Экономия времени',
    metric: '25 мин',
    text: 'Быстрый план на день помогает не держать все дедлайны в голове.'
  },
  {
    title: 'Простота использования',
    metric: '3 шага',
    text: 'Добавить задачу, выбрать срок, отметить прогресс. Без перегруженных экранов.'
  },
  {
    title: 'Повышение мотивации',
    metric: '+38%',
    text: 'Серии выполненных задач и визуальные отметки поддерживают регулярность.'
  },
  {
    title: 'Контроль прогресса',
    metric: '1 экран',
    text: 'Нагрузка по предметам видна сразу, поэтому легче распределять силы.'
  }
]

const reviews = [
  {
    name: 'Алина, 2 курс',
    text: 'Раньше дедлайны жили в разных чатах. Сейчас я вижу все задачи на неделю и успеваю закрывать лабораторные заранее.',
    tag: 'бакалавриат',
    result: 'Закрыла 9 из 10 задач недели'
  },
  {
    name: 'Марк, магистратура',
    text: 'Очень помогает разбивать большие проекты на понятные шаги. Особенно перед сессией, когда задач становится слишком много.',
    tag: 'магистратура',
    result: 'Собрал план подготовки к сессии'
  },
  {
    name: 'Дина, аспирантура',
    text: 'Мне нравится прогресс по неделе: сразу видно, где перегруз, а где можно спокойно перенести задачу.',
    tag: 'аспирантура',
    result: 'Снизила перегруз по дедлайнам'
  }
]

const faqs = [
  {
    question: 'Можно ли пользоваться StudyBuddy с ноутбука?',
    answer: 'Да. Лендинг ориентирован на скачивание приложения, а продуктовая логика подходит и для веб-версии: задачи, дедлайны и прогресс синхронизируются между устройствами.'
  },
  {
    question: 'Подойдет ли приложение для групповых проектов?',
    answer: 'Да. В карточках проекта можно распределять задачи, назначать ответственных и отслеживать общий прогресс подготовки.'
  },
  {
    question: 'Что произойдет после отправки формы?',
    answer: 'Форма проверяет имя, email и согласие без перезагрузки страницы. После успешной отправки появляется сообщение с дальнейшим шагом.'
  }
]

const partners = ['ИТМО', 'ВШЭ', 'МФТИ', 'УрФУ']
const downloadOptions = ['iOS beta', 'Android beta', 'Web preview']

const isMenuOpen = ref(false)
const activeFeature = ref(0)
const activeFaq = ref(0)
const modalContent = ref(null)
const isScrolled = ref(false)
const activeSection = ref('top')
const scrollProgress = ref(0)
const form = ref({ name: '', email: '', education: '', consent: false })
const errors = ref({})
const successMessage = ref('')

const completion = computed(() => 75)

function handleScroll() {
  const scrollTop = window.scrollY
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  isScrolled.value = scrollTop > 8
  scrollProgress.value = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0

  const sections = ['features', 'benefits', 'reviews', 'download']
  let current = ''

  for (const id of sections) {
    const element = document.getElementById(id)
    if (element && element.getBoundingClientRect().top <= 150) {
      current = id
    }
  }

  activeSection.value = current || 'top'
}

function closeMenu() {
  isMenuOpen.value = false
}

function scrollToSection(href) {
  closeMenu()
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function openModal(content) {
  modalContent.value = content
  document.body.classList.add('is-locked')
}

function openDownloadModal() {
  closeMenu()
  openModal({
    title: 'Скачать StudyBuddy',
    text:
      'Выберите удобный вариант доступа. Сейчас доступна демонстрационная версия лендинга, поэтому кнопки показывают сценарий скачивания без перехода на внешние страницы.',
    download: true
  })
}

function closeModal() {
  modalContent.value = null
  document.body.classList.remove('is-locked')
}

function validateForm() {
  const nextErrors = {}
  const trimmedName = form.value.name.trim()
  const trimmedEmail = form.value.email.trim()
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (trimmedName.length < 2) {
    nextErrors.name = 'Введите имя минимум из 2 символов'
  }

  if (!emailPattern.test(trimmedEmail)) {
    nextErrors.email = 'Введите корректный email'
  }

  if (!form.value.consent) {
    nextErrors.consent = 'Подтвердите согласие на обработку заявки'
  }

  errors.value = nextErrors
  return Object.keys(nextErrors).length === 0
}

function submitForm() {
  successMessage.value = ''

  if (!validateForm()) {
    return
  }

  const education = form.value.education ? ` (${form.value.education})` : ''
  successMessage.value = `${form.value.name.trim()}${education}, доступ оформлен. Проверьте почту для следующего шага.`
  form.value = { name: '', email: '', education: '', consent: false }
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeModal()
    closeMenu()
  }
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  document.body.classList.remove('is-locked')
})
</script>

<template>
  <div class="page-shell">
    <header class="site-header" :class="{ 'site-header--scrolled': isScrolled }">
      <div class="scroll-meter" :style="{ width: `${scrollProgress}%` }"></div>
      <a class="brand" href="#top" aria-label="StudyBuddy" @click.prevent="scrollToSection('#top')">
        <span class="brand__mark">S</span>
        <span class="brand__text">StudyBuddy</span>
      </a>

      <button
        class="menu-button"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-label="Открыть меню"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="main-nav" :class="{ 'main-nav--open': isMenuOpen }" aria-label="Основная навигация">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          :class="{ 'is-active': activeSection === item.href.slice(1) }"
          @click.prevent="scrollToSection(item.href)"
        >
          {{ item.label }}
        </a>
        <button class="nav-cta" type="button" @click="openDownloadModal">Скачать приложение</button>
      </nav>
    </header>

    <main id="top">
      <section class="hero section">
        <div class="hero__content reveal">
          <p class="eyebrow">Учебные задачи без хаоса</p>
          <h1>Планируй учебу легко с StudyBuddy</h1>
          <p class="hero__lead">
            Контролируйте задачи, дедлайны и прогресс в одном приложении. План на день собирается за минуту, а важные сроки больше не теряются в чатах.
          </p>
          <div class="hero__actions">
            <a class="button button--primary" href="#download" @click.prevent="scrollToSection('#download')">
              Скачать сейчас
            </a>
            <button class="button button--ghost" type="button" @click="openModal(features[0])">
              Как это работает
            </button>
          </div>
          <div class="hero__stats" aria-label="Показатели StudyBuddy">
            <span><strong>12</strong> задач на неделю</span>
            <span><strong>{{ completion }}%</strong> прогресс</span>
            <span><strong>3</strong> дедлайна сегодня</span>
          </div>
        </div>

        <div class="phone-stage reveal reveal--late" aria-label="Иллюстрация приложения StudyBuddy">
          <div class="phone-glow"></div>
          <div class="phone">
            <div class="phone__speaker"></div>
            <div class="app-topbar">
              <span>StudyBuddy</span>
              <b>Неделя 7</b>
            </div>
            <div class="app-card app-card--top">
              <span>Сегодня</span>
              <strong>Фокус: курсовая</strong>
              <small>2 важных дела до 18:00</small>
            </div>
            <div class="progress-ring">
              <span>{{ completion }}%</span>
            </div>
            <div class="task-list">
              <div class="task task--hot">
                <span></span>
                <p>Сдать лабораторную</p>
                <b>18:00</b>
              </div>
              <div class="task task--calm">
                <span></span>
                <p>Повторить лекции</p>
                <b>20 мин</b>
              </div>
              <div class="task task--fresh">
                <span></span>
                <p>Созвон команды</p>
                <b>завтра</b>
              </div>
            </div>
            <div class="app-tabbar">
              <span class="is-current">План</span>
              <span>Дедлайны</span>
              <span>Прогресс</span>
            </div>
          </div>
        </div>
      </section>

      <section id="features" class="section section--soft">
        <div class="section-heading reveal">
          <p class="eyebrow">Основные функции</p>
          <h2>Все, что нужно для спокойной учебной недели</h2>
          <p>Быстро планируйте задачи, отслеживайте сроки и держите учебную нагрузку под контролем.</p>
        </div>

        <div class="features-grid">
          <article v-for="(feature, index) in features" :key="feature.title" class="feature-card reveal">
            <button
              class="feature-card__button"
              type="button"
              :aria-expanded="activeFeature === index"
              @click="activeFeature = activeFeature === index ? -1 : index"
            >
              <span class="feature-card__icon">{{ feature.icon }}</span>
              <span>
                <strong>{{ feature.title }}</strong>
                <small>{{ feature.lead }}</small>
              </span>
              <b>{{ activeFeature === index ? '−' : '+' }}</b>
            </button>
            <div v-show="activeFeature === index" class="feature-card__details">
              <p>{{ feature.details }}</p>
              <div class="feature-result">{{ feature.result }}</div>
              <button type="button" @click="openModal(feature)">Подробнее</button>
            </div>
          </article>
        </div>
      </section>

      <section id="benefits" class="section benefits-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Преимущества</p>
          <h2>Меньше стресса, больше понятного прогресса</h2>
        </div>

        <div class="benefits-grid">
          <article v-for="benefit in benefits" :key="benefit.title" class="benefit-card reveal">
            <span>{{ benefit.metric }}</span>
            <h3>{{ benefit.title }}</h3>
            <p>{{ benefit.text }}</p>
          </article>
        </div>
      </section>

      <section id="reviews" class="section section--ink">
        <div class="section-heading section-heading--light reveal">
          <p class="eyebrow">Социальное доказательство</p>
          <h2>Студенты уже планируют учебу спокойнее</h2>
        </div>

        <div class="reviews-grid">
          <article v-for="review in reviews" :key="review.name" class="review-card reveal">
            <span>{{ review.tag }}</span>
            <p>“{{ review.text }}”</p>
            <em>{{ review.result }}</em>
            <button type="button" @click="openModal(review)">Читать отзыв</button>
            <strong>{{ review.name }}</strong>
          </article>
        </div>

        <div class="partner-strip reveal" aria-label="Партнерские вузы">
          <span v-for="partner in partners" :key="partner">{{ partner }}</span>
        </div>
      </section>

      <section class="section faq-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Вопросы</p>
          <h2>Коротко о сценариях использования</h2>
        </div>
        <div class="faq-list">
          <article v-for="(item, index) in faqs" :key="item.question" class="faq-item reveal">
            <button type="button" :aria-expanded="activeFaq === index" @click="activeFaq = activeFaq === index ? -1 : index">
              <span>{{ item.question }}</span>
              <b>{{ activeFaq === index ? '−' : '+' }}</b>
            </button>
            <p v-show="activeFaq === index">{{ item.answer }}</p>
          </article>
        </div>
      </section>

      <section id="download" class="section signup-section">
        <div class="signup-copy reveal">
          <p class="eyebrow">Получить доступ</p>
          <h2>Скачайте приложение и начните планировать уже сегодня</h2>
          <p>
            Оставьте имя и email. Мы покажем ранний доступ и пришлем ссылку на установку StudyBuddy.
          </p>
          <div class="signup-notes">
            <span>Без оплаты</span>
            <span>Ответ на email</span>
            <span>Демо-доступ</span>
          </div>
        </div>

        <form class="signup-form reveal" novalidate @submit.prevent="submitForm">
          <label>
            <span>Имя</span>
            <input
              v-model="form.name"
              type="text"
              name="name"
              placeholder="Например, Антон"
              :aria-invalid="Boolean(errors.name)"
              @input="errors.name = ''"
            />
            <small v-if="errors.name">{{ errors.name }}</small>
          </label>

          <label>
            <span>Email</span>
            <input
              v-model="form.email"
              type="email"
              name="email"
              placeholder="student@mail.ru"
              :aria-invalid="Boolean(errors.email)"
              @input="errors.email = ''"
            />
            <small v-if="errors.email">{{ errors.email }}</small>
          </label>

          <label>
            <span>Статус</span>
            <select v-model="form.education" name="education">
              <option value="">Выберите, если хотите</option>
              <option>бакалавриат</option>
              <option>магистратура</option>
              <option>аспирантура</option>
            </select>
          </label>

          <label class="checkbox-field">
            <input v-model="form.consent" type="checkbox" @change="errors.consent = ''" />
            <span>Согласен получить письмо с доступом и обработкой заявки</span>
          </label>
          <small v-if="errors.consent" class="field-error">{{ errors.consent }}</small>

          <button class="button button--primary" type="submit">Получить доступ</button>
          <p v-if="successMessage" class="form-success" role="status">{{ successMessage }}</p>
        </form>
      </section>

      <section class="final-cta section">
        <div class="final-cta__icon" aria-hidden="true">S</div>
        <h2>Скачать приложение и начни планировать</h2>
        <p>StudyBuddy помогает держать учебу, дедлайны и прогресс в одном понятном ритме.</p>
        <div class="final-cta__actions">
          <button class="button button--dark" type="button" @click="openDownloadModal">Скачать приложение</button>
          <a class="button button--light" href="#features" @click.prevent="scrollToSection('#features')">Посмотреть функции</a>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <p>© 2026 StudyBuddy</p>
      <div>
        <a href="#top" @click.prevent="scrollToSection('#top')">VK</a>
        <a href="#top" @click.prevent="scrollToSection('#top')">Telegram</a>
        <button
          type="button"
          @click="openModal({
            title: 'Политика конфиденциальности',
            text: 'StudyBuddy использует данные формы только для связи по раннему доступу. Данные не передаются третьим лицам и могут быть удалены по запросу пользователя.'
          })"
        >
          Политика конфиденциальности
        </button>
      </div>
    </footer>

    <button
      v-show="isScrolled"
      class="back-to-top"
      type="button"
      aria-label="Вернуться наверх"
      @click="scrollToSection('#top')"
    >
      ↑
    </button>

    <div v-if="modalContent" class="modal" role="dialog" aria-modal="true" @click.self="closeModal">
      <div class="modal__panel">
        <button class="modal__close" type="button" aria-label="Закрыть окно" @click="closeModal">×</button>
        <p class="eyebrow">StudyBuddy</p>
        <h2>{{ modalContent.title || modalContent.name }}</h2>
        <p>{{ modalContent.details || modalContent.text }}</p>
        <div v-if="modalContent.result" class="modal__result">{{ modalContent.result }}</div>
        <div v-if="modalContent.download" class="download-options">
          <button v-for="option in downloadOptions" :key="option" type="button">
            {{ option }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
