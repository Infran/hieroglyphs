<template>
    <div class="p-6 bg-surface-container-low rounded-2xl border border-outline">
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-primary">
                {{ title }}
            </h2>
            <div class="flex items-center border border-outline rounded-full p-1">
                <label class="relative flex-1 text-center cursor-pointer">
                    <input type="radio" v-model="inputMode" value="mask" class="sr-only" />
                    <span
                        class="flex justify-center items-center px-4 py-1 rounded-full transition text-sm"
                        :class="{ 'bg-secondary-container text-on-secondary-container': inputMode === 'mask' }"
                    >
                        <span class="material-symbols-outlined mr-2">edit_note</span>
                        {{ $t('mask') }}
                    </span>
                </label>
                <label class="relative flex-1 text-center cursor-pointer">
                    <input type="radio" v-model="inputMode" value="blocks" class="sr-only" />
                    <span
                        class="flex justify-center items-center px-4 py-1 rounded-full transition text-sm"
                        :class="{ 'bg-secondary-container text-on-secondary-container': inputMode === 'blocks' }"
                    >
                        <span class="material-symbols-outlined mr-2">grid_view</span>
                        {{ $t('blocks') }}
                    </span>
                </label>
            </div>
        </div>
        <form @submit.prevent="decipher" class="space-y-6">
            <div>
                <label
                    :for="docType"
                    class="block text-sm font-medium text-on-surface-variant mb-2"
                    >{{ label }}</label
                >
                <div class="mt-1">
                    <input
                        v-if="!isBlockMode"
                        type="text"
                        :id="docType"
                        v-model="document"
                        v-maska="maskOptions"
                        @maska="onMaska"
                        class="w-full h-11 px-4 bg-surface-container border-b border-outline rounded-t-md focus:outline-none focus:border-primary transition-colors"
                        :placeholder="maskOptions.mask"
                    />
                    <BlockInput
                        v-else
                        :numBlocks="fullLength"
                        :docType="docType"
                        v-model="unmaskedDocument"
                        @update:modelValue="onBlockUpdate"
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
        <div v-if="result" class="mt-6 p-4 rounded-xl flex items-center justify-between" :class="resultClass">
            <p class="font-medium text-center flex-grow">{{ result }}</p>
            <button v-if="fullDocumentNumber" @click="copyToClipboard" class="ml-4 p-2 rounded-full hover:bg-on-surface/10">
                <span class="material-symbols-outlined">{{ copied ? 'check' : 'content_copy' }}</span>
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from "vue";
import { vMaska } from "maska/vue";
import { useI18n } from "vue-i18n";
import BlockInput from "./BlockInput.vue";

const props = defineProps({
    title: String,
    label: String,
    docType: String,
    maskOptions: Object,
    validateFn: Function,
    calculateFn: Function,
    findMissingDigitFn: Function,
    fullLength: Number,
    baseLength: Number,
});

const { t } = useI18n();
const document = ref("");
const unmaskedDocument = ref("");
const result = ref("");
const resultClass = ref("");
const isBlockMode = ref(false);
const fullDocumentNumber = ref("");
const copied = ref(false);

const inputMode = computed({
  get: () => isBlockMode.value ? 'blocks' : 'mask',
  set: (val) => {
    isBlockMode.value = val === 'blocks';
  }
});

const onMaska = (event) => {
    unmaskedDocument.value = event.detail.unmasked;
};

const onBlockUpdate = (value) => {
    unmaskedDocument.value = value;
    document.value = value;
}

onMounted(() => {
    if (typeof localStorage !== 'undefined') {
        const savedMode = localStorage.getItem('isBlockMode');
        if (savedMode) {
            isBlockMode.value = JSON.parse(savedMode);
        }
    }
});

watch(isBlockMode, (newValue) => {
    if (typeof localStorage !== 'undefined') {
        localStorage.setItem('isBlockMode', JSON.stringify(newValue));
    }
});

watch(result, () => {
    copied.value = false;
});

watch(document, () => {
    result.value = "";
    fullDocumentNumber.value = "";
});

const decipher = () => {
    const digits = unmaskedDocument.value.replace(/\D/g, "");
    fullDocumentNumber.value = "";

    if (digits.length === props.fullLength) {
        if (props.validateFn(digits)) {
            fullDocumentNumber.value = digits;
            result.value = t(`${props.docType}AlreadyValid`);
            resultClass.value = "bg-primary-container text-on-primary-container";
        } else {
            result.value = t(`invalid${props.docType.charAt(0).toUpperCase() + props.docType.slice(1)}`);
            resultClass.value = "bg-error-container text-on-error-container";
        }
    } else if (digits.length === props.baseLength) {
        const missingDigits = props.calculateFn(digits);
        if (missingDigits) {
            fullDocumentNumber.value = digits + missingDigits;
            result.value = t("missingDigitsAre", { missingDigits });
            resultClass.value = "bg-primary-container text-on-primary-container";
        } else {
            result.value = t(`couldNotDetermineMissingDigit${props.docType.charAt(0).toUpperCase() + props.docType.slice(1)}`);
            resultClass.value = "bg-error-container text-on-error-container";
        }
    } else if (digits.length === props.fullLength - 1) {
        const missingDigit = props.findMissingDigitFn(digits);
        if (missingDigit) {
            // Can't reconstruct the full number easily, so just show the missing digit.
            fullDocumentNumber.value = ""; 
            result.value = t("missingDigitIs", { missingDigit });
            resultClass.value = "bg-primary-container text-on-primary-container";
        } else {
            result.value = t(`couldNotDetermineMissingDigit${props.docType.charAt(0).toUpperCase() + props.docType.slice(1)}`);
            resultClass.value = "bg-error-container text-on-error-container";
        }
    } else {
        result.value = t(`invalid${props.docType.charAt(0).toUpperCase() + props.docType.slice(1)}Length`);
        resultClass.value = "bg-error-container text-on-error-container";
    }
};

const copyToClipboard = () => {
    if (fullDocumentNumber.value) {
        navigator.clipboard.writeText(fullDocumentNumber.value.replace(/\D/g, "")).then(() => {
            copied.value = true;
            setTimeout(() => {
                copied.value = false;
            }, 2000);
        });
    }
};
</script>
