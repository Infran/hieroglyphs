import { describe, it, expect } from 'vitest';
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

    it('deciphers a valid CNPJ with two missing confirmation digits', async () => {
        const wrapper = mountComponent();
        const input = wrapper.find('input[type="text"]');
        await input.setValue('112223330001'); // Base for 11.222.333/0001-81
        await wrapper.find('form').trigger('submit');
        expect(wrapper.find('.mt-6 p').text()).toBe(i18n.global.t('missingDigitsAre', { missingDigits: '81' }));
    });

    it('shows that a complete CNPJ is valid', async () => {
        const wrapper = mountComponent();
        const input = wrapper.find('input[type="text"]');
        await input.setValue('11.222.333/0001-81');
        await wrapper.find('form').trigger('submit');
        expect(wrapper.find('.mt-6 p').text()).toBe(i18n.global.t('cnpjAlreadyValid'));
    });

    it('shows an error for an invalid complete CNPJ', async () => {
        const wrapper = mountComponent();
        const input = wrapper.find('input[type="text"]');
        await input.setValue('11.222.333/0001-80'); // Invalid digit
        await wrapper.find('form').trigger('submit');
        expect(wrapper.find('.mt-6 p').text()).toBe(i18n.global.t('invalidCnpj'));
    });
});
