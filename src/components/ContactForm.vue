<template>
  <div id="contact-form" class="contact-form-wrapper">
    <q-card flat bordered class="contact-form-card">
      <q-card-section>
        <h3 class="form-title">{{ $t('form.title') }}</h3>

        <q-form ref="formRef" class="q-gutter-md" @submit="onSubmit">
          <q-input
            v-model="formData.name"
            :label="$t('form.name')"
            :rules="[(val) => !!val || $t('form.nameRequired')]"
            outlined
            dense
            :disable="isSubmitting"
          />

          <q-input
            v-model="formData.email"
            type="email"
            :label="$t('form.email')"
            :rules="[
              (val) => !!val || $t('form.emailRequired'),
              (val) => /.+@.+\..+/.test(val) || $t('form.emailInvalid')
            ]"
            outlined
            dense
            :disable="isSubmitting"
          />

          <q-input
            v-model="formData.message"
            type="textarea"
            :label="$t('form.message')"
            :rules="[(val) => !!val || $t('form.messageRequired')]"
            outlined
            rows="5"
            :disable="isSubmitting"
          />

          <div>
            <q-btn
              type="submit"
              :label="$t('form.submit')"
              :loading="isSubmitting"
              :disable="isSubmitting"
              icon-right="send"
              unelevated
              no-caps
              class="full-width"
            />
          </div>
        </q-form>

        <p v-if="result" class="form-result" :class="`form-result--${result}`" role="status">
          {{ result === 'success' ? $t('form.success') : $t('form.error') }}
        </p>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  formspreeId: { type: String, required: true }
})

const formRef = ref(null)
const formData = ref({ name: '', email: '', message: '' })
const isSubmitting = ref(false)
const result = ref('') // '' | success | error

const onSubmit = async () => {
  isSubmitting.value = true
  result.value = ''
  try {
    const response = await fetch(`https://formspree.io/f/${props.formspreeId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(formData.value)
    })
    if (!response.ok) throw new Error(`Formspree ${response.status}`)
    result.value = 'success'
    formData.value = { name: '', email: '', message: '' }
    // 清空後重置驗證，避免空欄位立刻顯示錯誤
    setTimeout(() => formRef.value?.resetValidation(), 0)
  } catch {
    result.value = 'error'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.contact-form-wrapper {
  width: 100%;
}

.contact-form-card {
  color: var(--text-primary);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  box-shadow: none;

  .q-card__section {
    padding: var(--space-4);
  }

  .form-title {
    margin: 0 0 var(--space-3);
    font-size: 20px;
    font-weight: 700;
    color: var(--text-primary);
  }

  .form-result {
    margin: var(--space-2) 0 0;
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius);
  }

  .form-result--success {
    color: var(--brand-emerald);
    background: var(--brand-emerald-soft);
  }

  .form-result--error {
    color: var(--text-primary);
    border: 1px solid var(--border-gold);
  }

  :deep(.q-field__control) {
    background: var(--bg-surface-elevated);
    border-radius: var(--radius);
  }

  :deep(.q-field--outlined .q-field__control:before) {
    border-color: var(--border-subtle);
    border-radius: var(--radius);
  }

  :deep(.q-field--outlined.q-field--focused .q-field__control:after) {
    border-color: var(--brand-emerald);
    border-width: 1px;
    box-shadow: 0 0 0 3px var(--brand-emerald-soft);
    border-radius: var(--radius);
  }

  :deep(.q-field__label) {
    color: var(--text-secondary);
  }

  :deep(.q-field__native),
  :deep(.q-field__input),
  :deep(.q-field__prepend .q-icon),
  :deep(.q-field__append .q-icon),
  :deep(.q-select__dropdown-icon) {
    color: var(--text-primary) !important;
  }

  :deep(.q-field__bottom),
  :deep(.q-field__messages),
  :deep(.q-field__counter) {
    color: var(--text-secondary);
  }

  :deep(.q-btn[type='submit']) {
    color: var(--on-brand) !important;
    background: var(--gradient-prosperity) !important;
    border-radius: var(--radius);
  }
}

@media (max-width: 767px) {
  .contact-form-card .q-card__section {
    padding: var(--space-2);
  }
}
</style>
