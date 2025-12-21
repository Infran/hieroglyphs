<template>
    <Decipher
        :title="$t('cnpjDecipher')"
        :label="$t('cnpjLabel')"
        docType="cnpj"
        :maskOptions="cnpjMaskOptions"
        :validateFn="validateCnpj"
        :calculateFn="calculateCnpjVerifyingDigits"
        :findMissingDigitFn="findMissingDigit"
        :fullLength="14"
        :baseLength="12"
    />
</template>

<script setup>
import Decipher from './Decipher.vue';
import { useCnpj } from '../composables/useCnpj';

const { validateCnpj, calculateCnpjVerifyingDigits, findMissingDigit } = useCnpj();

const cnpjMaskOptions = {
    mask: "##.###.###/####-##",
};
</script>