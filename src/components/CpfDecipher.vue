<template>
    <div class="p-6 bg-surface-container-low rounded-2xl border border-outline">
        <h2 class="text-2xl font-bold mb-6 text-primary">
            {{ $t("cpfDecipher") }}
        </h2>
        <form @submit.prevent="decipherCpf" class="space-y-6">
            <div>
                <label
                    for="cpf"
                    class="block text-sm font-medium text-on-surface-variant mb-2"
                    >{{ $t("cpfLabel") }}</label
                >
                <div class="mt-1">
                    <input
                        type="text"
                        id="cpf"
                        v-model="cpf"
                        v-maska="cpfMaskOptions"
                        @maska="onMaska"
                        class="w-full px-4 py-3 bg-surface border border-outline rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="000.000.000-00"
                    />
                </div>
            </div>
            <button
                type="submit"
                class="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-full shadow-sm text-sm font-medium text-on-primary bg-primary hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
                <span class="material-symbols-outlined mr-2">key</span>
                {{ $t("decipher") }}
            </button>
        </form>
        <div v-if="result" class="mt-6 p-4 rounded-xl" :class="resultClass">
            <p class="font-medium text-center">{{ result }}</p>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import { vMaska } from "maska/vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const cpf = ref("");
const unmaskedCpf = ref("");
const result = ref("");
const resultClass = ref("");

const onMaska = (event) => {
    unmaskedCpf.value = event.detail.unmasked;
};

const cpfMaskOptions = reactive({
    mask: "???.???.???-??",
    tokens: {
        "?": { pattern: /[0-9 ]/ },
    },
});

const validateCpf = (cpf) => {
    const cleanCpf = cpf.replace(/\D/g, "");
    if (cleanCpf.length !== 11 || /^(\d)\1+$/.test(cleanCpf)) {
        return false;
    }

    let sum = 0;
    let remainder;

    for (let i = 1; i <= 9; i++) {
        sum += parseInt(cleanCpf.substring(i - 1, i)) * (11 - i);
    }

    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) {
        remainder = 0;
    }

    if (remainder !== parseInt(cleanCpf.substring(9, 10))) {
        return false;
    }

    sum = 0;
    for (let i = 1; i <= 10; i++) {
        sum += parseInt(cleanCpf.substring(i - 1, i)) * (12 - i);
    }

    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) {
        remainder = 0;
    }

    if (remainder !== parseInt(cleanCpf.substring(10, 11))) {
        return false;
    }

    return true;
};

const decipherCpf = () => {
    const digits = unmaskedCpf.value.replace(/\D/g, "");
    if (digits.length !== 10) {
        result.value = t("invalidCpfLength");
        resultClass.value = "bg-error-container text-on-error-container";
        return;
    }

    let missingDigit = -1;
    let found = false;

    for (let pos = 0; pos <= 10; pos++) {
        for (let digit = 0; digit <= 9; digit++) {
            const tempCpfArray = digits.split("");
            tempCpfArray.splice(pos, 0, digit.toString());
            const tempCpf = tempCpfArray.join("");

            if (validateCpf(tempCpf)) {
                missingDigit = digit;
                found = true;
                break;
            }
        }
        if (found) break;
    }

    if (missingDigit !== -1) {
        result.value = t("missingDigitIs", { missingDigit });
        resultClass.value = "bg-primary-container text-on-primary-container";
    } else {
        result.value = t("couldNotDetermineMissingDigitCpf");
        resultClass.value = "bg-error-container text-on-error-container";
    }
};
</script>
