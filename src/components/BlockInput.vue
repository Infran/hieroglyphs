<template>
    <div class="flex justify-center gap-2">
        <div class="flex items-center space-x-1">
            <template v-for="(val, index) in values" :key="index">
                <input
                    :ref="el => { if (el) inputs[index] = el }"
                    type="text"
                    maxlength="1"
                    class="w-10 h-11 text-center text-lg bg-surface-container border-b border-outline rounded-t-md focus:outline-none focus:border-primary transition-colors font-mono"
                    :value="values[index]"
                    @input="handleInput($event, index)"
                    @keydown.backspace="handleBackspace($event, index)"
                    @paste="handlePaste($event, index)"
                />
                <span v-if="docType === 'cpf' && (index === 2 || index === 5)" class="text-on-surface-variant text-lg">.</span>
                <span v-if="docType === 'cpf' && index === 8" class="text-on-surface-variant text-lg">-</span>

                <span v-if="docType === 'cnpj' && index === 1" class="text-on-surface-variant text-lg">.</span>
                <span v-if="docType === 'cnpj' && index === 4" class="text-on-surface-variant text-lg">.</span>
                <span v-if="docType === 'cnpj' && index === 7" class="text-on-surface-variant text-lg">/</span>
                <span v-if="docType === 'cnpj' && index === 11" class="text-on-surface-variant text-lg">-</span>
            </template>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

const props = defineProps({
    numBlocks: {
        type: Number,
        required: true,
    },
    modelValue: String,
    docType: String,
});

const emit = defineEmits(['update:modelValue']);

const inputs = ref([]);
const values = ref([]);

// Initialize values based on modelValue or create empty blocks
onMounted(() => {
    if (props.modelValue && props.modelValue.length === props.numBlocks) {
        values.value = props.modelValue.split('');
    } else {
        values.value = Array(props.numBlocks).fill(' ');
    }
});

// Watch for external changes to modelValue
watch(() => props.modelValue, (newVal) => {
    if (newVal && newVal.length === props.numBlocks) {
        values.value = newVal.split('');
    } else if (!newVal) {
        values.value = Array(props.numBlocks).fill(' ');
    }
});

const handleInput = (event, index) => {
    let { value } = event.target;
    value = value.replace(/[^0-9 ]/g, ''); // Ensure only digits and spaces

    if (value.length > 1) {
        value = value.charAt(value.length - 1); // Take only the last typed character
    }

    if (value === '') {
        values.value[index] = ' ';
    } else {
        values.value[index] = value;
    }

    if (value && value !== ' ' && index < props.numBlocks - 1) {
        inputs.value[index + 1].focus();
    }
    emit('update:modelValue', values.value.join(''));
};

const handleBackspace = (event, index) => {
    event.preventDefault();
    if (values.value[index] !== ' ') {
        values.value[index] = ' ';
    } else if (index > 0) {
        inputs.value[index - 1].focus();
    }
    emit('update:modelValue', values.value.join(''));
};

const handlePaste = (event) => {
    event.preventDefault();
    const pasteData = event.clipboardData.getData('text').replace(/[^0-9 ]/g, '');
    let currentPos = 0;
    for (let i = 0; i < props.numBlocks; i++) {
        if (currentPos < pasteData.length) {
            values.value[i] = pasteData.charAt(currentPos);
            currentPos++;
        } else {
            values.value[i] = ' '; // Clear remaining blocks if paste data is shorter
        }
    }
    emit('update:modelValue', values.value.join(''));
    // Focus the next available input or the last one
    if (currentPos < props.numBlocks) {
        inputs.value[currentPos].focus();
    } else {
        inputs.value[props.numBlocks - 1].focus();
    }
};
</script>