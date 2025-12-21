import { describe, it, expect, beforeAll } from 'vitest';
import { mount } from '@vue/test-utils';
import CpfDecipher from '../components/CpfDecipher.vue';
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

// Use describe.sequential to ensure tests run in order on the same component instance
describe.sequential('Stateful Decipher Interactions', () => {

  describe.sequential('CPF Decipher', () => {
    let wrapper;

    beforeAll(() => {
      wrapper = mount(CpfDecipher, {
        global: {
          plugins: [i18n],
          directives: {
            maska: vMaska,
          },
        },
      });
    });

    it('Test Case 2 (9 digits): calculates 2 check digits', async () => {
      const input = wrapper.find('input[type="text"]');
      await input.setValue('111444777');
      await wrapper.find('form').trigger('submit');

      const resultEl = wrapper.find('.mt-6 p');
      expect(resultEl.text()).toContain(i18n.global.t('missingDigitsAre', { missingDigits: '35' }));
    });

    it('Test Case 3 (10 digits): calculates 1 missing digit', async () => {
      const input = wrapper.find('input[type="text"]');
      await input.setValue('1114447773'); // Missing 5
      await wrapper.find('form').trigger('submit');
      
      const resultEl = wrapper.find('.mt-6 p');
      expect(resultEl.text()).toContain(i18n.global.t('missingDigitIs', { missingDigit: '5' }));
    });

    it('Test State Bug: clears the result when a new number is typed', async () => {
      const input = wrapper.find('input[type="text"]');
      await input.setValue('111.444.777-35');
      const resultEl = wrapper.find('.mt-6');
      expect(resultEl.exists()).toBe(false);
    });

    it('Test Case 1 (11 digits): validates a complete and valid CPF', async () => {
        const input = wrapper.find('input[type="text"]');
        await input.setValue('111.444.777-35');
        await wrapper.find('form').trigger('submit');
        const resultEl = wrapper.find('.mt-6 p');
        expect(resultEl.text()).toContain(i18n.global.t('cpfAlreadyValid'));
    });
  });

  describe.sequential('CNPJ Decipher', () => {
    let wrapper;

    beforeAll(() => {
      wrapper = mount(CnpjDecipher, {
        global: {
          plugins: [i18n],
          directives: {
            maska: vMaska,
          },
        },
      });
    });

    it('Test Case 2 (12 digits): calculates 2 check digits', async () => {
        const input = wrapper.find('input[type="text"]');
        await input.setValue('112223330001');
        await wrapper.find('form').trigger('submit');
    
        const resultEl = wrapper.find('.mt-6 p');
        expect(resultEl.text()).toContain(i18n.global.t('missingDigitsAre', { missingDigits: '81' }));
    });

    it('Test Case 3 (13 digits): calculates 1 missing digit', async () => {
        const input = wrapper.find('input[type="text"]');
        await input.setValue('1122233300018'); // Missing 1
        await wrapper.find('form').trigger('submit');
        
        const resultEl = wrapper.find('.mt-6 p');
        expect(resultEl.text()).toContain(i18n.global.t('missingDigitIs', { missingDigit: '1' }));
    });
  });

});
