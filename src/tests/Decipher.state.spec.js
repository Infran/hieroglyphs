import { describe, it, expect, beforeAll } from 'vitest';
import { mount } from '@vue/test-utils';
import CpfDecipher from '../components/CpfDecipher.vue';
import CnpjDecipher from '../components/CnpjDecipher.vue';
import { createI18n } from 'vue-i18n';
import en from '../locales/en.json';
import ptBR from '../locales/pt-BR.json';

const i18n = createI18n({
  locale: 'en',
  legacy: false,
  globalInjection: true,
  messages: {
    en,
    'pt-BR': ptBR,
  },
});

describe('Stateful Decipher Interactions - Revised Logic', () => {

  describe('CPF Decipher Modes', () => {
    let wrapper;

    beforeAll(() => {
      wrapper = mount(CpfDecipher, {
        global: { plugins: [i18n] },
      });
    });

    it('Mode 1: finds multiple missing base digits', async () => {
      const input = wrapper.find('input[type="text"]');
      await input.setValue('111 444 77 -35'); // 2 placeholders
      await wrapper.find('form').trigger('submit');
      
      const resultItems = wrapper.findAll('ul li');
      expect(resultItems.length).toBeGreaterThan(0);
      expect(wrapper.find('h3').text()).toContain('solutions');
    });

    it('Mode 2: finds missing check digits', async () => {
        const input = wrapper.find('input[type="text"]');
        await input.setValue('111.444.777-  '); // 2 placeholders in check digits
        await wrapper.find('form').trigger('submit');
        
        const resultEl = wrapper.find('.mt-6 p');
        expect(resultEl.text()).toBe(i18n.global.t('missingDigitsAre', { missingDigits: '35' }));
    });

    it('Validation: rejects mixed placeholders', async () => {
        const input = wrapper.find('input[type="text"]');
        await input.setValue('111.444.77 - 5'); // placeholders in base and check
        await wrapper.find('form').trigger('submit');
        
        const resultEl = wrapper.find('.mt-6 p');
        expect(resultEl.text()).toBe(i18n.global.t('errorMixedPlaceholders'));
    });
  });

  describe('CNPJ Decipher Modes', () => {
    let wrapper;

    beforeAll(() => {
        wrapper = mount(CnpjDecipher, {
          global: { plugins: [i18n] },
        });
      });
  
      it('Mode 1: finds a single missing base digit', async () => {
        const input = wrapper.find('input[type="text"]');
        await input.setValue('11.222.3 3/0001-81'); // 1 placeholder
        await wrapper.find('form').trigger('submit');
        
        const resultItems = wrapper.findAll('ul li');
        expect(resultItems.length).toBe(1);
        expect(resultItems[0].text()).toContain('11222333000181');
      });
  });

});
