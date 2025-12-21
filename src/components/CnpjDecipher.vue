<template>
    <Decipher
        :title="$t('cnpjDecipher')"
        :label="$t('cnpjLabel')"
        docType="cnpj"
        :maskOptions="cnpjMaskOptions"
        :validateFn="validateCnpj"
        :calculateFn="calculateCnpjVerifyingDigits"
        :findSingleMissingDigitFn="findSingleMissingDigit"
        :fullLength="14"
        :baseLength="12"
    />
</template>

<script setup>
import Decipher from './Decipher.vue';
import { useCnpj } from '../composables/useCnpj';

const { validateCnpj, calculateCnpjVerifyingDigits, findSingleMissingDigit } = useCnpj();

const cnpjMaskOptions = {
    mask: "##.###.###/####-##",
};
</script>