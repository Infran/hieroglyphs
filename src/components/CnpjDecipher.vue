<template>
    <Decipher
        :title="$t('cnpjDecipher')"
        :label="$t('cnpjLabel')"
        docType="cnpj"
        :initialValue="cnpjInitialValue"
        :maskOptions="cnpjMaskOptions"
        :validateFn="validateCnpj"
        :calculateFn="calculateCnpjVerifyingDigits"
        :findMissingBaseDigitsFn="findMissingBaseDigits"
        :fullLength="14"
        :baseLength="12"
    />
</template>

<script setup>
import Decipher from './Decipher.vue';
import { useCnpj } from '../composables/useCnpj';

const { validateCnpj, calculateCnpjVerifyingDigits, findMissingBaseDigits } = useCnpj();

const cnpjInitialValue = "              ";
const cnpjMaskOptions = "##.###.###/####-##";
</script>
