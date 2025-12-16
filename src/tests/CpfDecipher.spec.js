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

  it('deciphers a valid CPF with a missing digit', async () => {
    const wrapper = mountComponent();
    
    // Mock the validation method to return true only for the expected correct CPF
    wrapper.vm.validateCpf = vi.fn((cpf) => cpf === '12345678909');

    const input = wrapper.find('input[type="text"]');
    await input.setValue('123456789 9');
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    
    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('missingDigitIs', { missingDigit: 0 }));
  });

  it('shows an error for invalid CPF length', async () => {
    const wrapper = mountComponent();
    const input = wrapper.find('input[type="text"]');
    
    await input.setValue('123.456.78-90'); // No space
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('provideOneBlankSpace'));

    await input.setValue('123 45 7890'); // two spaces
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('provideOneBlankSpace'));
    
    await input.setValue('123.456.78-9 '); // not enough digits
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('invalidCpfLength'));
  });
  
  it('shows an error when the missing digit cannot be determined', async () => {
    const wrapper = mountComponent();
    // Mock validateCpf to always return false
    wrapper.vm.validateCpf = vi.fn(() => false);

    const input = wrapper.find('input[type="text"]');
    await input.setValue('111.111.111- 1');
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');

    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('couldNotDetermineMissingDigitCpf'));
  });
});
