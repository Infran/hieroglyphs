<template>
    <Decipher
        :title="$t('cpfDecipher')"
        :label="$t('cpfLabel')"
        docType="cpf"
        :initialValue="cpfInitialValue"
        :maskOptions="cpfMaskOptions"
        :validateFn="validateCpf"
        :calculateFn="calculateCpfVerifyingDigits"
        :findMissingBaseDigitsFn="findMissingBaseDigits"
        :fullLength="11"
        :baseLength="9"
    />
</template>

<script setup>
import Decipher from './Decipher.vue';
import { useCpf } from '../composables/useCpf';

const { validateCpf, calculateCpfVerifyingDigits, findMissingBaseDigits } = useCpf();

const cpfInitialValue = "           ";
const cpfMaskOptions = "###.###.###-##";
</script>
