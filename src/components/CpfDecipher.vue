<template>
    <Decipher
        :title="$t('cpfDecipher')"
        :label="$t('cpfLabel')"
        docType="cpf"
        :maskOptions="cpfMaskOptions"
        :validateFn="validateCpf"
        :calculateFn="calculateCpfVerifyingDigits"
        :findSingleMissingDigitFn="findSingleMissingDigit"
        :fullLength="11"
        :baseLength="9"
    />
</template>

<script setup>
import Decipher from './Decipher.vue';
import { useCpf } from '../composables/useCpf';

const { validateCpf, calculateCpfVerifyingDigits, findSingleMissingDigit } = useCpf();

const cpfMaskOptions = {
    mask: "###.###.###-##",
};
</script>