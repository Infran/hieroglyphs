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

      const resultEl = wrapper.find('.mt-6');
      expect(resultEl.exists()).toBe(true);
      expect(resultEl.text()).toContain(i18n.global.t('missingDigitsAre', { missingDigits: '35' }));
    });

    it('Test Case 3 (10 digits): calculates 1 missing digit (unimplemented)', async () => {
      const input = wrapper.find('input[type="text"]');
      // A valid CPF is '111.444.777-35'. Let's omit the 8th digit ('7').
      await input.setValue('1114447 735');
      await wrapper.find('form').trigger('submit');
      
      const resultEl = wrapper.find('.mt-6');
      expect(resultEl.exists()).toBe(true);
      // This assertion is for the new feature and is expected to fail.
      expect(resultEl.text()).toContain(i18n.global.t('missingDigitIs', { missingDigit: '7' }));
    });

    it('Test State Bug: clears the result when a new number is typed', async () => {
      let resultEl = wrapper.find('.mt-6');
      expect(resultEl.exists()).toBe(true); // Result from the previous test should still be there.

      const input = wrapper.find('input[type="text"]');
      await input.setValue('111.444.777-35');

      // This is the key assertion for the state bug. It is expected to fail.
      resultEl = wrapper.find('.mt-6');
      expect(resultEl.exists()).toBe(false);

      // Continue to submit and check the new result
      await wrapper.find('form').trigger('submit');
      resultEl = wrapper.find('.mt-6');
      expect(resultEl.exists()).toBe(true);
      expect(resultEl.text()).toContain(i18n.global.t('cpfAlreadyValid'));
    });

    it('Test Case 1 (11 digits): validates a complete and valid CPF', async () => {
        const input = wrapper.find('input[type="text"]');
        await input.setValue('111.444.777-35');
        await wrapper.find('form').trigger('submit');
        const resultEl = wrapper.find('.mt-6');
        expect(resultEl.exists()).toBe(true);
        expect(resultEl.text()).toContain(i18n.global.t('cpfAlreadyValid'));
    });

    it('Test Invalid Input: shows an error for an invalid CPF', async () => {
        const input = wrapper.find('input[type="text"]');
        await input.setValue('111.111.111-11');
        await wrapper.find('form').trigger('submit');
  
        const resultEl = wrapper.find('.mt-6');
        expect(resultEl.exists()).toBe(true);
        expect(resultEl.text()).toContain(i18n.global.t('invalidCpf'));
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
    
        const resultEl = wrapper.find('.mt-6');
        expect(resultEl.exists()).toBe(true);
        expect(resultEl.text()).toContain(i18n.global.t('missingDigitsAre', { missingDigits: '81' }));
    });

    it('Test Case 3 (13 digits): calculates 1 missing digit (unimplemented)', async () => {
        const input = wrapper.find('input[type="text"]');
        // A valid CNPJ is '11.222.333/0001-81'. Let's omit the '3' at position 6.
        await input.setValue('11222 33000181');
        await wrapper.find('form').trigger('submit');
        
        const resultEl = wrapper.find('.mt-6');
        expect(resultEl.exists()).toBe(true);
        // This assertion is for the new feature and is expected to fail.
        expect(resultEl.text()).toContain(i18n.global.t('missingDigitIs', { missingDigit: '3' }));
    });
  });

});
