import { ref } from 'vue'

export function useModal() {
  const modalContent = ref(null)

  function lockPage() {
    document.body.classList.add('is-locked')
  }

  function unlockPage() {
    document.body.classList.remove('is-locked')
  }

  function openModal(content) {
    modalContent.value = content
    lockPage()
  }

  function openDownloadModal() {
    openModal({
      title: 'Скачать StudyBuddy',
      text:
        'Выберите удобный вариант доступа. Сейчас доступна демонстрационная версия лендинга, поэтому кнопки показывают сценарий скачивания без перехода на внешние страницы.',
      download: true
    })
  }

  function closeModal() {
    modalContent.value = null
    unlockPage()
  }

  return {
    modalContent,
    openModal,
    openDownloadModal,
    closeModal
  }
}
