import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import CnpjDecipher from '../components/CnpjDecipher.vue';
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

describe('CnpjDecipher', () => {
  const mountComponent = () => mount(CnpjDecipher, {
    global: {
      plugins: [i18n],
      directives: {
        maska: vMaska,
      },
    },
  });

  it('renders correctly', () => {
    const wrapper = mountComponent();
    expect(wrapper.find('h2').text()).toBe(i18n.global.t('cnpjDecipher'));
  });

  it('deciphers a valid CNPJ with a missing digit', async () => {
    const wrapper = mountComponent();
    
    // Mock the validation method to return true only for the expected correct CNPJ
    wrapper.vm.validateCnpj = vi.fn((cnpj) => cnpj === '55555555000146');

    const input = wrapper.find('input[type="text"]');
    await input.setValue('55.555.555/0001-4 ');
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    
    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('missingDigitIs', { missingDigit: 6 }));
  });

  it('shows an error for invalid CNPJ length', async () => {
    const wrapper = mountComponent();
    const input = wrapper.find('input[type="text"]');

    await input.setValue('11.111.111/1111-11'); // No space
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('provideOneBlankSpace'));

    await input.setValue('11.111.111/11 1-11'); // two spaces
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('provideOneBlankSpace'));
    
    await input.setValue('11.111.111/1111-1 '); // not enough digits
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('invalidCnpjLength'));
  });
  
  it('shows an error when the missing digit cannot be determined', async () => {
    const wrapper = mountComponent();
    // Mock validateCnpj to always return false
    wrapper.vm.validateCnpj = vi.fn(() => false);

    const input = wrapper.find('input[type="text"]');
    await input.setValue('11.111.111/1111-1 ');
    await input.trigger('change');
    await wrapper.find('form').trigger('submit');

    expect(wrapper.find('.result p').text()).toBe(i18n.global.t('couldNotDetermineMissingDigitCnpj'));
  });
});
