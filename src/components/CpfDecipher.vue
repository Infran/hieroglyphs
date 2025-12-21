<template>
    <Decipher
        :title="$t('cpfDecipher')"
        :label="$t('cpfLabel')"
        docType="cpf"
        :maskOptions="cpfMaskOptions"
        :validateFn="validateCpf"
        :calculateFn="calculateCpfVerifyingDigits"
        :findMissingDigitFn="findMissingDigit"
        :fullLength="11"
        :baseLength="9"
    />
</template>

<script setup>
import Decipher from './Decipher.vue';
import { useCpf } from '../composables/useCpf';

const { validateCpf, calculateCpfVerifyingDigits, findMissingDigit } = useCpf();

const cpfMaskOptions = {
    mask: "###.###.###-##",
};
</script>