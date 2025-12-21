import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import CpfDecipher from '../components/CpfDecipher.vue';
import { createI18n } from 'vue-i18n';
import en from '../locales/en.json';
import ptBR from '../locales/pt-BR.json';
import { vMaska } from 'maska/vue';

const i18n = createI18n({
  locale: 'en',
  legacy: false,
  globalInjection: true,
  messages: {
    en,
    'pt-BR': ptBR,
  },
});

describe('CpfDecipher', () => {
  const mountComponent = () => mount(CpfDecipher, {
    global: {
      plugins: [i18n],
      directives: {
        maska: vMaska,
      },
    },
  });

  it('renders correctly', () => {
    const wrapper = mountComponent();
    expect(wrapper.find('h2').text()).toBe(i18n.global.t('cpfDecipher'));
  });

  it('deciphers a valid CPF with one missing confirmation digit', async () => {
    const wrapper = mountComponent();
    const input = wrapper.find('input[type="text"]');
    // A CPF with the last confirmation digit missing (10 digits input)
    await input.setValue('111444777-3');
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.mt-6 p').text()).toBe(i18n.global.t('missingDigitIs', { missingDigit: '5' }));
    expect(wrapper.find('.mt-6').classes()).toContain('bg-primary-container');
  });

  it('deciphers a valid CPF with two missing confirmation digits', async () => {
    const wrapper = mountComponent();
    const input = wrapper.find('input[type="text"]');
    // A CPF with the last two confirmation digits missing (9 digits input)
    await input.setValue('111444777');
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.mt-6 p').text()).toBe(i18n.global.t('missingDigitsAre', { missingDigits: '35' }));
    expect(wrapper.find('.mt-6').classes()).toContain('bg-primary-container');
  });

  it('shows that a complete CPF is valid', async () => {
    const wrapper = mountComponent();
    const input = wrapper.find('input[type="text"]');
    // A complete and valid CPF (11 digits input)
    await input.setValue('111.444.777-35');
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.mt-6 p').text()).toBe(i18n.global.t('cpfAlreadyValid'));
    expect(wrapper.find('.mt-6').classes()).toContain('bg-primary-container');
  });

  it('shows an error for an invalid complete CPF', async () => {
    const wrapper = mountComponent();
    const input = wrapper.find('input[type="text"]');
    // A complete but invalid CPF (11 digits input)
    await input.setValue('111.111.111-11'); // Invalid CPF
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.mt-6 p').text()).toBe(i18n.global.t('invalidCpf'));
    expect(wrapper.find('.mt-6').classes()).toContain('bg-error-container');
  });
});
