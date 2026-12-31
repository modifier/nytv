<script>
    import { allTimezones } from './channelUtils';
    import Timezone from './Timezone.svelte';

    const timezones = allTimezones;
</script>

<div class="timezones">
{#each timezones as timezone}
    <Timezone {timezone}/>
{/each}
</div>

<style>
    .timezones {
        display: flex;
        flex-direction: column;
        overflow: auto;
        flex: 1;
        min-height: 0;
    }
</style>
