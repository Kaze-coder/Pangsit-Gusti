<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    @click="$emit('click')"
    :class="[
      'transition-all font-black uppercase text-center flex items-center justify-center',
      variants[variant],
      sizes[size],
      customClass
    ]"
  >
    <slot />
  </component>
</template>

<script setup>
const props = defineProps({
  href: String,
  variant: {
    type: String,
    default: 'primary'
  },
  size: {
    type: String,
    default: 'md'
  },
  customClass: {
    type: String,
    default: ''
  }
});

defineEmits(['click']);

const variants = {
  primary: 'bg-[#FF5E00] text-white shadow-lg active:scale-95 hover:bg-[#EA580C]',
  secondary: 'bg-[#F59E0B] text-gray-900 shadow-[0_8px_0_rgb(217,119,6)] active:translate-y-1 active:shadow-none border-2 border-white/20 dark:border-gray-800/20',
  white: 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xl hover:scale-105 hover:bg-gray-100 dark:hover:bg-gray-700',
  card: 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg active:scale-95 border-b-4 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700',
};

const sizes = {
  sm: 'text-[13px] w-[140px] h-[48px] rounded-2xl tracking-tight md:text-[15px] md:w-[180px] md:h-[55px] md:tracking-widest',
  md: 'text-[18px] w-[220px] h-[65px] rounded-2xl tracking-widest',
  lg: 'w-full h-[85px] rounded-2xl tracking-[0.1em] text-[20px]',
  fluid: 'px-6 py-4 rounded-xl w-full tracking-widest',
  card: 'py-5 rounded-2xl flex-col gap-1',
};
</script>
